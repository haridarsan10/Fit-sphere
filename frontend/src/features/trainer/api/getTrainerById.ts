import { apiClient } from "@/services/apiClient";
import type { Trainer } from "@/shared/types/trainer/TrainerTypes";


export const getTrainerById = async (
  gym_id: string,
  trainer_id: string
): Promise<Trainer> => {
  const response = await apiClient.get<Trainer>(
    `/trainer/${gym_id}/trainers/${trainer_id}`
  );

  return response.data;
};
