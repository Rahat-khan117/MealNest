import React from 'react';
import { useNavigate } from 'react-router';


const MealCard = ({meal}) => {
    const navigate = useNavigate();
    return (
        <div  className='bg-[#d5ead2] h-[410px] rounded-xl px-4 py-4 shadow-2xl'>
            <img className='h-[200px] w-full rounded-2xl' src={meal.photo_url} />
            
            <p className='text-2xl mt-4'>{meal.meal_title}</p>
            <p className='mt-3'>{meal.description}</p>
            <div className='flex justify-between  items-center'>
                <p className='text-xl font-bold'>Category : <span className='text-[#000000ad]'>{meal.meal_category}</span></p>
                <button 
                 onClick={()=>navigate(`/mealDetails/${meal._id}`)}
                  className='btn text-[17px] mt-3 w-[100px] bg-green-500 text-white rounded-4xl text-4 float-right'>Details</button>
            </div>
        </div>
    );
};

export default MealCard;