import { useQuery } from "@tanstack/react-query";
import { getClientAssignmentHistory } from "../api/getClientAssignmentHistory";

const useGetClientAssignmentHistory = (gym_id: string,client_id: string) => {
  return useQuery({
    queryKey: ["clientAssignments", gym_id, client_id],
    queryFn: () => getClientAssignmentHistory(gym_id, client_id),
    enabled: !!gym_id && !!client_id,
  });
};

export default useGetClientAssignmentHistory;