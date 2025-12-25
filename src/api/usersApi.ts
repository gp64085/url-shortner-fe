import type { UrlShortnerRequest } from "./types/request";
import apiClient from "./apiClient";
import type { ApiResponse, UrlsResponse } from "./types/response";

export const usersApi = {
  getUrls: () => apiClient.get<ApiResponse<UrlsResponse[]>>("/users/urls"),
  deleteUrl: (id: string) =>
    apiClient.delete<ApiResponse<void>>(`/users/urls/${id}`),
  createShortenUrl: (body: UrlShortnerRequest) =>
    apiClient.post<ApiResponse<UrlsResponse>>("/users/urls", body),
};
