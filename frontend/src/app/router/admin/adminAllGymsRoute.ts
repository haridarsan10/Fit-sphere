import { createRoute } from "@tanstack/react-router";
import { adminLayoutRoute } from "./adminLayoutRoute";
import AdminGymsPage from "@/features/admin/pages/AdminGymsPage";

export const adminAllGymsRoute=createRoute({
  getParentRoute:()=>adminLayoutRoute,
  path:'/gyms',
  component:AdminGymsPage
})