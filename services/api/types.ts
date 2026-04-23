export interface ApiResponse<T = unknown> {
    data: T;
    message?: string;
    statusCode?: number;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPreviousPage?: boolean;
    [key: string]: unknown;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: PaginationMeta;
    links?: Record<string, string | null>;
}

export type LaravelPaginationLinks = Record<string, string | null>;
export type LaravelPaginationMeta = PaginationMeta;

export interface ValidationErrorResponse {
    message: string | string[];
    errors?: Record<string, string[]>;
    statusCode?: number;
    error?: string;
}

export type LaravelValidationError = ValidationErrorResponse;

export interface MessageResponse {
    message: string;
}

export type QueryParamPrimitive = string | number | boolean | undefined | null;
export type QueryParamValue = QueryParamPrimitive | QueryParamPrimitive[];

export interface PaginationParams {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
    search?: string;
    [key: string]: QueryParamValue;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface RequestConfig extends Omit<RequestInit, "method" | "body" | "headers"> {
    params?: Record<string, QueryParamValue>;
    timeout?: number;
    headers?: Record<string, string>;
    auth?: boolean;
    baseURL?: string;
    tags?: string[];
    revalidate?: number | false;
}

export type RequestInterceptor = (
    url: string,
    config: RequestInit
) => Promise<{ url: string; config: RequestInit }> | { url: string; config: RequestInit };

export type ResponseInterceptor = (
    response: Response,
    requestUrl: string
) => Promise<Response> | Response;

export type ErrorInterceptor = (
    error: unknown,
    requestUrl: string
) => Promise<void> | void;
