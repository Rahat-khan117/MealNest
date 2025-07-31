import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Swal from "sweetalert2";
import AddMeal from "../Components/AddMeal";
import MealsTable from "../Components/MealsTable";
import { useLoaderData } from "react-router";
import AllReviewsTable from "../Components/AllReviewsTable";
import RequestedMeals from "../Components/RequestedMeals";
import UpcomingMealsTable from "../Components/UpcomingMealsTable";

const Dashboard = () => {
    const {meals,reviews} = useLoaderData();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("https://server-side-12-zq63.onrender.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
      setFilteredUsers(data);
      });
  }, []);

  const { email } = useParams();
  const machUser = users.find((user) => user.email === email);
  console.log(machUser);
  const admin = machUser?.admin;

  //   search option

  const handleSearch = (e) => {
    e.preventDefault();
    fetch(`https://server-side-12-zq63.onrender.com/users/search?q=${encodeURIComponent(query)}`)
      .then((res) => res.json())
      .then((data) => setFilteredUsers(data));
  };

  //   make admin
  const makeAdmin = (email) => {
    const machUser = users.find((user) => user.email === email);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, make admin!",
    }).then((result) => {
      if (result.isConfirmed) {
        

        fetch(`https://server-side-12-zq63.onrender.com/users/${machUser.email}`, {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            admin: true,
            badge: "Platinum",
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.modifiedCount) {
              Swal.fire({
                title: "Admin added",
                text: "New admin successfully added",
                icon: "success",
              });
              setTimeout(() => {
                window.location.reload();
              }, 1000);
            }
          });
      }
    });
  };

  return (
    <div className="px-4 sm:px-10 md:px-12 lg:px-16 pb-14">
      {/* profile part ..........................*/}
      <div className="mt-12 ">
        <p className="text-3xl text-green-600 font-bold text-center sm:text-start">
          User Profile
        </p>
        <div className="flex md:flex-row flex-col justify-between">
          <div className="mt-4 flex sm:flex-row flex-col items-center gap-7">
            <div>
              {machUser?.Image_url && (
                <img
                  className="h-[200px] w-[200px] rounded-3xl"
                  src={machUser.Image_url}
                  alt="User Profile"
                />
              )}
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-xl font-bold">
                Name:
                {machUser?.user_name && (
                    <span className="text-[#000000a2]">
                  {machUser.user_name}
                </span>
                )}
                
                {admin? (
                    <span className="text-green-500 text-[16px]">
                  (Admin)
                </span>
                ): null }
              </p>
              <p className="text-xl font-bold">
                Email:
                {machUser?.email && (
                    <span className="text-[#000000a2]">
                  {machUser.email}
                </span>
                )}
              </p>
              <p className="text-xl font-bold">
                Badge:
                {machUser?.badge && (
                    <span className="text-[#000000a2]">
                  {machUser.badge}
                </span>
                )}
              </p>
              <p className="text-xl font-bold">
                User:
                <span className={admin ? "text-green-600" : "text-red-600"}>
                  {admin ? " Admin" : "Not an Admin"}
                </span>
              </p>
              <div>
                {admin ? (
                  <p className="text-xl font-bold">
                    Number of Meals Added :
                    <span className="text-[#000000a2]">01111</span>
                  </p>
                ) : null }
              </div>
            </div>
          </div>
          <div className="w-[35%] hidden md:block">
            <img
              className="rounded-3xl"
              src="https://i.ibb.co/PZwHw8zy/profile.jpg"
            />
          </div>
        </div>
      </div>

      {/* User Manage part */}

      <div className={`py-14 ${admin ? "" : "hidden"}`}>
        <h2 className="text-2xl font-bold mb-6">User Management</h2>

        {/* search option */}
        <div className="mb-6 flex gap-3 items-center float-right">
          <input
            type="text"
            placeholder="Search by name or email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-4 py-2 border rounded w-full max-w-xs"
          />
          <button
            onClick={handleSearch}
            className="px-4 py-2 cursor-pointer bg-green-600 text-white rounded hover:bg-green-700"
          >
            Search
          </button>
        </div>

        <table className="min-w-full bg-white border-2 border-green-500 rounded-2xl">
          <thead>
            <tr className="bg-gray-100 border-b text-left text-gray-600 uppercase text-sm">
              <th className="py-4 px-2 sm:px-4 border-b">Username</th>
              <th className="py-4 px-2 sm:px-4 border-b hidden sm:block">
                Email
              </th>
              <th className="py-4 px-2 sm:px-4 border-b">Subscription</th>
              <th className="py-4 px-2 sm:px-4 border-b">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="py-4 px-2 sm:px-4 border-b border-gray-400">
                  {user.user_name}
                </td>
                <td className="py-4 px-2 sm:px-4 border-b border-gray-400 hidden sm:table-cell">
                  {user.email}
                </td>
                <td className="py-4 px-2 sm:px-4 border-b border-gray-400">
                  {user.badge}
                </td>
                <td className="py-4 px-2 sm:px-4 border-b border-gray-400">
                  {user.admin ? (
                    <span className="text-green-600 font-semibold">Admin</span>
                  ) : (
                    <button
                      onClick={() => makeAdmin(user.email)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 cursor-pointer text-[12px]"
                    >
                      Make Admin
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add meal part */}
      
      <div className={admin ? "" : "hidden"}>
        <AddMeal></AddMeal>
      </div>

      {/* All Meals Table */}

      <div className={`pt-14 ${admin ? '':'hidden' }`}>
        <p className="text-3xl font-bold">All Meals</p>
        <MealsTable meals={meals}></MealsTable>
      </div>

     {/* All reviews table */}

     <div>
       <AllReviewsTable reviews={reviews} admin={admin}></AllReviewsTable>
     </div>

     {/* {Request meals} */}

     <div className={`${admin ? '' : 'hidden'}`}>
      <RequestedMeals meals={meals}></RequestedMeals>
     </div>
     
     {/* Upcoming meal */}

     <div className={`${admin ? '' : 'hidden'}`}>
      <UpcomingMealsTable></UpcomingMealsTable>
     </div>
 
    </div>
  );
};

export default Dashboard;
