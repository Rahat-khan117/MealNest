import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import SignUp from "../Pages/SignUp";
import Meals from "../Pages/Meals";
import UpMeals from "../Pages/UpMeals";
import Dashboard from "../Pages/Dashboard";
import MealDetails from "../Pages/MealDetails";
import AddUp from "../Pages/AddUp";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: "/",
        element: <Home></Home>,

        loader: async () => {
          const [mealsRes, speRes] = await Promise.all([
            fetch("http://localhost:3000/meals"),
            fetch("../special.json"),
          ]);

          const meals = await mealsRes.json();
          const spMeals = await speRes.json();

          return { meals, spMeals };
        },
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/signup",
        element: <SignUp></SignUp>,
      },
      {
        path: "/meals",
        element: <Meals></Meals>,
        loader: () => fetch("http://localhost:3000/meals")
      },
      {
        path: "/upMeals",
        element: <UpMeals></UpMeals>,
        loader: () => fetch('http://localhost:3000/upMeals')
      },
      {
        path: "/dashboard/:email",
        element: <Dashboard></Dashboard>,
        
        loader: async () => {
          const [mealsRes, revRes] = await Promise.all([
            fetch("http://localhost:3000/meals"),
            fetch("http://localhost:3000/reviews"),
          ]);

          const meals = await mealsRes.json();
          const reviews = await revRes.json();

          return { meals, reviews };
        },
      },
      {
        path:"/mealDetails/:id",
        element:<MealDetails></MealDetails>,
        loader: () => fetch("http://localhost:3000/meals")

      },
      {
        path:"/addUp",
        element:<AddUp></AddUp>
      }
    ],
  },
]);
