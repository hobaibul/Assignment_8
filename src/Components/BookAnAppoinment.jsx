import React from 'react';
import { Link } from 'react-router';

const BookAnAppoinment = () => {
    return (
    
       <div>
        <div className='text-center pt-16 mb-10'>
                <h1 className='text-4xl font-bold'>You have not booking any Appointment yet</h1>
                <p className='mt-2 text-gray-500'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
        </div>
        <div className='flex justify-center pt-12'>
            <Link to='/' className='btn btn-primary bg-blue-600 border-blue-600'>Book an Appoinment</Link>
        </div>
       </div>
    );
};

export default BookAnAppoinment;

