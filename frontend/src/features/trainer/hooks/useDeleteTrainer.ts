
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import { deleteTrainer } from "../api/deleteTrainer";


type DeleteTrainerVariables = {
  gym_id: string;
  trainer_id: string;
};

export const useDeleteTrainer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ gym_id, trainer_id }: DeleteTrainerVariables) =>
      deleteTrainer(gym_id, trainer_id),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["trainers", variables.gym_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["trainer", variables.gym_id, variables.trainer_id],
      });

      toast.success("Trainer deleted successfully");
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message=error.response?.data?.message || "Something went wrong!";
      toast.error(message);
    },
  });
};
