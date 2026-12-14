import { useMutation } from "@tanstack/react-query"
import { createAssignment } from "../api/createAssignment"
import { useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import {toast} from 'react-toastify';


interface CreateAssignmentVariables {
  gym_id: string;
  client_id: string;
  trainer_id: string;
}

export const useCreateAssignment= ()=>{
  const queryClient=useQueryClient()

  return useMutation({
    mutationFn:({gym_id,client_id,trainer_id}:CreateAssignmentVariables)=>createAssignment(gym_id,{client_id,trainer_id}),

    onSuccess:(_,variables)=>{
      queryClient.invalidateQueries({
        queryKey:["clientAssignments",variables.gym_id,variables.client_id]
      }),

      queryClient.invalidateQueries({
        queryKey:["trainerAssignments",variables.gym_id,variables.trainer_id]
      })

      toast.success('Assignment created successfully')

    },
     onError:(error:AxiosError<any>)=>{
      const message=error?.response?.data?.message || "Something went wrong!"
      toast.error(message)
    }

  })
}