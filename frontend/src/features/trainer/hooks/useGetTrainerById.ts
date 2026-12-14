import { useQuery } from "@tanstack/react-query";
import { getTrainerById } from "../api/getTrainerById";

export const useGetTrainerById = (
  gym_id: string,
  trainer_id: string
) => {
  return useQuery({
    queryKey: ["trainer", gym_id, trainer_id],
    queryFn: () => getTrainerById(gym_id, trainer_id),
    enabled: !!gym_id && !!trainer_id,
  });
};