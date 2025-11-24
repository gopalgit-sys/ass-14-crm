import {useState} from "react";
import {useNavigate} from "react-router-dom"
import Api from "../Api";


// Register
function RegisterPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [Message, setMessage] = useState("");
    //Form Handler
    const handleChange = (e)=>{
        setFormData({...formData,[e.target.name]: e.target.value});
    };

    //Submit handler
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setMessage("");

        try{
            const res = await Api.post("/user/register",formData);

            setMessage(res.data.message || "Register Successfully!");
            setFormData({
                name: "",
                email: "",
                password: ""
            });
            // navigate to login page
            setTimeout(()=>{
                navigate("/loginPage");
            },2000);
            

        }catch(error){
            const errMsg = error.response?.data?.message ||
                           error.response?.data?.error ||
                           "Register failed";
            
           setMessage(errMsg);
        }
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
        <form onSubmit={handleSubmit}
         className="bg-sky-100 p-8 rounded-lg shadow-md w-full max-w-sm">

        <h2 className="text-2xl text-red-500 font-bold mb-5 text-center">Register</h2>

        {Message &&(
            <p className="mb-4 text-center text-red-600 font-medium">{Message}</p>
        )}
          {/* Name */}  
            <div>
                <label htmlFor="text"
                className="block text-gray-700 font-medium mb-1">UserName</label>
                
                <input type="text"
                name="name" 
                className="w-full p-3 border rounded mb-3"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter Your name"
                required />
            </div>

            {/* Email */}
            <div>
                <label htmlFor="text"
                className="block text-gray-700 font-medium mb-1">Email</label>

                <input type="email"
                name="email"
                className="w-full p-3 border rounded mb-3"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Your Email"
                required
                 />
            </div>

            {/* Password */}
            <div>
                <label htmlFor="text"
                className="block text-gray-700 font-medium mb-1">Password</label>

                <input type="password"
                name="password"
                className="w-full p-3 border rounded mb-3"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required />
            </div>

            {/* BUtton */}
            <button type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded hover:bg-green-600 cursor-pointer"
            >
            Register</button>
        </form>
    </div>
  )
}

export default RegisterPage;



