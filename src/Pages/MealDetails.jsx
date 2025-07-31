import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Swal from "sweetalert2";
import ReviewBox from "../Components/ReviewBox";

const MealDetails = () => {
  const meals = useLoaderData();
  console.log(meals);
  const { id } = useParams();
  const machDetails = meals.find((meal) => meal._id === id);
  console.log(machDetails);

  // handle like

  const [likes, setLikes] = useState(machDetails.likes);

  const handleLike = () => {
    // Optimistically update UI
    const newLikes = likes + 1;
    setLikes(newLikes);

    // Send update to backend
    fetch(`https://server-side-12-zq63.onrender.com/meals/${id}`, {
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

    fetch(`https://server-side-12-zq63.onrender.com/meals/${id}`, {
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

  //   for review Upload
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch(`https://server-side-12-zq63.onrender.com/reviews`)
      .then((res) => res.json())
      .then((data) => {
        const findReview = data.filter((review) => review.food_id === id);
        setReviews(findReview);
      })
      .catch((err) => console.error("Failed to load reviews:", err));
  }, [id]);
  console.log(reviews);

  const onSubmitReview = (reviewData) => {
    fetch("https://server-side-12-zq63.onrender.com/reviews", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(reviewData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Success!",
            text: "You have posted new Review successfully.",
            icon: "success",
            confirmButtonText: "OK",
          });
        }
        setReviews((prev) => [...prev, reviewData]);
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

      {/* for review */}
      {/* Review Submission Box */}
      <div className="mt-10">
        <ReviewBox
          id={id}
          onSubmitReview={onSubmitReview}
          machDetails={machDetails}
        />
      </div>

      {/* Display Posted Reviews */}
      {reviews.length > 0 ? (
        <div className="mt-10 bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-2xl font-bold mb-4">All Reviews ({reviews.length})</h3>
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <div>
                <div className="flex gap-2">
                    <img className="h-[40px] w-[40px] rounded-full mb-4" src={review.user_photo}/>
                    <p className="text-xl font-bold">{review.user_name}</p>
                </div>
                <div key={index} className="border p-4 rounded-md">
                  <p className="font-semibold text-yellow-600 mb-1">
                    Rating: {review.rating} ★
                  </p>
                  <p className="text-gray-800">{review.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="mt-5 text-center text-gray-500">No reviews yet.</p>
      )}
    </div>
  );
};

export default MealDetails;
