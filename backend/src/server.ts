
import "dotenv/config";
import express from "express";


//ROUTES

import authRoute from "./modules/auth/presentation/routes/authRoute.js";
import gymRoute from "./modules/gym/presentation/routes/gymRoute.js";
import gymMediaRoute from "./modules/gym/presentation/routes/gymMediaRoutes.js";
import clientRoute from "./modules/client/presentation/routes/clientRoute.js";
import trainerRoute from "./modules/trainer/presentation/routes/trainerRoute.js";
import adminRoute from "./modules/Admin/presentation/routes/adminRoute.js";
import assignmentRoute from "./modules/assignment/presentation/routes/assignmentRoute.js";

//REPOSITORIES

// Auth
import MongoOtpRepository from "./modules/auth/infrastructure/MongoOtpRepository.js";
import MongoAccountRepository from "./modules/auth/infrastructure/MongoAccountRepository.js";

// Gym
import MongoGymRepository from "./modules/gym/infrastructure/MongoGymRepository.js";
import MongoGymMediaRepository from "./modules/gym/infrastructure/MongoGymMediaRepository.js";

// Client
import MongoClientRepository from "./modules/client/infrastructure/MongoClientRepository.js";

// Trainer
import MongoTrainerRepository from "./modules/trainer/infrastructure/MongoTrainerRepository.js";

//Assignment
import MongoTrainerClientAssignmentRepository from "./modules/assignment/infrastructure/MongoTrainerClientAssignmentRepository.js";

//USE CASES

// Auth
import Register from "./modules/auth/application/use-cases/Register.js";
import VerifyOtp from "./modules/auth/application/use-cases/VerifyOtp.js";
import Login from "./modules/auth/application/use-cases/Login.js";
import SendOtp from "./modules/auth/application/use-cases/SendOtp.js";

// Gym
import AddGym from "./modules/gym/application/use-cases/AddGym.js";
import GetGyms from "./modules/gym/application/use-cases/GetGyms.js";
import GetGymById from "./modules/gym/application/use-cases/GetGymById.js";
import UpdateGym from "./modules/gym/application/use-cases/UpdateGym.js";
import SubmitGymForApproval from "./modules/gym/application/use-cases/SubmitGymForApproval.js";

// Gym Media
import AddGymMedia from "./modules/gym/application/use-cases/AddGymMedia.js";
import UpdateGymMedia from "./modules/gym/application/use-cases/UpdateGymMedia.js";
import DeleteGymMedia from "./modules/gym/application/use-cases/DeleteGymMedia.js";

// Client
import AddClient from "./modules/client/application/use-cases/AddClient.js";
import GetClients from "./modules/client/application/use-cases/GetClients.js";
import GetClientById from "./modules/client/application/use-cases/GetClientById.js";
import UpdateClient from "./modules/client/application/use-cases/UpdateClient.js";
import DeleteClient from "./modules/client/application/use-cases/DeleteClient.js";
import ChangeClientStatus from "./modules/client/application/use-cases/ChangeClientStatus.js";

// Trainer
import AddTrainer from "./modules/trainer/application/use-cases/AddTrainer.js";
import GetTrainers from "./modules/trainer/application/use-cases/GetTrainers.js";
import GetTrainerById from "./modules/trainer/application/use-cases/GetTrainerById.js";
import UpdateTrainer from "./modules/trainer/application/use-cases/UpdateTrainer.js";
import DeleteTrainer from "./modules/trainer/application/use-cases/DeleteTrainer.js";
import ChangeTrainerStatus from "./modules/trainer/application/use-cases/ChangeTrainerStatus.js";

//Assignment
import CreateTrainerClientAssignment from "./modules/assignment/application/use-cases/CreateTrainerClientAssignment.js";
import EndAssignment from "./modules/assignment/application/use-cases/EndAssignment.js";
import GetAssignments from "./modules/assignment/application/use-cases/GetAssignments.js";
import GetClientAssignmentHistory from "./modules/assignment/application/use-cases/GetClientAssignmentHistory.js";
import GetTrainerAssignments from "./modules/assignment/application/use-cases/GetTrainerAssignments.js";
import ReassignTrainerClient from "./modules/assignment/application/use-cases/ReassignTrainerClient.js";

// Admin
import ApproveGym from "./modules/Admin/application/use-cases/ApproveGym.js";
import RejectGym from "./modules/Admin/application/use-cases/RejectGym.js";
import GetAllGyms from "./modules/Admin/application/use-cases/GetAllGyms.js";
import GetGymByIdAdmin from "./modules/Admin/application/use-cases/GetGymByIdAdmin.js";


//SERVICES

import BcryptPasswordHasher from "./infrastructure/services/Bcrypt/BcryptPasswordHasher.js";
import EmailOtpService from "./infrastructure/services/Email/EmailOtpService.js";
import OtpGeneratorService from "./infrastructure/services/Otp/OtpGeneratorService.js";
import JwtTokenService from "./infrastructure/services/Jwt/JwtTokenService.js";
import { CloudinaryMediaStorage } from "./infrastructure/services/Cloudinary/CloudinaryMediaStorage.js";


//CONTROLLERS

