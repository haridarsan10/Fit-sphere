import { gymOwnerRoute } from "@/app/router/gymOwner/gymOwnerRoute";
import { gymOwnerLayoutRoute } from "@/app/router/gymOwner/gymOwnerLayoutRoute";
import { gymOwnerDashboard } from "@/app/router/gymOwner/gymOwnerDashboard";
import { gymOwnerMyGymsRoute } from "@/app/router/gymOwner/gymOwnerMyGyms";
import { gymOwnerAddGymRoute } from "./gymOwnerAddGym";
import { gymOwnerGymDetailsRoute } from "./gymOwnerGymDetailsRoute";
import { gymOwnerManageGymRoute } from "./gymOwnerManageGymRoute";
import { gymOwnerManageGymMediaRoute } from "./gymOwnerManageGymMediaRoute";

import { clientListRoute } from "../client/clientListRoute";
import { addClientRoute } from "../client/addClientRoute";
import { editClientRoute } from "../client/editClientRoute";
import { clientDetailsRoute } from "../client/clientDetailsRoute";

import { addTrainerRoute } from "../trainer/addTrainerRoute";
import { editTrainerRoute } from "../trainer/editTrainerRoute";
import { trainerDetailsRoute } from "../trainer/trainerDetailsRoute";
import { trainerListRoute } from "../trainer/trainerListRoute";

export const gymOwner_routes = gymOwnerRoute.addChildren([
  gymOwnerLayoutRoute.addChildren([
    gymOwnerDashboard,
    gymOwnerMyGymsRoute,
    gymOwnerAddGymRoute,
    gymOwnerGymDetailsRoute,
    gymOwnerManageGymRoute,
    gymOwnerManageGymMediaRoute,

    clientListRoute,
    addClientRoute,
    editClientRoute,
    clientDetailsRoute,

    addTrainerRoute,
    editTrainerRoute,
    trainerDetailsRoute,
    trainerListRoute
  ]),
]);