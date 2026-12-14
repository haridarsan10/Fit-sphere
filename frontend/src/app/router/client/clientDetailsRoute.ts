import { createRoute } from "@tanstack/react-router";
import { gymOwnerLayoutRoute } from "../gymOwner/gymOwnerLayoutRoute";
import ClientDetailsPage from "@/features/client/pages/ClientDetailsPage";

export const clientDetailsRoute = createRoute({
  getParentRoute: () => gymOwnerLayoutRoute,
  path: '/clients/$gymId/$clientId',
  component: ClientDetailsPage,
});