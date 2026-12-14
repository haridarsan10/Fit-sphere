
import { createRoute } from "@tanstack/react-router";
import { gymOwnerLayoutRoute } from "../gymOwner/gymOwnerLayoutRoute";
import EditTrainerPage from "@/features/trainer/pages/EditTrainerPage";

export const editTrainerRoute = createRoute({
  getParentRoute: () => gymOwnerLayoutRoute,
  path: "/trainers/$gymId/$trainerId/edit",
  component: EditTrainerPage,
});
