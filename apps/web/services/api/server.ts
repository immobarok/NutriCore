import { env } from "@/config/env";
import { cookies, headers as nextHeaders } from "next/headers";
import { ApiError } from "./errors";
import type { QueryParamValue, RequestConfig } from "./types";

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

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function getErrorMessage(
    body: Record<string, unknown>,
    fallback: string
): string {
    const message = body.message;
    if (typeof message === "string" && message.trim()) return message;

    if (Array.isArray(message) && message.length > 0) {
        return message.map((item) => String(item)).join(", ");
    }

    if (typeof body.error === "string" && body.error.trim()) return body.error;
    return fallback;
}

function getErrorDetails(body: Record<string, unknown>): Record<string, string[]> | null {
    const errors = body.errors;
    if (!isRecord(errors)) return null;

    const entries = Object.entries(errors).filter((entry): entry is [string, string[]] => {
        const [, value] = entry;
        return Array.isArray(value) && value.every((item) => typeof item === "string");
    });

    return entries.length > 0 ? Object.fromEntries(entries) : null;
}

async function parseResponseError(response: Response): Promise<ApiError> {
    let body: Record<string, unknown> = {};

    try {
        const contentType = response.headers.get("content-type") ?? "";
        if (contentType.includes("application/json")) {
            const parsed = await response.json();
            body = isRecord(parsed) ? parsed : {};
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
        message: getErrorMessage(body, response.statusText),
        status: response.status,
        code:
            (typeof body.code === "string" ? body.code : undefined) ??
            (typeof body.error === "string" ? body.error : undefined) ??
            `HTTP_${response.status}`,
        errors: getErrorDetails(body),
        raw: body,
    });
}

export async function serverFetch<T>(
    endpoint: string,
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
    } = config;

    const url = `${baseURL}${endpoint}${buildQueryString(params)}`;

    // Build headers
    const headers: Record<string, string> = {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...customHeaders,
    };

    if (auth) {
        try {
            const cookieStore = await cookies();
            const cookieHeader = cookieStore.toString();
            if (cookieHeader) {
                headers["Cookie"] = cookieHeader;
            }
        } catch {
            // cookies() not available outside of request context
        }

        try {
            const incomingHeaders = await nextHeaders();
            const authHeader = incomingHeaders.get("Authorization");
            if (authHeader) {
                headers["Authorization"] = authHeader;
            }
        } catch {
            // headers() not available
        }
    }

    const fetchOptions: RequestInit & { next?: Record<string, unknown> } = {
        method: "GET",
        headers,
        next: {
            ...(tags ? { tags } : {}),
            ...(revalidate !== undefined ? { revalidate } : {}),
        },
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    fetchOptions.signal = controller.signal;

    try {
        const response = await fetch(url, fetchOptions);
        clearTimeout(timeoutId);

        if (!response.ok) {
            throw await parseResponseError(response);
        }

        if (response.status === 204) {
            return undefined as T;
        }

        return (await response.json()) as T;
    } catch (error) {
        clearTimeout(timeoutId);

        if (error instanceof ApiError) throw error;

        if (error instanceof DOMException && error.name === "AbortError") {
            throw new ApiError({
                message: `Server request timed out after ${timeout}ms`,
                status: 0,
                code: "TIMEOUT_ERROR",
            });
        }

        throw new ApiError({
            message: error instanceof Error ? error.message : "Server fetch failed",
            status: 0,
            code: "SERVER_FETCH_ERROR",
            raw: error,
        });
    }
}

export async function serverMutate<T>(
    method: "POST" | "PUT" | "PATCH" | "DELETE",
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
    } = config;

    const url = `${baseURL}${endpoint}${buildQueryString(params)}`;

    const headers: Record<string, string> = {
        Accept: "application/json",
        ...customHeaders,
    };

    if (!(body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    if (auth) {
        try {
            const cookieStore = await cookies();
            const cookieHeader = cookieStore.toString();
            if (cookieHeader) {
                headers["Cookie"] = cookieHeader;
            }
        } catch {
            // not in request context
        }

        try {
            const incomingHeaders = await nextHeaders();
            const authHeader = incomingHeaders.get("Authorization");
            if (authHeader) {
                headers["Authorization"] = authHeader;
            }
        } catch {
            // headers() not available
        }
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, {
            method,
            headers,
            body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
            signal: controller.signal,
        });
        clearTimeout(timeoutId);

        if (!response.ok) {
            throw await parseResponseError(response);
        }

        if (response.status === 204) return undefined as T;

        return (await response.json()) as T;
    } catch (error) {
        clearTimeout(timeoutId);
        if (error instanceof ApiError) throw error;

        throw new ApiError({
            message: error instanceof Error ? error.message : "Server mutation failed",
            status: 0,
            code: "SERVER_MUTATE_ERROR",
            raw: error,
        });
    }
}
