import { useMutation, useQueryClient } from "@tanstack/react-query"
import { approveGym } from "../api/approveGym"
import { toast } from "react-toastify";
import { useNavigate } from "@tanstack/react-router";
import type { AxiosError } from "axios";


export const useApproveGym = (gymId: string) => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()


  return useMutation({
    mutationFn: () => approveGym(gymId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['gyms']
      })

      queryClient.invalidateQueries({
        queryKey: ['gym']
      })

      toast.success('Gym approved successfully')

      navigate({
        to: "/admin/gyms/$gymId",
        params: { gymId },
        replace: true
      });
    },

    onError(error: AxiosError<any>) {
      const message = error?.response?.data?.message || "Something went wrong!"
      toast.error(message)
    }

  })
}