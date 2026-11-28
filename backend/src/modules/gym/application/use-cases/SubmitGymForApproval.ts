import type GymRepository from "../../domain/repositories/GymRepository.js";


export default class SubmitGymForApproval {
  constructor(
    private gymRepo: GymRepository
  ){}

  async execute(gymId:string) {
    console.log('usecase reached')

    const gym=await this.gymRepo.findById(gymId)

    console.log(gym)

    if(!gym){
      throw new Error('Gym does not exist')
    }

    if(!gym.isProfileComplete()){
      throw new Error('Please complete your profile for approval')
    }

    if (!gym.isDraft() && !gym.isRejected()) {
      throw new Error("Only draft and rejected gyms can be submitted");
    }

    gym.submitForApproval()

    const updatedGym= await this.gymRepo.update(gym)

    return updatedGym
  }
}