import express from "express"
import authMiddleware from "../../../auth/presentation/middleware/authMiddleware.js"
import ClientController from "../controller/ClientController.js"
import type TokenService from "../../../auth/application/services/TokenService.js"
import authRoleMiddleware from "../../../auth/presentation/middleware/authRoleMiddleware.js"

export default function clientRoute(clientController:ClientController,tokenService:TokenService){
  const router=express.Router()

  router.post("/addClient", authMiddleware(tokenService), authRoleMiddleware('Gymowner'),(req: any, res: any) => {
  clientController.addClient(req, res);
  });

  router.get("/:gym_id/clients", authMiddleware(tokenService), authRoleMiddleware('Gymowner'),(req: any, res: any) => {
  clientController.getClients(req, res);
  });

  router.get("/:gym_id/clients/:client_id", authMiddleware(tokenService), authRoleMiddleware('Gymowner'),(req: any, res: any) => {
  clientController.getClientById(req, res);
  });

  router.patch("/:gym_id/clients/:client_id", authMiddleware(tokenService), authRoleMiddleware('Gymowner'),(req: any, res: any) => {
  clientController.updateClient(req, res);
  });

  router.delete("/:gym_id/clients/:client_id", authMiddleware(tokenService), authRoleMiddleware('Gymowner'),(req: any, res: any) => {
  clientController.deleteClient(req, res);
  });

  router.patch("/:gym_id/clients/:client_id/status", authMiddleware(tokenService), authRoleMiddleware('Gymowner'),(req: any, res: any) => {
  clientController.changeClientStatus(req, res);
  });

  return router
}