import type { UrlShortnerRequest } from "../types/request";
import apiClient from "./apiClient";

export const urlApi = {
  create: (body: UrlShortnerRequest) => apiClient.post("/urls", body),
  getUrlByShortCode: (shortCode: string) => apiClient.get(`/urls/${shortCode}`),
};
