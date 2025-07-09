import React, { useEffect, useState } from 'react';
import { getAppointment, removeAppointment } from '../Utails';
import BookingCard from '../Components/BookingCard';
import DoctorsCard from '../Components/DoctorsCard';
import BookAnAppoinment from '../Components/BookAnAppoinment';



const Booking = () => {
     const [displayDoctors, setDisplayDoctors] = useState([]);
     useEffect(()=>{
        const saveDoctors = getAppointment()
        setDisplayDoctors(saveDoctors);
     },[])

     const handleDelete = id =>{
        removeAppointment(id)
        setDisplayDoctors(getAppointment())
     }

     if(displayDoctors.length <1) return <BookAnAppoinment></BookAnAppoinment>
    return(
          <div>
            <div className='text-center pt-16 mb-10'>
                <h1 className='text-4xl font-bold'>My Today Appointments</h1>
                <p className='mt-2 text-gray-500'>Book your appointment easily with expert doctors online. Convenient scheduling, quick confirmations, and quality care at your fingertips.</p>
            </div>
            <div className=' '>
             {
             displayDoctors.map(doctor => <BookingCard key={doctor.id} doctor={doctor} deletable={true} handleDelete={handleDelete} />)
            
             
            }
            </div>
    
        </div>
    )
      
        
};

export default Booking;