import React from "react";
import { useLoaderData } from "react-router";

const UpMeals = () => {
  const meals = useLoaderData();
  
  

  return (
    <div className="px-4 py-10 sm:px-7 md:px-10 lg:px-14 mt-8 mb-10">
      <p className="text-3xl font-bold mb-6">All Upcoming Meals</p>
      <div className=" grid md:grid-cols-3 sm:grid-cols-2 gap-5  mt-4">
        {meals.map((meal) => (
          <div>
            <div className="bg-[#d5ead2] h-[480px] rounded-xl px-4 py-4 shadow-2xl">
              <img
                className="h-[200px] w-full rounded-2xl"
                src={meal.photo_url}
              />

              <p className="text-2xl mt-4">{meal.meal_title}</p>
              <p className="mt-3">{meal.description}</p>
              <p className="text-xl font-bold mt-3">
                Price: <span className="text-blue-600 ">{meal.price}</span>
              </p>
              <div className="flex justify-between  items-center">
                <p className="text-xl font-bold">{meal.meal_category}</p>
              </div>
              <div className="flex gap-1 float-right">
                <i
                //   onClick={handleLike}
                  className="fa-solid text-blue-500 fa-thumbs-up text-4xl cursor-pointer btn"
                ></i>
                <p className="text-4xl text-blue-500 font-bold">0</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpMeals;
