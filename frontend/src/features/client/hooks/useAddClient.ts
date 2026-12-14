import { useMutation } from "@tanstack/react-query";
import { addClient } from "../api/addClient";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { AxiosError } from "axios";


export const useAddClient=()=>{

  const queryClient=useQueryClient()

  return useMutation({
    mutationFn:addClient,
    onSuccess:(_,variables)=>{
      queryClient.invalidateQueries({
        queryKey:["clients",variables.gym_id]
      })

      toast.success("Client added successfully");
    },
    
    onError:(error:AxiosError<any>)=>{
      const message=error?.response?.data?.message || "Something went wrong!"
      toast.error(message)
    }
  })
}