import authController from "./modules/auth/presentation/controller/authController.js";
import gymController from "./modules/gym/presentation/controller/GymController.js";
import gymMediaController from "./modules/gym/presentation/controller/GymMediaController.js";
import clientController from "./modules/client/presentation/controller/ClientController.js";
import trainerController from "./modules/trainer/presentation/controller/TrainerController.js";
import adminController from "./modules/Admin/presentation/controller/adminController.js";
import trainerClientAssignmentController from "./modules/assignment/presentation/controller/TrainerClientAssignmentController.js";


// DATABASE

import { connectDB } from "./infrastructure/database/connect/MongoConnection.js";



const app = express();

connectDB()

app.use(express.json());

//repositories
const accRepository=new MongoAccountRepository()
const otpRepo=new MongoOtpRepository()
const gymMediaRepo=new MongoGymMediaRepository()
const gymRepo=new MongoGymRepository(gymMediaRepo)
const clientRepo=new MongoClientRepository()
const trainerRepo=new MongoTrainerRepository()
const assignmentRepo=new MongoTrainerClientAssignmentRepository()


//services
const passwordHasher=new BcryptPasswordHasher()
const otpService=new EmailOtpService()
const otpGenerator=new OtpGeneratorService()
const tokenService=new JwtTokenService()
const mediastorage=new CloudinaryMediaStorage()

//useCases
const sendOtp=new SendOtp(otpRepo,accRepository,otpService,otpGenerator)
const registerUsecase=new Register(accRepository,passwordHasher,sendOtp)
const verifyOtp=new VerifyOtp(accRepository,otpRepo)
const loginUsecase=new Login(accRepository,passwordHasher,tokenService)


const addGymUseCase= new AddGym(gymRepo)
const getGymUseCase= new GetGyms(gymRepo)
const getGymByIdUseCase=new GetGymById(gymRepo)
const updateGymUseCase=new UpdateGym(gymRepo)
const submitApprovalUseCase=new SubmitGymForApproval(gymRepo)

const addGymMedia= new AddGymMedia(mediastorage,gymRepo,gymMediaRepo)
const updateGymMedia=new UpdateGymMedia(mediastorage,gymRepo,gymMediaRepo)
const deleteGymMedia=new DeleteGymMedia(mediastorage,gymRepo,gymMediaRepo)

const addClient=new AddClient(clientRepo,gymRepo)
const changeClientStatus=new ChangeClientStatus(gymRepo,clientRepo)
const deleteClient=new DeleteClient(gymRepo,clientRepo)
const getClientById=new GetClientById(clientRepo,gymRepo)
const getClients=new GetClients(clientRepo,gymRepo)
const updateClient=new UpdateClient(clientRepo,gymRepo)


const addTrainer = new AddTrainer(trainerRepo, gymRepo);
const getTrainers = new GetTrainers(trainerRepo, gymRepo);
const getTrainerById = new GetTrainerById(trainerRepo, gymRepo);
const updateTrainer = new UpdateTrainer(trainerRepo, gymRepo);
const deleteTrainer = new DeleteTrainer(gymRepo, trainerRepo);
const changeTrainerStatus = new ChangeTrainerStatus(gymRepo, trainerRepo);

const createAssignment=new CreateTrainerClientAssignment(assignmentRepo,gymRepo,trainerRepo,clientRepo)
const endAssignment=new EndAssignment(assignmentRepo,gymRepo)
const getAssignments=new GetAssignments(assignmentRepo,gymRepo)
const getTrainerAssignments=new GetTrainerAssignments(gymRepo,trainerRepo,assignmentRepo)
const reassignAssignment=new ReassignTrainerClient(assignmentRepo,gymRepo,trainerRepo,clientRepo)
const clientAssignmentHistory=new GetClientAssignmentHistory(assignmentRepo,gymRepo,clientRepo)

const approveGymUseCase=new ApproveGym(gymRepo)
const rejectGymUseCase=new RejectGym(gymRepo)
const getAllGymsUseCase=new GetAllGyms(gymRepo)
const getGymByIdAdminUseCase= new GetGymByIdAdmin(gymRepo)

//controller
const AuthController=new authController(verifyOtp,registerUsecase,loginUsecase)
const GymController=new gymController(addGymUseCase,getGymUseCase,getGymByIdUseCase,updateGymUseCase,submitApprovalUseCase)
const GymMediaController=new gymMediaController(addGymMedia,updateGymMedia,deleteGymMedia)
const AdminController=new adminController(approveGymUseCase,rejectGymUseCase,getAllGymsUseCase,getGymByIdAdminUseCase)
const ClientController=new clientController(addClient,getClients,getClientById,updateClient,deleteClient,changeClientStatus)
const TrainerController=new trainerController(addTrainer,getTrainers,getTrainerById,updateTrainer,deleteTrainer,changeTrainerStatus)
const AssignmentController=new trainerClientAssignmentController(createAssignment,endAssignment,getAssignments,getTrainerAssignments,clientAssignmentHistory,reassignAssignment)

app.get("/", (req, res) => {
  res.send("Backend running");
});

const PORT = process.env.PORT || 5000;

app.use('/api',authRoute(AuthController))
app.use('/api/gym',gymRoute(GymController,tokenService))
app.use('/api/gymMedia',gymMediaRoute(GymMediaController,tokenService))
app.use('/api/admin',adminRoute(AdminController,tokenService))
app.use('/api/client',clientRoute(ClientController,tokenService))
app.use('/api/trainer',trainerRoute(TrainerController,tokenService))
app.use('/api/assignment',assignmentRoute(AssignmentController,tokenService))

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});