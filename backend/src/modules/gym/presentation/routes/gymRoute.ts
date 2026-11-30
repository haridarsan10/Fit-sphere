import express from "express"
import authMiddleware from "../../../auth/presentation/middleware/authMiddleware.js"
import gymController from "../controller/GymController.js"
import type TokenService from "../../../auth/application/services/TokenService.js"
import authRoleMiddleware from "../../../auth/presentation/middleware/authRoleMiddleware.js"

export default function gymRoute(gymController:gymController,tokenService: TokenService){
  const router=express.Router()

  router.post("/", authMiddleware(tokenService), (req: any, res: any) => {
  gymController.addGym(req, res);
  });

  router.get("/", authMiddleware(tokenService), (req: any, res: any) => {
  gymController.getGyms(req, res);
  });

  router.get('/:gymId',authMiddleware(tokenService),(req:any,res:any)=>{
    gymController.getGymById(req,res)
  })

  router.patch('/:gymId',authMiddleware(tokenService),(req:any,res:any)=>{
    gymController.updateGym(req,res)
  })

  router.post('/:gymId/approval',authMiddleware(tokenService),authRoleMiddleware('Gymowner'),(req:any,res:any)=>{
    gymController.submitForApproval(req,res)
  })

  return router
}