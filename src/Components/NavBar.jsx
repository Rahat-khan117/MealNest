import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { valueContext } from "../Layout/MainLayout";

const NavBar = ({handleMenu,handleDash}) => {
    const {userN , handleLogout} = useContext(valueContext);
  const navigate = useNavigate();
  return (
    <div className="h-[70px] bg-[#c0d8d4] lg:px-15 sm:px-8 md:px-12 px-4 flex items-center">
      <div className="flex items-center justify-between cursor-pointer w-full">
        <div onClick={() => navigate("/")} className="flex items-center gap-3">
          <img
            src="https://i.ibb.co/d4qQJ4qK/logo.jpg"
            className="sm:h-[50px] h-[40px] sm:w-[50px] w-[40px] rounded-2xl"
          />
          <p className="sm:text-4xl text-3xl font-bold">
            Meal<span className="text-green-600">Nest</span>
          </p>
        </div>


        <div className="lg:flex gap-8 hidden">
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
            <div className="hidden lg:block">
              <i className="fa-solid fa-bell text-2xl "></i>
            </div>
            <div >
                {
                    userN ? 
                    <div className="flex gap-4 items-center">
                        <img onClick={()=>handleDash()} className="h-[50px] w-[50px] rounded-full " src={userN.photoURL}/>
                        <button onClick={handleLogout} className="btn bg-black rounded-xl text-white lg:block hidden">Logout</button>
                    </div>
                    :<button onClick={()=> navigate('/login')} className="btn bg-black rounded-xl text-white lg:block hidden">Join Us</button>
                }
            </div>
            <div className="lg:hidden block">
              <i onClick={()=> handleMenu()} className="fa-solid fa-bars text-3xl"></i>
            </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
