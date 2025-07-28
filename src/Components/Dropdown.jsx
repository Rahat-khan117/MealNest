import React, { useContext } from 'react';
import { valueContext } from '../Layout/MainLayout';
import { useNavigate } from 'react-router';

const Dropdown = () => {
    const navigate = useNavigate();
    const {userN} = useContext(valueContext);
    return (
        <div className={`h-[180px] w-[190px] bg-white flex flex-col items-center gap-4`}>
            <div className='flex flex-col gap-2 items-center w-full mt-4'>
                <img className='h-[50px] w-[50px] rounded-full' src={userN ? userN.photoURL : null}/>
                <p className='text-xl font-semibold'>{userN ? userN.displayName : null}</p>
            </div>
            <div onClick={()=>navigate(`/dashboard/${userN.email}`)} className='flex gap-1 items-center cursor-pointer'>
               <i className="fa-solid fa-calendar-week text-green-400"></i>
               <p className='text-green-500 text-xl font-bold'>Dashboard</p>
            </div>
        </div>
    );
};

export default Dropdown;