import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const UpcomingMealsTable = () => {
    const navigate = useNavigate();

    const [meals,setMeals] = useState([]);
    console.log(meals);


  useEffect(() => {
      fetch("https://server-side-12-zq63.onrender.com/upMeals")
        .then((res) => res.json())
        .then((data) => {
          setMeals(data);
        });
    }, []);


    const handlePublish = (id) => {

      const newMeal = meals.find(meal =>meal._id === id);
      console.log(newMeal);

        fetch('https://server-side-12-zq63.onrender.com/meals',{
                    method:'POST',
                    headers:{
                        'content-type':'application/json'
                    },
                    body:JSON.stringify(newMeal)
                })
                .then(res => res.json())
                .then(data => {
                    if(data.insertedId) {
                    Swal.fire({
                        title: 'Success!',
                        text: 'You have Created a new group successfully.',
                        icon: 'success',
                        confirmButtonText: 'OK'
                        });
                    }
                    
                });


          fetch(`https://server-side-12-zq63.onrender.com/upMeals/${id}`, {
                    method: "DELETE",
                  })
                    .then((res) => res.json())
                    .then((data) => {
                      if (data.deletedCount) {
                        Swal.fire({
                          title: "Deleted!",
                          text: "Your group has been deleted.",
                          icon: "success",
                        });
                        setMeals(meals.filter((review) => review._id !== id));
                      }
                    });      
                
    }


    return (
        <div className="p-6 mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Upcoming Meals</h2>
      <button onClick={()=> navigate("/addUp")} className='btn bg-green-500 hover:bg-green-700 text-white'>
        Add Upcoming Meal
      </button>
      <div className="overflow-x-auto mt-8">
        <table className="min-w-full bg-white rounded shadow border-2">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3 hidden sm:table-cell">Category</th>
              <th className="px-6 py-3 hidden sm:table-cell">Price</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {meals.length > 0 ? (
              meals.map(meal => (
                <tr key={meal._id} className="border-t">
                  <td className="px-6 py-4">{meal.meal_title}</td>
                  <td className="px-6 py-4 hidden sm:table-cell">{meal.meal_category}</td>
                  <td className="px-6 py-4 hidden sm:table-cell">{meal.price}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handlePublish(meal._id)}
                      className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                    >
                      Publish
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-6">
                  No upcoming meals found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
    );
};

export default UpcomingMealsTable;