import { createRoute } from "@tanstack/react-router";
import { gymOwnerLayoutRoute } from "../gymOwner/gymOwnerLayoutRoute";
import ClientListPage from "@/features/client/pages/ClientListPage";

export const clientListRoute = createRoute({
  getParentRoute: () => gymOwnerLayoutRoute,
  path: "/clients",
  component: ClientListPage,
});