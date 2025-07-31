import React, { useContext, useEffect, useState } from "react";
import MealCard from "../Components/MealCard";
import { useLoaderData, useNavigate } from "react-router";
import AllCard from "../Components/AllCard";
import BreakFastCart from "../Components/BreakFastCart";
import LunchCard from "../Components/LunchCard";
import DinnerCard from "../Components/DinnerCard";
import { valueContext } from "../Layout/MainLayout";
import Swal from "sweetalert2";

const Home = () => {
  const { userN } = useContext(valueContext);
  console.log("hello");
  const navigate = useNavigate();
  const { meals, spMeals } = useLoaderData();

  // code for tab

  const [all, setAll] = useState(true);
  const [breakfast, setBreakfast] = useState(false);
  const [lunch, setLunch] = useState(false);
  const [dinner, setDinner] = useState(false);

  useEffect(() => {
    if (all) {
      setBreakfast(false);
      setLunch(false);
      setDinner(false);
    }
  }, [all]);

  useEffect(() => {
    if (breakfast) {
      setAll(false);
      setLunch(false);
      setDinner(false);
    }
  }, [breakfast]);

  useEffect(() => {
    if (lunch) {
      setBreakfast(false);
      setAll(false);
      setDinner(false);
    }
  }, [lunch]);

  useEffect(() => {
    if (dinner) {
      setBreakfast(false);
      setLunch(false);
      setAll(false);
    }
  }, [dinner]);

  console.log(meals);

  return (
    <div>
      {/* carousel part */}
      <div>
        <div className="carousel w-full h-[500px]">
          <div id="slide1" className="carousel-item relative w-full">
            <img
              src="https://i.ibb.co/0pMwDSnr/banner-2.jpg"
              className="w-full brightness-50"
            />
            <div className="absolute top-[25%]  left-[10%]">
              <div>
                <p className="lx:text-6xl lg:text-4xl md:text-2xl sm:text-4xl text-xl text-white font-bold ">
                  Welcome to your smart and reliable -- <br /> university hostel
                  companion !
                </p>
                <p className="text-white mt-2 lg:text-[16px] text-[14px] ">
                  Manage meals, share your reviews, and stay informed — <br />
                  all in one place. Designed to make hostel life simpler,
                  smarter, and more enjoyable.
                </p>
                <div className="flex mt-4">
                  <button onClick={()=>navigate('/meals')} className="text-white border-2 border-whit w-[140px] h-[45px] rounded-tl-2xl rounded-bl-2xl text-xl cursor-pointer hover:bg-white hover:text-black">
                    <i className="fa-brands fa-wpexplorer"></i>
                    <span className="ml-1">Explore</span>
                  </button>
                  <button onClick={()=>navigate('/meals')} className="text-white border-2 border-white w-[140px] h-[45px] rounded-tr-2xl rounded-br-2xl text-xl cursor-pointer hover:bg-white hover:text-black">
                    <i className="fa-brands fa-readme"></i>
                    <span className="ml-1">Read</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
              <a href="#slide4" className="btn btn-circle">
                ❮
              </a>
              <a href="#slide2" className="btn btn-circle">
                ❯
              </a>
            </div>
          </div>
          <div id="slide2" className="carousel-item relative w-full">
            <img
              src="https://i.ibb.co/svVc6c7G/banner-1.jpg"
              className="w-full brightness-50"
            />
            <div className="absolute top-[25%]  left-[10%]">
              <div>
                <p className="lx:text-6xl lg:text-4xl md:text-2xl sm:text-4xl text-xl text-white font-bold ">
                  Simplifying daily meals with a <br /> system built for every
                  hostel student.
                </p>
                <p className="text-white mt-2 lg:text-[16px] text-[14px] ">
                  View your meal schedule, check what’s being served, <br /> and
                  give feedback — <br /> all from your dashboard. Convenience
                  right at your fingertips.
                </p>
                <div className="flex mt-4">
                  <button onClick={()=>navigate('/meals')} className="text-white border-2 border-whit w-[140px] h-[45px] rounded-tl-2xl rounded-bl-2xl text-xl cursor-pointer hover:bg-white hover:text-black">
                    <i className="fa-brands fa-wpexplorer"></i>
                    <span className="ml-1">Explore</span>
                  </button>
                  <button onClick={()=>navigate('/meals')} className="text-white border-2 border-white w-[140px] h-[45px] rounded-tr-2xl rounded-br-2xl text-xl cursor-pointer hover:bg-white hover:text-black">
                    <i className="fa-brands fa-readme"></i>
                    <span className="ml-1">Read</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
              <a href="#slide1" className="btn btn-circle">
                ❮
              </a>
              <a href="#slide3" className="btn btn-circle">
                ❯
              </a>
            </div>
          </div>
          <div id="slide3" className="carousel-item relative w-full">
            <img
              src="https://i.ibb.co/xWNqV5t/banner-3.jpg"
              className="w-full brightness-50"
            />

            <div className="absolute top-[25%]  left-[10%]">
              <div>
                <p className="lx:text-6xl lg:text-4xl md:text-2xl sm:text-4xl text-xl text-white font-bold ">
                  Powerful tools to help admins manage meals, <br /> student
                  data, and feedback.
                </p>
                <p className="text-white mt-2 lg:text-[16px] text-[14px] ">
                  Empower administrators with real-time tools to <br /> manage
                  meals, track student reviews, <br /> and keep the hostel
                  running smoothly.
                </p>
                <div className="flex mt-4">
                  <button onClick={()=>navigate('/meals')} className="text-white border-1 border-whit w-[140px] h-[45px] rounded-tl-2xl rounded-bl-2xl text-xl cursor-pointer hover:bg-white hover:text-black">
                    <i className="fa-brands fa-wpexplorer"></i>
                    <span className="ml-1">Explore</span>
                  </button>
                  <button onClick={()=>navigate('/meals')} className="text-white border-1 border-white w-[140px] h-[45px] rounded-tr-2xl rounded-br-2xl text-xl cursor-pointer hover:bg-white hover:text-black">
                    <i className="fa-brands fa-readme"></i>
                    <span className="ml-1">Read</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
              <a href="#slide2" className="btn btn-circle">
                ❮
              </a>
              <a href="#slide4" className="btn btn-circle">
                ❯
              </a>
            </div>
          </div>
          <div id="slide4" className="carousel-item relative w-full">
            <img
              src="https://i.ibb.co/zW064Rr3/banner-4.jpg"
              className="w-full brightness-50"
            />
            <div className="absolute top-[25%]  left-[10%]">
              <div>
                <p className="lx:text-6xl lg:text-4xl md:text-2xl sm:text-4xl text-xl text-white font-bold ">
                  Share your honest feedback to help <br /> improve the hostel
                  dining experience.
                </p>
                <p className="text-white mt-2 lg:text-[16px] text-[14px] ">
                  Rate your meals, write honest reviews, <br /> and help shape a
                  better <br />
                  dining experience for everyone in the hostel.
                </p>
                <div className="flex mt-4">
                  <button onClick={()=>navigate('/meals')} className="text-white border-1 border-whit w-[140px] h-[45px] rounded-tl-2xl rounded-bl-2xl text-xl cursor-pointer hover:bg-white hover:text-black">
                    <i className="fa-brands fa-wpexplorer"></i>
                    <span className="ml-1">Explore</span>
                  </button>
                  <button onClick={()=>navigate('/meals')} className="text-white border-1 border-white w-[140px] h-[45px] rounded-tr-2xl rounded-br-2xl text-xl cursor-pointer hover:bg-white hover:text-black">
                    <i className="fa-brands fa-readme"></i>
                    <span className="ml-1">Read</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
              <a href="#slide3" className="btn btn-circle">
                ❮
              </a>
              <a href="#slide1" className="btn btn-circle">
                ❯
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* tab system part */}

      <div className="mt-10 ">
        <div className="bg-[#fdddbd] h-[60px] w-full flex pt-3">
          <div
            onClick={() => setAll(true)}
            className={`w-[25%] rounded-tl-4xl rounded-tr-4xl  cursor-pointer ${
              all ? "bg-white " : ""
            }`}
          >
            <p className="sm:text-xl text-[13px] text-center mt-3 font-bold text-[#000000a8]">
              All Meals
            </p>
          </div>
          <p className="self-center text-4xl text-[#feb968]">|</p>
          <div
            onClick={() => setBreakfast(true)}
            className={`w-[25%] rounded-tl-4xl rounded-tr-4xl  cursor-pointer ${
              breakfast ? "bg-white " : ""
            }`}
          >
            <p className="sm:text-xl text-[13px] text-center mt-3 font-bold text-[#000000a8]">
              Breakfast
            </p>
          </div>
          <p className="self-center text-4xl text-[#feb968]">|</p>
          <div
            onClick={() => setLunch(true)}
            className={`w-[25%] rounded-tl-4xl rounded-tr-4xl  cursor-pointer ${
              lunch ? "bg-white " : ""
            }`}
          >
            <p className="sm:text-xl text-[13px] text-center mt-3 font-bold text-[#000000a8]">
              Lunch
            </p>
          </div>
          <p className="self-center text-4xl text-[#feb968]">|</p>
          <div
            onClick={() => setDinner(true)}
            className={`w-[25%] rounded-tl-4xl rounded-tr-4xl  cursor-pointer ${
              dinner ? "bg-white " : ""
            }`}
          >
            <p className="sm:text-xl text-[13px] text-center mt-3 font-bold text-[#000000a8]">
              Dinner
            </p>
          </div>
        </div>
      </div>

      {/* main tab box */}

      <div>
        <div className={`bg-white pt-14 pb-16 ${all ? "" : "hidden"}`}>
          {all ? <AllCard meals={meals}></AllCard> : null}
        </div>

        <div className={`bg-white pt-14 pb-16 ${breakfast ? "" : "hidden"}`}>
          {breakfast ? <BreakFastCart meals={meals}></BreakFastCart> : null}
        </div>

        <div className={`bg-white pt-14 pb-16 ${lunch ? "" : "hidden"}`}>
          {lunch ? <LunchCard meals={meals}></LunchCard> : null}
        </div>

        <div className={`bg-white pt-14 pb-16 ${dinner ? "" : "hidden"}`}>
          {dinner ? <DinnerCard meals={meals}></DinnerCard> : null}
        </div>
      </div>

      {/* extra section */}

      <div className=" pt-12 pb-12 px-3.5 sm:px-8 md:px-11 lg:px-14">
        <p className="text-3xl font-bold">Our Special Meals</p>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5 pt-10">
          {spMeals.map((meal) => (
            <MealCard meal={meal}></MealCard>
          ))}
        </div>
      </div>

      {/* membership section */}

      <div className="pt-14 pb-14 px-3.5 sm:px-8 md:px-11 lg:px-14">
        <p className="text-3xl font-bold px-6">Our Memberships</p>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 p-6">
          {/* Silver Package */}
          <div
            onClick={() => {
              if (userN ) {
                navigate("/cashOut/silver");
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
            className="cursor-pointer bg-gray-100 border border-gray-300 rounded-xl p-6 shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Silver Package
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Basic features for casual users.
            </p>
            <span className="text-lg font-bold text-gray-800">
              $9.99 / month
            </span>
          </div>

          {/* Gold Package */}
          <div
            onClick={() => {
              if (userN) {
                navigate("/cashOut/gold");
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
            className="cursor-pointer bg-yellow-100 border border-yellow-300 rounded-xl p-6 shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-yellow-700 mb-2">
              Gold Package
            </h3>
            <p className="text-sm text-yellow-600 mb-4">
              Enhanced features for active users.
            </p>
            <span className="text-lg font-bold text-yellow-800">
              $19.99 / month
            </span>
          </div>

          {/* Platinum Package */}
          <div
            onClick={() => {
              if (userN) {
                navigate("/cashOut/platinum");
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
            className="cursor-pointer bg-blue-100 border border-blue-300 rounded-xl p-6 shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              Platinum Package
            </h3>
            <p className="text-sm text-blue-600 mb-4">
              All features unlocked for power users.
            </p>
            <span className="text-lg font-bold text-blue-800">
              $29.99 / month
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
