import React, { useContext, useState } from 'react';
import { valueContext } from '../Layout/MainLayout';

const ReviewBox = ({onSubmitReview ,id,machDetails}) => {
    const {userN} = useContext(valueContext);

    const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reviewText || rating === 0) return;

    fetch(`https://server-side-12-zq63.onrender.com/meals/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        ratings:rating,
        reviews: machDetails.reviews + 1 ,
     }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Request updated on backend:", data);
      })
      .catch((err) => {
        console.error("Failed to update request:", err);
      });

    const reviewData = {
      text: reviewText,
      reviews:machDetails.reviews +1,
      rating: rating,
      food_id: id,
      user_name: userN.displayName,
      user_photo:userN.photoURL,
      food_title:machDetails.meal_title,
      likes:machDetails.likes,
    };
    console.log(reviewData);

    onSubmitReview(reviewData); // Pass data to parent or post to backend

    // Reset form
    setReviewText('');
    setRating(0);
  };
    return (
        <div className=" mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Leave a Review</h2>

      <form onSubmit={handleSubmit}>
        <textarea
          className="w-full h-28 p-3 border rounded-md focus:outline-none focus:ring focus:ring-green-400"
          placeholder="Write your review here..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        ></textarea>

        <div className="flex items-center mt-4 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              onClick={() => setRating(star)}
              xmlns="http://www.w3.org/2000/svg"
              fill={star <= rating ? '#facc15' : 'none'}
              viewBox="0 0 24 24"
              stroke="#facc15"
              className="w-7 h-7 cursor-pointer hover:scale-110 transition-transform"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.518 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.887a1 1 0 00-.364 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.887a1 1 0 00-1.176 0l-3.976 2.887c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.58 10.1c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.69l1.518-4.674z" />
            </svg>
          ))}
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-md transition-colors"
        >
          Submit Review
        </button>
      </form>
    </div>
    );
};

export default ReviewBox;