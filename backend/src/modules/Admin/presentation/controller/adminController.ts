import ApproveGym from "../../application/use-cases/ApproveGym.js";
import RejectGym from "../../application/use-cases/RejectGym.js";
import GetAllGyms from "../../application/use-cases/GetAllGyms.js";
import GetGymByIdAdmin from "../../application/use-cases/GetGymByIdAdmin.js";

export default class adminController{
  constructor(
    private approveGymData:ApproveGym,
    private rejectGymData:RejectGym,
    private getAllGymData:GetAllGyms,
    private getGymByIdData:GetGymByIdAdmin
  ){}

  async GetAllGyms(req:any,res:any){
    try {
      const result= await this.getAllGymData.execute()
    
      if(!result){
        return res.status(404).json({message:"Failed to load gyms"})
      }

      return res.status(200).json(result)
      
    } catch (error:any) {
      return res.status(400).json({message:error.message})
    }
  }

  async GetGymById(req:any,res:any){
    try {
      
      const {gymId}=req.params


      const result=await this.getGymByIdData.execute(gymId)


      if(!result){
        return res.status(404).json({message:"Failed to load gym"})
      }
      
      return res.status(200).json(result)

    } catch (error:any) {
      return res.status(400).json({message:error.message})
    }
  }

  async ApproveGym(req:any,res:any){
    try {
      const {gymId}=req.params

      const result=await this.approveGymData.execute({gym_id:gymId})

      if (!result) {
        return res.status(404).json({message: "Gym not found"});
      }

      return res.status(200).json(result)

    } catch (error:any) {
      return res.status(400).json({message:error.message})
    }
  }

  async RejectGym(req:any,res:any){
    try {
      const {gymId}=req.params
      const {reason}=req.body

      const result=await this.rejectGymData.execute({gym_id:gymId,reason})

      if (!result) {
        return res.status(404).json({message: "Gym not found"});
      }

      return res.status(201).json(result)

    } catch (error:any) {
      return res.status(400).json({message:error.message})
    }
  }
}