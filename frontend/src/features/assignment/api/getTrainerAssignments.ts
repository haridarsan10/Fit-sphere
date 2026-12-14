import { apiClient } from "@/services/apiClient";
import type { GetTrainerAssignmentsResponse } from "@/shared/types/assignment/AssignmentTypes";

export const getTrainerAssignments = async (
  gym_id: string,
  trainer_id: string
): Promise<GetTrainerAssignmentsResponse> => {
  const response = await apiClient.get(
    `/assignment/${gym_id}/trainers/${trainer_id}/assignments`
  );

  return response.data;
};
