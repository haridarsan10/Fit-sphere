  import { useQuery } from "@tanstack/react-query";
  import { getClientById } from "../api/getClientById";

  export const useGetClientById = (gym_id:string,client_id:string) => {
    return useQuery({
      queryKey: ["client", gym_id,client_id],
      queryFn: () => getClientById(gym_id, client_id),
      enabled: !!gym_id && !!client_id,
    });
  };