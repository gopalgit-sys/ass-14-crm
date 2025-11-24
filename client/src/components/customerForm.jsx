import { useState } from "react";
import Api from "../Api";
import {useNavigate } from 'react-router-dom';

function CustomerForm() {
    const navigate = useNavigate();

    const [form, setForm] = useState({ name: "", email: "", phone:"" });
    const [message, setMessage] = useState("")

    // Create Customer
    const create = async (e) => {
        e.preventDefault();
    const token = localStorage.getItem("token");
    if(!token){
        return ("User is Invalid!");
    }
    try{
        const response = await Api.post("/customer/create", form);
        console.log(response.data)
        setMessage("Customer Added successfully")

        //navigate to customerlist
        setTimeout(()=>{
            navigate("/customerlist")
        },1000);

    }catch(error){
        console.error(error);
    };
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
           <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
            <h2 className="text-2xl text-red-500 font-bold mb-5 text-center">
            Add Customer</h2>

            {message && (<p className="text-center mb-4 text-red-600 font-medium">{message}</p>)}

        <form onSubmit={create} className="space-y-2">
            {/* Name field */}
            <div>
            <label htmlFor="text"
                className="block text-gray-700 font-medium mb-1">Name</label>
            <input
                className="w-full p-3 border rounded mb-3"
                placeholder="Enter Customer Name..."
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
            />
            </div>
            {/* Email field */}
            <div>
            <label htmlFor="text"
                className="block text-gray-700 font-medium mb-1">Email</label>
            <input
                className="w-full p-3 border rounded mb-3"
                placeholder="Enter Customer Email..."
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
            />
            </div>
            {/* Phone No. field */}
            <div>
            <label htmlFor="text"
                className="block text-gray-700 font-medium mb-1">Phone No.</label>
            <input
                className="w-full p-3 border rounded mb-3"
                placeholder="Enter Customer Phone No...."
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
            />
            </div>
            {/* Button field */}
            <button type="submit"
                className="w-full bg-blue-600 text-white p-3 rounded hover:bg-green-600 cursor-pointer">
                Add Customer</button>
        </form>
        </div>
        </div>
    );
}

export default CustomerForm;
