import { createRoute } from "@tanstack/react-router";
import { adminLayoutRoute } from "./adminLayoutRoute";
import AdminGymDetailsPage from "@/features/admin/pages/AdminGymDetailsPage";

export const adminGymDetailsRoute=createRoute({
  getParentRoute: ()=>adminLayoutRoute,
  path:'/gyms/$gymId',
  component:AdminGymDetailsPage
})  