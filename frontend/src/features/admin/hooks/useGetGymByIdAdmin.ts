import { useQuery } from "@tanstack/react-query"
import { getGymByIdAdmin } from "../api/getGymByIdAdmin"


export const useGetGymByIdAdmin=(gymId:string)=>{
  return useQuery({
    queryKey:["gym",gymId],
    queryFn:()=>getGymByIdAdmin(gymId),
    enabled:!!gymId
  })
}