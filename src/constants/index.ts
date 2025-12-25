export const AUTH_TOKEN_KEY = "auth_token";
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const RouterPath = ({
    HOME: "/",
    LOGIN: "/login",
    SIGNUP: "/signup",
    DASHBOARD: "/dashboard",
    DASHBOARD_LINKS: "/dashboard/links",
    DASHBOARD_ANALYTICS: "/dashboard/analytics",
    DASHBOARD_SETTINGS: "/dashboard/settings",
}) as const;