import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Swal from "sweetalert2";

const MealDetails = () => {
  const meals = useLoaderData();
  console.log(meals);
  const { id } = useParams();
  const machDetails = meals.find((meal) => meal._id === id);
  console.log(machDetails);

  const handleSuccess = () => {
    setTimeout(() => {
      Swal.fire({
        title: "success!",
        text: "You have sent a meal request successfully",
        icon: "success",
        confirmButtonText: "OK",
      });
    }, 1000);
  };

  // handle like

  const [likes, setLikes] = useState(machDetails.likes);

  const handleLike = () => {
    // Optimistically update UI
    const newLikes = likes + 1;
    setLikes(newLikes);

    // Send update to backend
    fetch(`http://localhost:3000/meals/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ likes: newLikes }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Backend updated:", data);
      })
      .catch((error) => {
        console.error("Failed to update likes:", error);
        // Optional: rollback UI update on failure
        setLikes(likes); // revert back if needed
      });
  };

  // for request

  const [hasRequested, setHasRequested] = useState(machDetails.rquest > 0);
  const [requestCount, setRequestCount] = useState(machDetails.rquest || 0);

  const handleRequest = () => {
    if (hasRequested) return;

    setRequestCount(requestCount + 1);
    setHasRequested(true);

    fetch(`http://localhost:3000/meals/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ rquest: requestCount + 1 }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Request updated on backend:", data);
      })
      .catch((err) => {
        console.error("Failed to update request:", err);
        setRequestCount(requestCount);
        setHasRequested(false);
      });
  };

  return (
    <div className="mt-10 px-4 sm:px-10 lg:px-20 pb-10">
      <p className="text-4xl text-center font-bold">{machDetails.meal_title}</p>
      <p className="text-center text-[#0000009f] mt-3">
        {machDetails.description}
      </p>
      <div className="  mt-5">
        <div className="p-4 bg-white rounded-3xl">
          <img className="rounded-3xl w-full" src={machDetails.photo_url} />
        </div>
      </div>

      <div className="h-[370px]  bg-white rounded-2xl mt-10 flex gap-4 pr-2">
        <div className="h-[310px] w-[300px]">
          <img
            className="h-[310px] w-[300px] ml-5 mt-5 rounded-3xl"
            src={machDetails.photo_url}
          />
        </div>
        <div className="md:ml-7 ml-5 mt-5 ">
          <p className="md:text-3xl sm:text-xl text-[17px] font-bold">
            {machDetails.meal_title}
          </p>

          <p className="md:text-2xl sm:text-xl text-[16px] font-bold mt-1">
            Category : {machDetails.meal_category}
          </p>
          <p className="text-[#00000086] font-bold mt-4">
            Meal Price : {machDetails.price}
          </p>
          <div className="border-t-1 border-t-[#00000095] border-dashed sm:mt-5 mt-2 md:w-full w-[100px]">
            <hr />
          </div>
          <div className="flex gap-1 items-center mt-3">
            <p className="font-bold sm:text-xl text-[16px]">
              Distributor :{" "}
              <span className="ml-1 font-bold">{machDetails.user_name}</span>
            </p>
          </div>
          <div className="border-t-1 border-dashed border-t-[#00000095] sm:mt-5 mt-2 md:w-full w-[100px]">
            <hr />
          </div>

          <div className="flex gap-2 mt-3">
            <p className="font-bold text-[14px] md:text-xl">Ingredients :</p>
            <p className=" md:text-[18px] text-[14px] font-bold">
              {machDetails.ingredients}
            </p>
          </div>
          <div className="flex gap-6 mt-6">
            <div className="flex gap-1">
              <i
                onClick={handleLike}
                className="fa-solid text-blue-500 fa-thumbs-up text-4xl cursor-pointer btn"
              ></i>
              <p className="text-4xl text-blue-500 font-bold">{likes}</p>
            </div>
            <button
              onClick={handleRequest}
              className={`btn md:text-xl text-white md:w-[150px] md:h-[40px] ${
                hasRequested ? "bg-black cursor-not-allowed" : "bg-green-600"
              }`}
              disabled={hasRequested}
            >
              {hasRequested ? "Pending" : "Request"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealDetails;
