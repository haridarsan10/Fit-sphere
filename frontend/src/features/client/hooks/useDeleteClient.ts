
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import { deleteClient } from "../api/deleteClient";

type DeleteClientVariables = {
  gym_id: string;
  client_id: string;
};

export const useDeleteClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ gym_id, client_id }: DeleteClientVariables) => deleteClient(gym_id, client_id),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["clients", variables.gym_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["client", variables.gym_id, variables.client_id],
      });

      toast.success("Client deleted successfully");
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message=error.response?.data?.message || "Something went wrong!";
      toast.error(message);
    },
  });
};
