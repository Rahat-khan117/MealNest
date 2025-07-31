import React, { useState } from "react";

const RequestedMeals = ({ meals }) => {
  const [allMeals, setAllMeals] = useState(meals);
  const requestedMeals = allMeals.filter((meal) => meal.rquest === "01");

  const handleServe = (id) => {
    fetch(`https://server-side-12-zq63.onrender.com/meals/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        rquest: "0",
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setAllMeals((prevMeals) =>
          prevMeals.map((meal) =>
            meal._id === id ? { ...meal, rquest: "0" } : meal
          )
        ); 
        console.log(data);
      })
      .catch((err) => {
        console.error("Failed to update request:", err);
      });
  };

  return (
    <div className="p-6 mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Requested Meals</h2>
      <div className="overflow-x-auto mt-8">
        <table className="min-w-full bg-white rounded shadow border-2">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3 hidden sm:table-cell">User Name</th>
              <th className="px-6 py-3 hidden sm:table-cell">Email</th>
              <th className="px-6 py-3 hidden sm:table-cell">Status</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {requestedMeals.length > 0 ? (
              requestedMeals.map((meal) => (
                <tr key={meal._id} className="border-t">
                  <td className="px-6 py-4">{meal.meal_title}</td>
                  <td className="px-6 py-4 hidden sm:table-cell">{meal.user_name}</td>
                  <td className="px-6 py-4 hidden sm:table-cell">{meal.email_address}</td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    {meal.rquest !== "01" ? "Delivered" : "Pending"}
                  </td>
                  <td className="px-6 py-4">
                    {meal.rquest !== "01" ? (
                      <span className="text-green-600 font-semibold">
                        Served
                      </span>
                    ) : (
                      <button
                        onClick={() => handleServe(meal._id)}
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      >
                        Serve
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-6">
                  No requested meals found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RequestedMeals;
