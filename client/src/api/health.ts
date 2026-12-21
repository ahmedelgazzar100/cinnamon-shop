import { apiClient } from "./client";

type HealthResponse = {
  status: string;
};

export async function getHealth(): Promise<string> {
  const response = await apiClient.get<HealthResponse>("/api/health");
  return response.data.status;
}
