import {Router} from "express";
import auth from "../middlewares/authMiddleware.js";
import { CreateCustomer, DeleteCustomer, GetCustomers, UpdateCustomer } from "../controllers/customer.controller.js";


const customerRouter = Router();

//Routes
customerRouter.get("/get", auth, GetCustomers);
customerRouter.post("/create", auth, CreateCustomer);
customerRouter.put("/update/:id", auth, UpdateCustomer);
customerRouter.delete("/delete/:id", auth, DeleteCustomer);


 export default customerRouter;


