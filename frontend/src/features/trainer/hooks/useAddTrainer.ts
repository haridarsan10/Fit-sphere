import { useMutation } from "@tanstack/react-query"
import { useQueryClient } from "@tanstack/react-query"
import { addTrainer } from "../api/addTrainer"
import { toast } from "react-toastify";
import { AxiosError } from "axios";


export const useAddTrainer=()=>{
  const queryClient=useQueryClient()

  return useMutation({
    mutationFn:addTrainer,
    onSuccess:(_,variables)=>{
      queryClient.invalidateQueries({
        queryKey:["trianers",variables.gym_id]
      })

      toast.success("Trainer added successfully");
    },
    
    onError:(error:AxiosError<any>)=>{
      const message=error?.response?.data?.message || "Something went wrong!"
      toast.error(message)
    }
  })
}