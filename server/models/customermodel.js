import mongoose from "mongoose";

//Customer Schema

const CustomerSchema = mongoose.Schema({
    name:{
        type: String,
        require: true
    },
    email:{
        type: String,
        require: true
    },
    phone:{
        type: String,
        require: true
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }
});

const Customer = mongoose.model("customer", CustomerSchema )

export default Customer;


