import { QueryCache, QueryClient, useMutation, useQueryClient } from "@tanstack/react-query"
import { submitForApproval } from "../api/submitForApproval"
import { toast } from "react-toastify"
import { AxiosError } from "axios"

export const useSubmitApproval = (gymId: string) => {

  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => submitForApproval(gymId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["gym", gymId]
      })

      toast.success('Gym submitted for approval')
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message =error.response?.data?.message || "Unable to submit for approval";
        toast.error(message);
    },
  })
}