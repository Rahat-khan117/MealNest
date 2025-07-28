import React from 'react';

const MealsTable = ({meals}) => {
    console.log(meals);
    return (
        <table className="mt-5 min-w-full bg-white border-2 border-green-500 rounded-2xl">
          <thead>
            <tr className="bg-gray-100 border-b text-left text-gray-600 uppercase text-sm">
              <th className="py-4 px-2 sm:px-4 border-b">Meal Title</th>
              <th className="py-4 px-2 sm:px-4 border-b hidden sm:table-cell">Distributor</th>
              <th className="py-4 px-2 sm:px-4 border-b hidden sm:table-cell">
                Like
              </th>
              <th className="py-4 px-2 sm:px-4 border-b hidden sm:table-cell">Review</th>
              <th className="py-4 px-2 sm:px-4 border-b">Rating</th>
              <th className="py-4 px-2 sm:px-4 border-b">Action</th>
            </tr>
          </thead>
          <tbody>
            {meals.map((user) => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="py-4 px-2 sm:px-4 border-b border-gray-400">
                  {user.meal_title}
                </td>
                <td className="py-4 px-2 sm:px-4 border-b border-gray-400 hidden sm:table-cell">
                  {user.user_name}
                </td>
                <td className="py-4 px-2 sm:px-4 border-b border-gray-400 hidden sm:table-cell">
                  {user.likes}
                </td>
                <td className="py-4 px-2 sm:px-4 border-b border-gray-400 hidden sm:table-cell">
                  {user.reviews}
                </td>
                <td className="py-4 px-2 sm:px-4 border-b border-gray-400">
                  {user.ratings}
                </td>
                <td className=" space-x-2 space-y-2 py-4 px-2 sm:px-2 border-b border-gray-400 table-cell ">
                  <button className='btn bg-green-500 text-white w-[60px]'>Update</button>
                  <button className='btn bg-blue-500 text-white w-[60px]'>View</button>
                  <button className='btn bg-red-500 text-white w-[60px]'>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
    );
};

export default MealsTable;