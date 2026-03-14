import { apiGet } from "./api";

export async function getMetrics() {
  return apiGet("/metrics");
}