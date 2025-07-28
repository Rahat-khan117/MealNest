import React from 'react';
import MealCard from './MealCard';

const BreakFastCart = ({meals}) => {
    const machMeals = meals.filter((meal) => meal.meal_category === "Breakfast");
    console.log(machMeals);
    return (
        <div className=" grid md:grid-cols-3 sm:grid-cols-2 gap-5 px-4 sm:px-7 md:px-10 lg:px-16 ">
        
      {machMeals.map((meal) => (
        <div >
          <MealCard meal={meal}></MealCard>
        </div>
      ))}
    </div>
    );
};

export default BreakFastCart;