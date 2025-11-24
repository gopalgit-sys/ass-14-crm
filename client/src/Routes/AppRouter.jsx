import {createBrowserRouter} from "react-router-dom";
import LoginPage from "./../pages/LoginPage"
import RegisterPage from "./../pages/RegisterPage";
import CustomerForm from "../components/customerForm";
import CustomerList from "../components/customerList";

//App route config
const AppRoutes = createBrowserRouter([
    {
        path: "/",
        element: <RegisterPage/>
    },
    {
        path: "/RegisterPage",
        element:<RegisterPage/>
    },
    {
        path: "/loginPage",
        element: <LoginPage/>
    },
    {
        path: "/customerForm",
        element: <CustomerForm/>
    },
    {
        path: "/customerlist",
        element: <CustomerList/>
    },
    {
        path: "*",
        element: <h1>NOT FOUUND - 404</h1>
    }
]);


export default AppRoutes;

