
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../Api";

//Loginform
function LoginPage() {
    const navigate = useNavigate();

    const [form, setForm] = useState({ email: "", password: "" });
    const [Message, setMessage] = useState("");

    //Submit hanldler
    const handleSubmit = async (e) => {
      e.preventDefault();
      setMessage("");
    try {
        const res = await Api.post("/user/login", form);

        localStorage.setItem("token", res.data.token);
        setMessage("Login Successfully!");
        //Navigate to customer form
        setTimeout(() => {
                navigate("/customerForm");
            }, 1500);

        } catch (error) {
            const errMsg =
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Login failed!";
            setMessage(errMsg);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200">
        <form onSubmit={handleSubmit}
             className="bg-sky-100 p-8 rounded-lg shadow-md w-full max-w-sm">
            <h2 className="text-2xl text-red-500 font-bold mb-5 text-center">Login</h2>
            {Message && (<p className="mb-4 text-center text-red-600 font-semibold">{Message}</p>)}

            {/* Name */}
            <div>
                <label htmlFor="text"
                className="block text-gray-700 font-medium mb-1">Email</label>
            <input type="email"
                name="email"
                placeholder="Enter your Email"
                className="w-full p-3 border rounded mb-3"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                />
            </div>   

             {/* Password */}
             <div>
                <label htmlFor="text"
                className="block text-gray-700 font-medium mb-1">Password</label>
                <input type="password"
                    name="password"
                    placeholder="Enter your Password"
                    className="w-full p-3 border rounded mb-3"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                />
                </div>
                
                {/* BUtton */}
                <button type="submit"
                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-green-600 cursor-pointer">
                    Login
                </button>
            </form>
        </div>
    );
}

export default LoginPage;
