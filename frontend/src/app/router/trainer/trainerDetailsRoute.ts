
import { createRoute } from "@tanstack/react-router";
import { gymOwnerLayoutRoute } from "../gymOwner/gymOwnerLayoutRoute";
import TrainerDetailsPage from "@/features/trainer/pages/TrainerDetailsPage";

export const trainerDetailsRoute = createRoute({
  getParentRoute: () => gymOwnerLayoutRoute,
  path: "/trainers/$gymId/$trainerId",
  component: TrainerDetailsPage,
});
