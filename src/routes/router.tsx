import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Projects from "../pages/Projects";
import Services from "../pages/Services";
import Knowledge from "../pages/Knowledge";
import Contact from "../pages/Contact";
import Research from "../pages/Research";
import AdminLogin from "../pages/AdminLogin";
import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "about",
                element: <About />,
            },
            {
                path: "projects",
                element: <Projects />,
            },
            {
                path: "services",
                element: <Services />,
            },
            {
                path: "knowledge",
                element: <Knowledge />,
            },
            {
                path: "research",
                element: <Research />,
            },
            {
                path: "contact",
                element: <Contact />,
            },
        ],
    },

    {
        path: "/admin/login",
        element: <AdminLogin />,
    },

    {
        path: "*",
        element: <NotFound />,
    },
]);