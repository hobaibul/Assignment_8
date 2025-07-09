import React from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import { AiOutlineTrademark } from "react-icons/ai";
import { CiSquareInfo } from "react-icons/ci";
import { addAppointment } from '../Utails';


const DoctorsDetails = () => {
    const data = useLoaderData();
    console.log(data);
    const {id}  = useParams();
    console.log(id);
    const singleDoctor = data.find(phone=>phone.id === parseInt(id))
    const {name,image,education,workplace,registrationNumber,fee} = singleDoctor;

    const handleBoking = () =>{
      addAppointment(singleDoctor)
    }
    return (
        <div>
          <div>
           <div className='py-10'>
            <div className='text-center bg-white p-16 rounded-2xl'>
              <h1 className='text-4xl font-bold'>Doctors Profile Details</h1>
              <p className='text-gray-400 mt-3'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br /> Atque velit officia dolore dolorem aspernatur voluptatem ad commodi, mollitia vero enim.</p>

           </div>
           </div>
          <div className='flex gap-12  bg-white p-16 rounded-2xl'>
            <div className=''>
              <img className='w-96  h-72 rounded-3xl object-cover' src={image} alt="" />
            </div>
            <div className='text-gray-500 space-y-2'>
              <h1 className='text-3xl font-bold text-black'>{name}</h1>
              <p>{education}</p>
              <p>Warking at</p>
              <p className='text-2xl font-bold text-black border-b-2  border-dashed border-gray-300 py-3'>{workplace}</p>
               <div className='flex gap-2 items-center border-b-2 border-dashed border-gray-300 py-3 mb-2'>
                    <AiOutlineTrademark size={20} /> 
                   <p className='text-lg text-gray-500 '>Reg No: {registrationNumber}</p>
              </div>
              <div className='flex gap-2 items-center'>
                <h1 className='font-bold text-black'>Availability</h1>
                <div className='flex gap-2'>
                  <button class="border-1 border-amber-400 text-amber-400  px-4 h-8 rounded-3xl bg-linear-to-r from-yellow-50 to-yellow-50">Saturday</button>
                  <button class="border-1 border-amber-400 text-amber-400  px-4 h-8 rounded-3xl bg-linear-to-r from-yellow-50 to-yellow-50">Sunday</button>
                  <button class="border-1 border-amber-400 text-amber-400  px-4 h-8 rounded-3xl bg-linear-to-r from-yellow-50 to-yellow-50">Monday</button>
                  <button class="border-1 border-amber-400 text-amber-400  px-4 h-8 rounded-3xl bg-linear-to-r from-yellow-50 to-yellow-50">Wednesday</button>
                </div>
                
              </div>
              <div className='flex gap-2'>
                <h1 className='font-bold text-black'>Consultation Fee:</h1>
                <p className='text-blue-400 font-bold'>Taka: {fee}</p>
              </div>
            </div>
          </div>
          <div className='pb-12'>
              <div className='my-16 bg-white p-12 rounded-2xl'>
            <h1 className='text-2xl font-bold text-center'>Book an Appointment</h1>
            <div className=' border-y-2 border-gray-200 border-dashed mt-10'>
              <div className='flex justify-between items-center py-5'>
                <h1 className='font-bold text-black '>Availability</h1>
               <button class="border-1 border-green-400 text-green-400  px-4 h-8 rounded-3xl bg-linear-to-r from-blue-50 to-blue-50">Doctor Available Today</button>
              </div>

            </div>
            <div className='mt-5'>
              
               <button  className="flex items-center gap-1 border-1 border-amber-400 text-amber-400  px-4 h-8 rounded-3xl bg-linear-to-r from-yellow-50 to-yellow-50"><CiSquareInfo size={18}/> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</button>
            </div>
            <div className='flex justify-center my-10'>
               <Link to={`/Booking`} onClick={handleBoking} className='btn bg-blue-600 text-lg text-white font-bold rounded-3xl shadow-none border-none w-full'>Book Appointment Now</Link>
            </div>
          </div>
          </div>
         </div>
        </div>
    );
};

export default DoctorsDetails;



