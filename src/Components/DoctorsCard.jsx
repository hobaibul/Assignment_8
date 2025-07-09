import React from 'react';
import { AiOutlineTrademark } from "react-icons/ai";
import { Link } from 'react-router';
const DoctorsCard = ({doctor}) => {
    console.log(doctor)
    const {name,image,education,id,experience,registrationNumber} = doctor || {};
    return (
        
        <div>
       
            <div className="card bg-base-100 w-96 shadow-sm mb-16">
            <figure className="px-10 pt-10">
                <img
                src={image}
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className='flex gap-2 mt-5 ml-10 '>
                <button class="border-1 border-green-400 text-green-400  px-4 h-8 rounded-3xl bg-linear-to-r from-green-50 to-green-50">Available</button>
                <button class="border-1 border-blue-400 text-blue-400  px-4 h-8 rounded-3xl bg-linear-to-r from-blue-50 to-blue-50">
                    {experience} Experience
                </button>
            </div>
            <div className="card-body ">
                <h2 className="card-title text-xl font-bold ml-4">{name}</h2>
                <p className='border-b-2 border-dashed border-gray-300 py-3 mb-2 text-gray-500 ml-4 text-lg'>{education}</p>
                <div className='flex gap-2 items-center ml-4 '>
                    <AiOutlineTrademark size={20} /> 
                    <p className='text-lg text-gray-500'>Reg No: {registrationNumber}</p>
                </div>
                <div className="card-actions flex justify-center mt-3 ml-0">
                 <Link to={`/DoctorDetails/${id}`} class="hover:bg-blue-400 transition duration-400 hover:text-white cursor-pointer border-1 border-blue-400 text-blue-400 font-bold  px-16 pt-1 h-10 rounded-3xl text-lg ">
                    View Details
                 </Link>
                </div>
            </div>
            </div>
        </div>
    );
};

export default DoctorsCard;