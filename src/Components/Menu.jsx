import React, { useContext } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { valueContext } from '../Layout/MainLayout';
import Swal from 'sweetalert2';


const Menu = () => {
    const {handleLogout,userN} = useContext(valueContext);
    const {pathname} = useLocation()
  const navigate = useNavigate()
    return (
        <div className="h-[435px] w-[210px] bg-green-400 z-50 flex flex-col gap-9 pl-5 pt-5">
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "cursor-pointer text-2xl text-white font-bold"
            : "cursor-pointer text-2xl  font-bold"
        }
      >
        
        <div className="flex gap-2 items-center">
          <p className="whitespace-nowrap">
            {userN ? userN.displayName : "No User"}
          </p>
          <img
            className="h-[50px] w-[50px] rounded-full"
            src={
              userN ? userN.photoURL : "https://i.ibb.co/8DXdyrBh/download.png"
            }
          />
        </div>
      </NavLink>
      
      <div 
        onClick={()=>navigate('/')}
        className={(pathname=="/")? "cursor-pointer text-2xl text-white font-bold" : "cursor-pointer text-2xl  font-bold" }
      >
        Home
      </div>
      <div 
        onClick={()=> navigate('/meals')}
        className={(pathname=="/meals")? "cursor-pointer text-2xl text-white font-bold" : "cursor-pointer text-2xl  font-bold" }
      >
        Meals
      </div>
      <div 
        onClick={()=> navigate(`/dashboard/${userN ? userN.email : null}`)}
        className={(pathname==`/dashboard/${userN ? userN.email : null}`)? "cursor-pointer text-2xl text-white font-bold" : "cursor-pointer text-2xl  font-bold" }
      >
        Dashboard
      </div>
      <div 
        onClick={() => {
                      if (userN) {
                        navigate("/upMeals");
                      } else {
                        Swal.fire({
                          title: "warning!",
                          text: " For access this page you have to login first",
                          icon: "warning",
                          confirmButtonText: "OK",
                        });
                        navigate("/login");
                      }
                    }}
        className={(pathname=="/upMeals")? "cursor-pointer text-2xl text-white font-bold" : "cursor-pointer text-2xl  font-bold" }
      >
        Upcoming Meals
      </div>
      <div>
        {userN ? (
          <button
            onClick={() => {
              handleLogout();
              Swal.fire({
                title: "warning!",
                text: "You have completed Log out successfully.",
                icon: "warning",
                confirmButtonText: "OK",
              });
            }}
            className="btn bg-[#1d1b1b] text-white"
          >
            Log out
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className={
              pathname == "/login"
                ? "btn  bg-red-600 text-white"
                : "btn bg-[#1d1b1b] text-white"
            }
          >
            Log in
          </button>
        )}
      </div>
    </div>
    );
};

export default Menu;