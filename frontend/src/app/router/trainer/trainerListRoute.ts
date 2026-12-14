
import { createRoute } from "@tanstack/react-router";

import { gymOwnerLayoutRoute } from "../gymOwner/gymOwnerLayoutRoute";
import TrainerListPage from "@/features/trainer/pages/TrainerListPage";

export const trainerListRoute = createRoute({
  getParentRoute: () => gymOwnerLayoutRoute,
  path: "/trainers",
  component: TrainerListPage,
});