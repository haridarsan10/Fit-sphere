import { useQuery } from "@tanstack/react-query";
import { getClients } from "../api/getClients";

export const useGetClients=(gym_id:string)=>{
  return useQuery({
    queryKey:["clients",gym_id],
    queryFn:()=>getClients(gym_id),
    enabled:!!gym_id
  })
}