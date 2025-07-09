import React from 'react';
import { Outlet } from 'react-router';
import Navber from '../Components/Navber';
import Footer from '../Components/Footer';

const Roots = () => {
    return (
        <div>
            <Navber></Navber>
            <div className=' min-h-[calc(100vh-378px)] bg-gray-100'>
                <div className='max-w-screen-2xl mx-auto sm:px-8 md:px-12 lg:px-16 xl:px-24'>
                    <Outlet></Outlet>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Roots;