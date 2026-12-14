
import { createRoute } from "@tanstack/react-router";

import { gymOwnerLayoutRoute } from "../gymOwner/gymOwnerLayoutRoute";
import EditClientPage from "@/features/client/pages/EditClientPage";

export const editClientRoute = createRoute({
  getParentRoute: () => gymOwnerLayoutRoute,
  path: "/clients/$gymId/$clientId/edit",
  component: EditClientPage,
});
