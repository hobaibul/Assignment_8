import React from 'react';
import { Link } from "react-router-dom";
import errorImg from '../assets/download (1).png';
import Navber from '../Components/Navber';

const ErrorPage = () => {
  return (  
   <div>

         <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="flex justify-center">
        <img className="w-[400px] md:w-[500px]" src={errorImg} alt="Error Illustration" />
      </div>
      <h1 className="text-4xl font-bold text-center text-red-600 mt-5">404 - Page Not Found</h1>
      <Link to="/">
        <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-300 cursor-pointer">
          Go To Home
        </button>
      </Link>
    </div>
   </div>
  );
};

export default ErrorPage;
