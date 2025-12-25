export interface LoginResponse {
    token: string
    message?: string
}

export interface ApiResponse<T, U extends object = object> {
    status: number
    data: T
    error: string | U
}

export interface UrlsResponse {
    id: string;
    targetUrl: string;
    title: string;
    shortCode: string;
    createdAt: string;
    updatedAt: string;
}