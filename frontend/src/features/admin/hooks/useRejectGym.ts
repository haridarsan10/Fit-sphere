import { useMutation, useQueryClient } from "@tanstack/react-query"
import { rejectGym } from "../api/rejectGym"
import { useNavigate } from "@tanstack/react-router"
import { toast } from "react-toastify"
import type { AxiosError } from "axios";


export const useRejectGym = (gymId: string) => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  return useMutation({

    mutationFn: (reason:string) => rejectGym(gymId,reason),
    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["gym"]
      })

      queryClient.invalidateQueries({
        queryKey: ['gym']
      })

      toast.success('Gym rejected successfully')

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