import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Wishlist from "./pages/Wishlist";
import Register from "./pages/Register";
import Create from "./pages/Create";

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "wishlist",
                element: <Wishlist />
            },
            {
                path: "register",
                element: <Register />
            },
            {
                path: "create",
                element: <Create/>
            }
        ]
    }
])

export default myRouter