import React from "react";
import MealCard from "./MealCard";

const AllCard = ({ meals }) => {
    console.log(meals);
  return (
    <div className=" grid md:grid-cols-3 sm:grid-cols-2 gap-5 px-4 sm:px-7 md:px-10 lg:px-16 ">
        
      {meals.map((meal) => (
        <div >
          <MealCard meal={meal}></MealCard>
        </div>
      ))}
    </div>
  );
};

export default AllCard;
