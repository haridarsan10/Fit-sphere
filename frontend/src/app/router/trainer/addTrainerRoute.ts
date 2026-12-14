import { createRoute } from "@tanstack/react-router";

import { gymOwnerLayoutRoute } from "../gymOwner/gymOwnerLayoutRoute";
import AddTrainerPage from "@/features/trainer/pages/AddTrainerPage";

export const addTrainerRoute = createRoute({
  getParentRoute: () => gymOwnerLayoutRoute,
  path: "/trainers/add",
  component: AddTrainerPage,
});