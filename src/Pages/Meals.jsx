import React, { useState } from "react";
import { useLoaderData } from "react-router";
import MealCard from "../Components/MealCard";

const Meals = () => {
  const meals = useLoaderData();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState("");

  const filteredMeals = meals
    .filter((meal) =>
      meal.meal_title.toLowerCase().includes(query.toLowerCase())
    )
    .filter((meal) => {
      if (!category) return true;
      return meal.meal_category === category;
    })
    .filter((meal) => {
      if (!priceRange) return true;
      const numericPrice = parseInt(meal.price.replace("Tk", "").trim());
      if (priceRange === "0-100") return numericPrice <= 100;
      if (priceRange === "100-150")
        return numericPrice > 100 && numericPrice <= 150;
      if (priceRange === "150+") return numericPrice > 150;
      return true;
    });

  return (
    <div className="px-4 py-10 sm:px-7 md:px-10 lg:px-16">
      <div>
        <p className="text-3xl mb-6 font-bold text-center">Our All Meals</p>
        <div className="mb-6 flex flex-wrap gap-3 items-center justify-end">
          <input
            type="text"
            placeholder="Search by Meal name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-4 py-2 border rounded w-full max-w-xs"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 border rounded"
          >
            <option value="">All Categories</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
          </select>

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="px-4 py-2 border rounded"
          >
            <option value="">All Prices</option>
            <option value="0-100">৳0 - ৳100</option>
            <option value="100-150">৳100 - ৳150</option>
            <option value="150+">৳150+</option>
          </select>
        </div>
      </div>
      <div className=" grid md:grid-cols-3 sm:grid-cols-2 gap-5  mt-4">
        {filteredMeals.map((meal) => (
          <div>
            <MealCard meal={meal}></MealCard>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Meals;
