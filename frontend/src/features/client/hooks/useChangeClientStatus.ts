
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import { changeClientStatus } from "../api/changeClientStatus";
import type { ChangeClientStatusInput } from "@/shared/types/client/ClientApiTypes";

type ChangeClientStatusVariables = {
  gym_id: string;
  client_id: string;
  data: ChangeClientStatusInput;
};

export const useChangeClientStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ gym_id, client_id, data }: ChangeClientStatusVariables)=>changeClientStatus(gym_id, client_id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["clients", variables.gym_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["client", variables.gym_id, variables.client_id],
      });

      toast.success("Client status updated successfully");
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message =error.response?.data?.message || "Something went wrong!";
      toast.error(message);
    },
  });
};
