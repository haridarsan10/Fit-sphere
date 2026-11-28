import type GymRepository from "../../domain/repositories/GymRepository.js";


export default class SubmitGymForApproval {
  constructor(
    private gymRepo: GymRepository
  ){}

  async execute(gymId:string) {
    const gym=await this.gymRepo.findById(gymId)

    if(!gym){
      throw new Error('Gym does not exist')
    }

    gym.submitForApproval()

    const updatedGym= await this.gymRepo.update(gym)

    return updatedGym
  }
}