import type GymRepository from "../../../gym/domain/repositories/GymRepository.js"

export default class GetGymByIdAdmin{
  constructor(
    private gymRepo:GymRepository
  ){}

  async execute(gymId:string){
    
    const gym=await this.gymRepo.findById(gymId)
  
    if(!gym)return null    

    return gym
  }
}