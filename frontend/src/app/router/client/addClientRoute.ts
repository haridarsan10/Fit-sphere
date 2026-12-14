import { createRoute } from "@tanstack/react-router";
import { gymOwnerLayoutRoute } from "../gymOwner/gymOwnerLayoutRoute";
import AddClientPage from "@/features/client/pages/AddClientPage";

export const addClientRoute = createRoute({
  getParentRoute: () => gymOwnerLayoutRoute,
  path: "/clients/add",
  component: AddClientPage,
});