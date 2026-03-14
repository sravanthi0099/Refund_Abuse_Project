import { apiPost, apiPut } from "./api";

export async function predictRefund(payload) {
  return apiPost("/predict", payload);
}

export async function setAdminDecision(predictionId, status, note = "") {
  return apiPut(`/decision/${predictionId}`, { status, note });
}