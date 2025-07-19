import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { valueContext } from "../Layout/MainLayout";

const NavBar = () => {
    const {userN , handleLogout} = useContext(valueContext);
  const navigate = useNavigate();
  return (
    <div className="h-[70px] bg-[#c0d8d4] px-15 flex items-center">
      <div className="flex items-center justify-between cursor-pointer w-full">
        <div onClick={() => navigate("/")} className="flex items-center gap-3">
          <img
            src="https://i.ibb.co/d4qQJ4qK/logo.jpg"
            className="h-[50px] w-[50px] rounded-2xl"
          />
          <p className="text-4xl font-bold">
            Meal<span className="text-green-600">Nest</span>
          </p>
        </div>


        <div className="flex gap-8">
          <NavLink to="/" className={({isActive})=>(isActive ? "cursor-pointer pb-2 text-green-500 border-b-2 border-green-500" : "cursor-pointer")}>
            <p className="text-xl font-semibold">Home</p>
          </NavLink>
          <NavLink to="/meals" className={({isActive})=>(isActive ? "cursor-pointer pb-2 text-green-500 border-b-2 border-green-500" : "cursor-pointer")}>
            <p className="text-xl font-semibold">Meals</p>
          </NavLink>
          <NavLink to="/upMeals" className={({isActive})=>(isActive ? "cursor-pointer pb-2 text-green-500 border-b-2 border-green-500" : "cursor-pointer")}>
            <p className="text-xl font-semibold">Upcoming Meals</p>
          </NavLink>
        </div>
        <div className="flex items-center gap-4">
            <i className="fa-solid fa-bell text-2xl"></i>
            <div>
                {
                    userN ? 
                    <div className="flex gap-4 items-center">
                        <img className="h-[50px] w-[50px] rounded-full" src={userN.photoURL}/>
                        <button onClick={handleLogout} className="btn bg-black rounded-xl text-white">Logout</button>
                    </div>
                    :<button onClick={()=> navigate('/login')} className="btn bg-black rounded-xl text-white">Join Us</button>
                }
            </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
