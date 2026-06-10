import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Convertpdf from "../pages/Convertpdf";
import Mergepdf from "../pages/Mergepdf";
import Splitpdf from "../pages/Splitpdf";
import Protectpdf from "../pages/Protectpdf";
import Unlockpdf from "../pages/Unlockpdf";
import Compresspdf from "../pages/Compresspdf";

export const router = createBrowserRouter([
    {
        path:"/",
        element:<App/>
    },
    {
        path:"/login",
        element : <Login/>
    },
    {
        path:"/signup",
        element : <Signup/>
    },
    {
        path:"/convert",
        element :<Convertpdf/>
    },
    {
        path:"/merge",
        element : <Mergepdf/>
    },
    {
        path:"/split",
        element : <Splitpdf/>
    },
    {
        path:"/protect",
        element : <Protectpdf/>
    },
    {
        path:"/unlock",
        element:<Unlockpdf/>
    },
    {
        path:"/compress",
        element : <Compresspdf/>
    },
])