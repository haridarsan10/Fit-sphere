
import { useMutation, useQueryClient } from "@tanstack/react-query";
import updateGymMedia from "../api/updateGymMedia";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";

export const useUpdateGymMedia = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateGymMedia,

    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({
        queryKey: ["gym", variables.gym_id],
      });

      toast.success("Media updated successfully");
    },

    onError: (error: AxiosError<any>) => {
      const message =
        error?.response?.data?.message || "Something went wrong!";

      toast.error(message);
    },
  });
};
