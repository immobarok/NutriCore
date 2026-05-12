import { env } from "@/config/env";
import { ApiError, NetworkError, TimeoutError } from "./errors";
import type {
    HttpMethod,
    QueryParamValue,
    RequestConfig,
    RequestInterceptor,
    ResponseInterceptor,
    ErrorInterceptor,
} from "./types";


const tokenStore = {
    getAccessToken: (): string | null => {
        if (typeof window === "undefined") return null;
        const localToken = localStorage.getItem(env.AUTH_TOKEN_KEY);
        if (localToken) return localToken;

        const match = document.cookie.match(new RegExp('(^| )auth_token=([^;]+)'));
        return match ? decodeURIComponent(match[2]) : null;
    },
    getRefreshToken: (): string | null => {
        if (typeof window === "undefined") return null;
        return localStorage.getItem(env.AUTH_REFRESH_TOKEN_KEY);
    },
    setTokens: (access: string, refresh?: string) => {
        if (typeof window === "undefined") return;
        localStorage.setItem(env.AUTH_TOKEN_KEY, access);
        
        // Set cookie for middleware (expires in 7 days)
        const expires = new Date();
        expires.setDate(expires.getDate() + 7);
        document.cookie = `auth_token=${access}; path=/; expires=${expires.toUTCString()}; SameSite=Lax`;

        if (refresh) {
            localStorage.setItem(env.AUTH_REFRESH_TOKEN_KEY, refresh);
        }
    },
    clearTokens: () => {
        if (typeof window === "undefined") return;
        localStorage.removeItem(env.AUTH_TOKEN_KEY);
        localStorage.removeItem(env.AUTH_REFRESH_TOKEN_KEY);
        
        // Clear cookie
        document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    },
};

// ─── Interceptor Registry ───────────────────────────────

const requestInterceptors: RequestInterceptor[] = [];
const responseInterceptors: ResponseInterceptor[] = [];
const errorInterceptors: ErrorInterceptor[] = [];

export const interceptors = {
    request: {
        use: (interceptor: RequestInterceptor) => {
            requestInterceptors.push(interceptor);
            return () => {
                const idx = requestInterceptors.indexOf(interceptor);
                if (idx !== -1) requestInterceptors.splice(idx, 1);
            };
        },
    },
    response: {
        use: (interceptor: ResponseInterceptor) => {
            responseInterceptors.push(interceptor);
            return () => {
                const idx = responseInterceptors.indexOf(interceptor);
                if (idx !== -1) responseInterceptors.splice(idx, 1);
            };
        },
    },
    error: {
        use: (interceptor: ErrorInterceptor) => {
            errorInterceptors.push(interceptor);
            return () => {
                const idx = errorInterceptors.indexOf(interceptor);
                if (idx !== -1) errorInterceptors.splice(idx, 1);
            };
        },
    },
};

function buildQueryString(
    params?: Record<string, QueryParamValue>
): string {
    if (!params) return "";
    const searchParams = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
        if (Array.isArray(value)) {
            for (const item of value) {
                if (item !== undefined && item !== null && item !== "") {
                    searchParams.append(key, String(item));
                }
            }
            continue;
        }

        if (value !== undefined && value !== null && value !== "") {
            searchParams.append(key, String(value));
        }
    }

    const qs = searchParams.toString();
    return qs ? `?${qs}` : "";
}

/** Create an AbortController with timeout */
function createTimeoutController(timeoutMs: number) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort("TIMEOUT"), timeoutMs);
    return { controller, timeoutId };
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function extractErrorDetails(body: Record<string, unknown>): Record<string, string[]> | null {
    const errors = body.errors;
    if (!isRecord(errors)) return null;

    const entries = Object.entries(errors).filter((entry): entry is [string, string[]] => {
        const [, value] = entry;
        return Array.isArray(value) && value.every((item) => typeof item === "string");
    });

    return entries.length > 0 ? Object.fromEntries(entries) : null;
}

function extractErrorMessage(body: Record<string, unknown>, fallback: string): string {
    const message = body.message;
    if (typeof message === "string" && message.trim()) return message;

    if (Array.isArray(message) && message.length > 0) {
        return message.map((item) => String(item)).join(", ");
    }

    if (typeof body.error === "string" && body.error.trim()) return body.error;
    return fallback;
}

