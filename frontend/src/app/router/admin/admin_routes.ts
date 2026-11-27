import { adminAllGymsRoute } from "./adminAllGymsRoute";
import { adminDashboard } from "./adminDashboardRoute";
import { adminLayoutRoute } from "./adminLayoutRoute";
import { adminRoute } from "./adminRoute";
import { adminGymDetailsRoute } from "./adminGymDetailsRoute";

export const admin_routes = adminRoute.addChildren([
  adminLayoutRoute.addChildren([
    adminDashboard,
    adminAllGymsRoute,
    adminGymDetailsRoute
  ]),
]);