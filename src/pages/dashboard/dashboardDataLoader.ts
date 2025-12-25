import type { UrlsResponse } from "../../api/types/response";
import { usersApi } from "../../api/usersApi";

export interface DashboardData {
  urls: UrlsResponse[];
}

export const dashboardDataLoader = async (): Promise<DashboardData | null> => {
  const { status, data: response } = await usersApi.getUrls();
  if (status === 200) {
    return {
      urls: response.data,
    };
  }

  return null;
};