async function parseErrorResponse(response: Response): Promise<ApiError> {
    let body: Record<string, unknown> = {};

    try {
        const contentType = response.headers.get("content-type") ?? "";
        if (contentType.includes("application/json")) {
            const jsonBody = await response.json();
            body = isRecord(jsonBody) ? jsonBody : {};
        } else {
            const text = await response.text();
            if (text) {
                body = { message: text };
            }
        }
    } catch {
        body = {};
    }

    return new ApiError({
        message: extractErrorMessage(body, response.statusText || "Request failed"),
        status: response.status,
        code:
            (typeof body.code === "string" ? body.code : undefined) ??
            (typeof body.error === "string" ? body.error : undefined) ??
            `HTTP_${response.status}`,
        errors: extractErrorDetails(body),
        raw: body,
    });
}

/** Normalize any thrown value into an ApiError */
async function normalizeError(error: unknown): Promise<ApiError> {
    if (error instanceof ApiError) return error;

    if (error instanceof DOMException && error.name === "AbortError") {
        return new TimeoutError(env.API_TIMEOUT);
    }

    if (error instanceof TypeError) {
        return new NetworkError(error.message);
    }

    if (error instanceof Response) {
        return parseErrorResponse(error);
    }

    return new ApiError({
        message: error instanceof Error ? error.message : "An unexpected error occurred",
        status: 0,
        code: "UNKNOWN_ERROR",
        raw: error,
    });
}

let isRefreshing = false;
let refreshSubscribers: Array<(token: string) => void> = [];

function subscribeTokenRefresh(callback: (token: string) => void) {
    refreshSubscribers.push(callback);
}

function onTokenRefreshed(newToken: string) {
    refreshSubscribers.forEach((cb) => cb(newToken));
    refreshSubscribers = [];
}

function extractAccessToken(payload: unknown): string | null {
    if (!isRecord(payload)) return null;
    const nested = isRecord(payload.data) ? payload.data : payload;

    const token =
        nested.accessToken ??
        nested.access_token ??
        nested.token ??
        (isRecord(payload.data) ? payload.accessToken ?? payload.access_token : undefined);

    return typeof token === "string" && token.length > 0 ? token : null;
}

function extractRefreshToken(payload: unknown): string | null {
    if (!isRecord(payload)) return null;
    const nested = isRecord(payload.data) ? payload.data : payload;
    const token = nested.refreshToken ?? nested.refresh_token;
    return typeof token === "string" && token.length > 0 ? token : null;
}

async function handleTokenRefresh(): Promise<string> {
    const refreshToken = tokenStore.getRefreshToken();
    if (!refreshToken) {
        tokenStore.clearTokens();
        throw new ApiError({
            message: "No refresh token available",
            status: 401,
            code: "NO_REFRESH_TOKEN",
        });
    }

    try {
        const response = await fetch(`${env.API_BASE_URL}/auth/refresh`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                refreshToken,
                refresh_token: refreshToken,
            }),
        });

        if (!response.ok) throw response;

        const data = (await response.json()) as unknown;
        const newAccessToken = extractAccessToken(data);
        const newRefreshToken = extractRefreshToken(data);

        if (!newAccessToken) {
            throw new ApiError({
                message: "Refresh endpoint did not return an access token",
                status: 401,
                code: "INVALID_REFRESH_RESPONSE",
                raw: data,
            });
        }

        tokenStore.setTokens(newAccessToken, newRefreshToken ?? undefined);
        return newAccessToken;
    } catch {
        tokenStore.clearTokens();
        if (typeof window !== "undefined") {
            window.location.href = "/auth/login";
        }
        throw new ApiError({
            message: "Session expired. Please log in again.",
            status: 401,
            code: "REFRESH_FAILED",
        });
    }
}


