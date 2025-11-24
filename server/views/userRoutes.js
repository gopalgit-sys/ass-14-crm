import { Router } from "express";
import { register, login} from "../controllers/user.controller.js";


const userRouter = Router();

//Register routing
userRouter.post("/register",register);

//Login routing
userRouter.post("/login", login);

export default userRouter;