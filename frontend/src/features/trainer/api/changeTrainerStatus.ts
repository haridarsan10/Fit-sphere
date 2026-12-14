import type { ChangeTrainerStatusInput } from "@/shared/types/trainer/TrainerApiTypes";
import type { Trainer } from "@/shared/types/trainer/TrainerTypes";
import { apiClient } from "@/services/apiClient";

export const changeTrainerStatus = async (gym_id: string,trainer_id: string,data: ChangeTrainerStatusInput): Promise<Trainer> => {
  const response = await apiClient.patch<Trainer>(`/trainer/${gym_id}/trainers/${trainer_id}/status`,data);
  return response.data;
};