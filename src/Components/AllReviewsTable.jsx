import React from 'react';
import { Link } from 'react-router';

const AllReviewsTable = ({reviews,meals}) => {
    
    return (
        <div className="p-6 mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Meal Reviews Table</h2>
      <div className="overflow-x-auto mt-10">
        <table className="min-w-full bg-white rounded border-2 shadow">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-6 py-3">Meal Title</th>
              <th className="px-6 py-3 sm:table-cell hidden">Likes</th>
              <th className="px-6 py-3 sm:table-cell hidden">Review Count</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.length > 0 ? (
              reviews.map((meal) => (
                <tr key={meal._id} className="border-t">
                  <td className="px-6 py-4">{meal.food_title}</td>
                  <td className="px-6 py-4 sm:table-cell hidden">{meal.likes || 0}</td>
                  <td className="px-6 py-4 sm:table-cell hidden">{meal.reviews || 0}</td>
                  <td className="px-6 py-4  space-x-2 space-y-2 sm:table-cell">
                    <Link
                      to={`/mealDetails/${meal.food_id}`}
                      className="bg-blue-500 btn w-[70px]  text-white px-3 rounded hover:bg-blue-600"
                    >
                      View
                    </Link>
                    <button
                    //   onClick={() => handleDelete(meal._id)}
                      className="bg-red-500 btn  w-[70px]  text-white px-3  rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-6">
                  No reviews available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
    );
};

export default AllReviewsTable;