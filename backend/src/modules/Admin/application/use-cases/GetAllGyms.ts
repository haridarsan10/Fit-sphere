import type GymRepository from "../../../gym/domain/repositories/GymRepository.js"

export default class GetAllGyms{
  constructor(
    private gymRepo:GymRepository
  ){}


  async execute(){

    const gyms=await this.gymRepo.findAll()

    return{
      hasGym:gyms.length>0,
      gyms
    }
  }
}