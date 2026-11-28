import express from "express"
import authMiddleware from "../../../auth/presentation/middleware/authMiddleware.js"
import authRoleMiddleware from "../../../auth/presentation/middleware/authRoleMiddleware.js"
import adminController from "../controller/adminController.js"
import type TokenService from "../../../auth/application/services/TokenService.js"

export default function adminRoute(adminController:adminController,tokenService:TokenService){
  const router=express.Router()

  router.get('/gyms',authMiddleware(tokenService),authRoleMiddleware('Admin'),(req:any,res:any)=>{
   adminController.GetAllGyms(req,res)
  })

  router.get('/gyms/:gymId',authMiddleware(tokenService),authRoleMiddleware('Admin'),(req:any,res:any)=>{
    adminController.GetGymById(req,res)
  })

  router.patch('/gyms/:gymId/approve',authMiddleware(tokenService),authRoleMiddleware('Admin'),(req:any,res:any)=>{
   adminController.ApproveGym(req,res)
  })

  router.patch('/gyms/:gymId/reject',authMiddleware(tokenService),authRoleMiddleware('Admin'),(req:any,res:any)=>{4
   adminController.RejectGym(req,res)
  })

  return router
}