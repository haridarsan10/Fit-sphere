import { useQuery } from "@tanstack/react-query";
import { getTrainerAssignments } from "../api/getTrainerAssignments";

const useGetTrainerAssignments = (gym_id: string,trainer_id: string) => {
  return useQuery({
    queryKey: ["trainerAssignments", gym_id, trainer_id],
    queryFn: () => getTrainerAssignments(gym_id, trainer_id),
    enabled: !!gym_id && !!trainer_id,
  });
};

export default useGetTrainerAssignments;