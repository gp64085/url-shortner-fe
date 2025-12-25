import type { LoginRequest, RegisterRequest } from "../types/request";
import apiClient from "./apiClient";
import type { LoginResponse } from "./types/response";

export const authApi = {
  loginUser: (loginRequest: LoginRequest) =>
    apiClient.post<LoginResponse>("/users/login", loginRequest),
  createUser: (registerRequest: RegisterRequest) =>
    apiClient.post("/users/signup", registerRequest),
};
