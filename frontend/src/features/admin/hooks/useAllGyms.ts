import { useQuery } from "@tanstack/react-query";
import { allGyms } from "../api/allGyms";

export const useAllGyms=()=>{
  return useQuery({
    queryKey:["gyms"],
    queryFn:allGyms
  })
}