import React, { useEffect, useState } from 'react';
import DoctorsCard from './DoctorsCard';
import { Link } from 'react-router';

const DoctorsContainer = ({doctors}) => {
    //console.log(doctors);

    const [displayDoctors, setDisplayDoctors] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(()=>{
        if(showAll){
            setDisplayDoctors(doctors);
        }else{
            setDisplayDoctors(doctors.slice(0,6));
        }
    },[doctors,showAll])

    return (
        
        <div>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 mt-9'>
             {
             displayDoctors.map(doctor => <DoctorsCard key={doctor.id} doctor={doctor} />)
            
             
            }
            </div>
            <div className='pb-16 card-actions flex justify-center  ml-0'>
                <button onClick={()=> 
                    {
                        setShowAll(prv=>!prv)
                        if(showAll) window.scrollTo(0,900);
                    }
                } class="bg-blue-400 transition duration-400 text-white cursor-pointer border-1 border-blue-400 hover:text-blue-400 hover:bg-blue-100 font-bold  px-16 h-12  rounded-3xl text-lg ">
                    Show All Doctors
                 </button>
            </div>
        </div>
        
    );
};

export default DoctorsContainer;