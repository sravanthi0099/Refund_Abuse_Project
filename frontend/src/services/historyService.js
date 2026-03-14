import { apiGet } from "./api";

export async function getHistory(limit = 100) {
  return apiGet(`/history?limit=${limit}`);
}