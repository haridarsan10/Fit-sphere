import { useMutation, useQueryClient } from "@tanstack/react-query";
import { endAssignment } from "../api/endAssignment";
import type { AxiosError } from "axios";
import {toast} from 'react-toastify';


interface EndAssignmentVariables {
  gym_id: string;
  assignment_id: string;
}

const useEndAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({gym_id,assignment_id}: EndAssignmentVariables)=>endAssignment(gym_id, assignment_id),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["clientAssignments", variables.gym_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["trainerAssignments", variables.gym_id],
      });

      toast.success('Assignment ended successfully')
    },
    onError:(error:AxiosError<any>)=>{
      const message=error?.response?.data?.message || "Something went wrong!"
      toast.error(message)
    }
  });
};

export default useEndAssignment;