async function coreFetch<T>(
    method: HttpMethod,
    endpoint: string,
    body?: unknown,
    config: RequestConfig = {}
): Promise<T> {
    const {
        params,
        timeout = env.API_TIMEOUT,
        headers: customHeaders = {},
        auth = true,
        baseURL = env.API_BASE_URL,
        tags,
        revalidate,
        ...restInit
    } = config;

    const url = `${baseURL}${endpoint}${buildQueryString(params)}`;

    // Build headers
    const headers: Record<string, string> = {
        Accept: "application/json",
        ...customHeaders,
    };

    // Only set Content-Type for JSON bodies (not FormData)
    if (!(body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    // Attach Bearer token
    if (auth) {
        const token = tokenStore.getAccessToken();
        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }
    }

    let requestInit: RequestInit = {
        method,
        headers,
        ...restInit,
    };

    if (body !== undefined && method !== "GET") {
        requestInit.body = body instanceof FormData ? body : JSON.stringify(body);
    }

    if (tags || revalidate !== undefined) {
        (requestInit as Record<string, unknown>).next = {
            ...(tags ? { tags } : {}),
            ...(revalidate !== undefined ? { revalidate } : {}),
        };
    }

    let finalUrl = url;
    for (const interceptor of requestInterceptors) {
        const result = await interceptor(finalUrl, requestInit);
        finalUrl = result.url;
        requestInit = result.config;
    }

    const { controller, timeoutId } = createTimeoutController(timeout);
    requestInit.signal = controller.signal;

    try {
        let response = await fetch(finalUrl, requestInit);
        clearTimeout(timeoutId);

        for (const interceptor of responseInterceptors) {
            response = await interceptor(response, finalUrl);
        }
        if (response.status === 401 && auth && typeof window !== "undefined") {
            if (!isRefreshing) {
                isRefreshing = true;
                try {
                    const newToken = await handleTokenRefresh();
                    isRefreshing = false;
                    onTokenRefreshed(newToken);

                    headers["Authorization"] = `Bearer ${newToken}`;
                    requestInit.headers = headers;
                    const { controller: retryCtl, timeoutId: retryTid } =
                        createTimeoutController(timeout);
                    requestInit.signal = retryCtl.signal;
                    response = await fetch(finalUrl, requestInit);
                    clearTimeout(retryTid);
                } catch (refreshError) {
                    isRefreshing = false;
                    throw refreshError;
                }
            } else {
                const newToken = await new Promise<string>((resolve) => {
                    subscribeTokenRefresh(resolve);
                });
                headers["Authorization"] = `Bearer ${newToken}`;
                requestInit.headers = headers;
                const { controller: retryCtl, timeoutId: retryTid } =
                    createTimeoutController(timeout);
                requestInit.signal = retryCtl.signal;
                response = await fetch(finalUrl, requestInit);
                clearTimeout(retryTid);
            }
        }

        if (!response.ok) {
            throw response;
        }
        if (response.status === 204) {
            return undefined as T;
        }

        // Parse JSON response
        const data = (await response.json()) as T;
        return data;
    } catch (error) {
        clearTimeout(timeoutId);

        const apiError = await normalizeError(error);

        for (const interceptor of errorInterceptors) {
            try {
                await interceptor(apiError, finalUrl);
            } catch (interceptorError) {
                throw interceptorError;
            }
        }

        throw apiError;
    }
}

export const apiClient = {
    get: <T>(endpoint: string, config?: RequestConfig) =>
        coreFetch<T>("GET", endpoint, undefined, config),

    post: <T>(endpoint: string, body?: unknown, config?: RequestConfig) =>
        coreFetch<T>("POST", endpoint, body, config),

    put: <T>(endpoint: string, body?: unknown, config?: RequestConfig) =>
        coreFetch<T>("PUT", endpoint, body, config),

    patch: <T>(endpoint: string, body?: unknown, config?: RequestConfig) =>
        coreFetch<T>("PATCH", endpoint, body, config),

    delete: <T>(endpoint: string, config?: RequestConfig) =>
        coreFetch<T>("DELETE", endpoint, undefined, config),

    /** Upload files via FormData */
    upload: <T>(endpoint: string, formData: FormData, config?: RequestConfig) =>
        coreFetch<T>("POST", endpoint, formData, config),

    /** Access token management */
    tokens: tokenStore,

    /** Access interceptors */
    interceptors,

    /** Kept for compatibility with older Laravel-oriented callsites. */
    initCsrf: async () => Promise.resolve(),
} as const;
