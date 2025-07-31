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
import Erorr from "../Pages/Erorr";
import CashOut from "../Pages/CashOut";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement:<Erorr></Erorr>,
    children: [
      {
        path: "/",
        element: <Home></Home>,

        loader: async () => {
          const [mealsRes, speRes] = await Promise.all([
            fetch("https://server-side-12-zq63.onrender.com/meals"),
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
        loader: () => fetch("https://server-side-12-zq63.onrender.com/meals")
      },
      {
        path: "/upMeals",
        element: <UpMeals></UpMeals>,
        loader: () => fetch('https://server-side-12-zq63.onrender.com/upMeals')
      },
      {
        path: "/dashboard/:email",
        element: <Dashboard></Dashboard>,
        
        loader: async () => {
          const [mealsRes, revRes] = await Promise.all([
            fetch("https://server-side-12-zq63.onrender.com/meals"),
            fetch("https://server-side-12-zq63.onrender.com/reviews"),
          ]);

          const meals = await mealsRes.json();
          const reviews = await revRes.json();

          return { meals, reviews };
        },
      },
      {
        path:"/mealDetails/:id",
        element:<MealDetails></MealDetails>,
        loader: () => fetch("https://server-side-12-zq63.onrender.com/meals")

      },
      {
        path:"/addUp",
        element:<AddUp></AddUp>
      },
      {
        path:"/cashOut/:badge",
        element:<CashOut></CashOut>,
        loader: async () => {
          const [usersRes, badgeRes] = await Promise.all([
            fetch("https://server-side-12-zq63.onrender.com/users"),
            fetch("../card.json"),
          ]);

          const users = await usersRes.json();
          const cards = await badgeRes.json();

          return { users, cards };
        }
      }
    ],
  },
]);
