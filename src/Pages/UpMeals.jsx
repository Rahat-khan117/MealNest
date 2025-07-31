import React, { useContext, useEffect, useState } from "react";
import {  useLoaderData } from "react-router";
import { valueContext } from "../Layout/MainLayout";
import Swal from "sweetalert2";


const UpMeals = () => {
    const {userN} = useContext(valueContext);

    useEffect(()=>{
    fetch("https://server-side-12-zq63.onrender.com/users")
    .then(res => res.json())
    .then(data =>setUsers(data) )
  },[])

    
  const mealsData = useLoaderData();

 const [users,setUsers] =  useState();
 

 const machUser = users?.find(user => user.email == userN?.email);
 console.log(machUser?.badge);



 
  

  // Local state to manage likes (initially copy of meals)
  const [meals, setMeals] = useState(mealsData);

  const handleLike = (id) => {


    if(machUser?.badge == "Bronze"){
        Swal.fire({
                    title: "warning!",
                    text: " You have to take our membership first",
                    icon: "warning",
                    confirmButtonText: "OK",
                  });
        return;          
    }
    // Find meal by ID
    const updatedMeals = meals.map((meal) => {
      if (meal._id === id) {
        const updatedLikes = (meal.likes || 0) + 1;

        // Send PUT request to update likes on the server
        fetch(`https://server-side-12-zq63.onrender.com/upMeals/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ likes: updatedLikes }),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("Updated on server:", data);
          });

        // Return updated meal for local state
        return { ...meal, likes: updatedLikes };
      }
      return meal;
    });

    setMeals(updatedMeals);
  };

  return (
    <div className="px-4 py-10 sm:px-7 md:px-10 lg:px-14 mt-8 mb-10">
      <p className="text-3xl font-bold mb-6">All Upcoming Meals</p>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5 mt-4">
        {meals.map((meal) => (
          <div key={meal._id}>
            <div className="bg-[#d5ead2] h-[480px] rounded-xl px-4 py-4 shadow-2xl">
              <img
                className="h-[200px] w-full rounded-2xl"
                src={meal.photo_url}
                alt={meal.meal_title}
              />
              <p className="text-2xl mt-4">{meal.meal_title}</p>
              <p className="mt-3">{meal.description}</p>
              <p className="text-xl font-bold mt-3">
                Price: <span className="text-blue-600">{meal.price}</span>
              </p>
              <div className="flex justify-between items-center">
                <p className="text-xl font-bold">{meal.meal_category}</p>
              </div>
              <div className="flex gap-1 float-right mt-2">
                <i
                  onClick={() => handleLike(meal._id)}
                  className={`fa-solid  fa-thumbs-up text-4xl cursor-pointer btn ${
                    machUser?.badge == "Bronze" ? ' text-gray-600' : 'text-blue-500'
                  }`}
                ></i>
                <p className="text-4xl text-blue-500 font-bold">
                  {meal.likes || 0}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpMeals;
