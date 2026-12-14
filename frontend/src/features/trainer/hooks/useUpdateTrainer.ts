
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";

import { updateTrainer } from "../api/updateTrainer";
import type { UpdateTrainerInput } from "@/shared/types/trainer/TrainerApiTypes";

type UpdateTrainerVariables = {
  gym_id: string;
  trainer_id: string;
  data: UpdateTrainerInput;
};

export const useUpdateTrainer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ gym_id, trainer_id, data }: UpdateTrainerVariables) => updateTrainer(gym_id, trainer_id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["trainers", variables.gym_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["trainer", variables.gym_id, variables.trainer_id],
      });

      toast.success("Trainer updated successfully");
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message=error.response?.data?.message || "Something went wrong!";
      toast.error(message);
    },
  });
};
