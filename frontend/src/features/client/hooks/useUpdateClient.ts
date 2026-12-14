
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { updateClient } from "../api/updateClient";
import type { AxiosError } from "axios";
import type { UpdateClientInput } from "@/shared/types/client/ClientApiTypes";

type UpdateClientVariables = {
  gym_id: string;
  client_id: string;
  data:UpdateClientInput
};

export const useUpdateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ gym_id, client_id, data }: UpdateClientVariables) => updateClient(gym_id, client_id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["clients", variables.gym_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["client", variables.gym_id, variables.client_id],
      });

      toast.success("Client updated successfully");
    },

    onError: (error: AxiosError<any>) => {
      const message = error?.response?.data?.message || "Something went wrong!"
      toast.error(message)
    }
  });
};
