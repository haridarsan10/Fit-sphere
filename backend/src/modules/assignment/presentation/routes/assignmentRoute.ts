
import express from "express";

import authMiddleware from "../../../auth/presentation/middleware/authMiddleware.js";
import authRoleMiddleware from "../../../auth/presentation/middleware/authRoleMiddleware.js";

import type TokenService from "../../../auth/application/services/TokenService.js";
import TrainerClientAssignmentController from "../controller/TrainerClientAssignmentController.js";

export default function assignmentRoute(assignmentController: TrainerClientAssignmentController,tokenService: TokenService){
  const router = express.Router();

  router.post("/:gym_id/assignments",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
    assignmentController.createAssignment(req, res);
  });

  router.get("/:gym_id/assignments",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
    assignmentController.getAssignments(req, res);
  });

  router.get("/:gym_id/trainers/:trainer_id/assignments",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
    assignmentController.trainerAssignments(req, res);
  });

  router.get("/:gym_id/clients/:client_id/assignments",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
    assignmentController.clientAssignmentHistory(req, res);
  });

  router.patch("/:gym_id/assignments/:assignment_id/end",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
    assignmentController.endAssignment(req, res);
  });

  router.patch("/:gym_id/clients/:client_id/reassign",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
    assignmentController.reassignAssignment(req, res);
  });

  return router;
}
