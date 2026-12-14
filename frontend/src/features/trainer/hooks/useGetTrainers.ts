import { useQuery } from "@tanstack/react-query";
import { getTrainers } from "../api/getTrainers";

export const useGetTrainers = (gym_id: string) => {
  return useQuery({
    queryKey: ["trainers", gym_id],
    queryFn: () => getTrainers(gym_id),
    enabled: !!gym_id,
  });
};