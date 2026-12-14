
import express from "express";
import authMiddleware from "../../../auth/presentation/middleware/authMiddleware.js";
import TrainerController from "../controller/TrainerController.js";
import type TokenService from "../../../auth/application/services/TokenService.js";
import authRoleMiddleware from "../../../auth/presentation/middleware/authRoleMiddleware.js";

export default function trainerRoute(trainerController: TrainerController,tokenService: TokenService) {
  const router = express.Router();

  router.post("/addTrainer",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
  trainerController.addTrainer(req, res);
  });

  router.get("/:gym_id/trainers",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
  trainerController.getTrainers(req, res);
  });

  router.get("/:gym_id/trainers/:trainer_id",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
  trainerController.getTrainerById(req, res);
  });

  router.patch("/:gym_id/trainers/:trainer_id",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
  trainerController.updateTrainer(req, res);
  });

  router.delete("/:gym_id/trainers/:trainer_id",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
  trainerController.deleteTrainer(req, res);
  });

  router.patch("/:gym_id/trainers/:trainer_id/status",authMiddleware(tokenService),authRoleMiddleware("Gymowner"),(req: any, res: any) => {
  trainerController.changeTrainerStatus(req, res);
  });

  return router;
}
