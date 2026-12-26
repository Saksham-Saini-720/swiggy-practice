import React from "react"
import { createRoot } from "react-dom/client"
import App from "./components/App"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import About from "./components/About"
import Contact from "./components/Contact"
import Error from "./components/Error"
import Bodyy from "./components/Bodyy"
import ResMenu from "./components/ResMenu"

const route = createBrowserRouter([
    {
        path : "/",
        element : <App />,
        children : [
            {
                path : "/",
                element : <Bodyy />
            },
            {
                path : "/about",
                element : <About name = {"Saksham Saini"} location = {"AccioJob"}/>
            },
            {
                path : "/contact",
                element : <Contact/>
            },
            {
                path : "/restruent/:resId",
                element : <ResMenu/>
            }
        ],
        errorElement : <Error/>
    }
    // {
    //     path : "/about",
    //     element : <About/>
    // },
    // {
    //     path : "/contact",
    //     element : <Contact/>
    // }
])

createRoot(document.getElementById("root")).render(
    <RouterProvider router={route}/>
)