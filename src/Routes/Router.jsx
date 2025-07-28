import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import SignUp from "../Pages/SignUp";
import Meals from "../Pages/Meals";
import UpMeals from "../Pages/UpMeals";
import Dashboard from "../Pages/Dashboard";

export const router = createBrowserRouter([
    {
        path:'/',
        element:<MainLayout></MainLayout>,
        children:[
            {
                path:'/',
                element:<Home></Home>,
                loader:()=> fetch('http://localhost:3000/meals')
            },
            {
                path:'/login',
                element:<Login></Login>
            },
            {
               path:'/signup',
               element:<SignUp></SignUp>
            },
            {
                path:'/meals',
                element:<Meals></Meals>
            },
            {
                path:'/upMeals',
                element:<UpMeals></UpMeals>
            },
            {
                path:'/dashboard/:email',
                element:<Dashboard></Dashboard>,
                loader:()=> fetch('http://localhost:3000/meals')
            }
            
        ]
    }
])