import type { GetTrainersResponse } from "@/shared/types/trainer/TrainerApiTypes";
import { apiClient } from "@/services/apiClient";

export const getTrainers = async (gym_id: string): Promise<GetTrainersResponse> => {
  const response = await apiClient.get<GetTrainersResponse>(`/trainer/${gym_id}/trainers`);
  return response.data;
};
