import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reassignTrainer } from "../api/reassignTrainer";
import {toast} from 'react-toastify';
import type { AxiosError } from "axios";


interface ReassignTrainerVariables {
  gym_id: string;
  client_id: string;
  new_trainer_id: string;
}

const useReassignTrainer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ gym_id,client_id,new_trainer_id }: ReassignTrainerVariables) => reassignTrainer(gym_id, client_id,{new_trainer_id}),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["clientAssignments", variables.gym_id, variables.client_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["trainerAssignments", variables.gym_id],
      });

      toast.success('Assignment reassigned successfully')
    },
    onError:(error:AxiosError<any>)=>{
      const message=error?.response?.data?.message || "Something went wrong!"
      toast.error(message)
    }
  });
};

export default useReassignTrainer;