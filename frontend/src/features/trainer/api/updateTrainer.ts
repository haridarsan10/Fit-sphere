import type { UpdateTrainerInput } from "@/shared/types/trainer/TrainerApiTypes";
import type { Trainer } from "@/shared/types/trainer/TrainerTypes";
import { apiClient } from "@/services/apiClient";

export const updateTrainer = async (
  gym_id: string,
  trainer_id: string,
  data: UpdateTrainerInput
): Promise<Trainer> => {
  const response = await apiClient.patch<Trainer>(
    `/trainer/${gym_id}/trainers/${trainer_id}`,
    data
  );

  return response.data;
};