
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";

import type { ChangeTrainerStatusInput } from "@/shared/types/trainer/TrainerApiTypes";
import { changeTrainerStatus } from "../api/changeTrainerStatus";

type ChangeTrainerStatusVariables = {
  gym_id: string;
  trainer_id: string;
  data: ChangeTrainerStatusInput;
};

export const useChangeTrainerStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ gym_id, trainer_id, data }: ChangeTrainerStatusVariables) =>
      changeTrainerStatus(gym_id, trainer_id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["trainers", variables.gym_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["trainer", variables.gym_id, variables.trainer_id],
      });

      toast.success("Trainer status updated successfully");
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message=error.response?.data?.message || "Something went wrong!";
      toast.error(message);
    },
  });
};
