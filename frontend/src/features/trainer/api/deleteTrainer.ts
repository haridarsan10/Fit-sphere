import { apiClient } from "@/services/apiClient";


export const deleteTrainer = async (
  gym_id: string,
  trainer_id: string
): Promise<void> => {
  await apiClient.delete(
    `/trainer/${gym_id}/trainers/${trainer_id}`
  );
};