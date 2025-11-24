import Customer from "../models/customermodel.js";

//Get All customers
export async function GetCustomers(req, res){
    try{
        const Customers = await Customer.find({createdBy: req.user});
        res.json(Customers);
    }catch(error){
        res.status(500).json({error: error.message});
    }
};


//Create customer
export async function CreateCustomer (req, res){
    try{
        const customer = await Customer.create(req.body);
        res.status(201).json({message:"Customer Create Successfully!",customer});
    }
    catch(error){
        res.status(500).json({error: error.message});
    };
};

//Update Customer
export async function UpdateCustomer(req,res){
    try{
        const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {new: true});
        return res.json({
            message: "Customer Updated Succesfully!",
            customer });
    }catch(error){
        res.status(501).json({error: error.message});
    }
};

//Delete customer
export async function DeleteCustomer(req,res){
    try{
        const customer = await Customer.findByIdAndDelete(req.params.id);
        res.json({message: "Customer Removed Successfully"});
    }catch(error){
        res.status(501).json({error: error.message});
    }
};


