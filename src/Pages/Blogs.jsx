import React from 'react';
import { IoCalendarNumber } from "react-icons/io5";
import { useLoaderData } from 'react-router';

const Blogs = () => {
    const data = useLoaderData();
    return (
        <div className="p-8">
      <div className=' text-center mb-10'>
        <h1 className="text-3xl font-bold mb-6 juc">Blogs</h1>
        <p className='text-gray-600'>Lets explore some blog for your development journey</p>
      </div>
      {data.map(blog => (
        <div key={blog.id} className="mb-6 bg-white shadow p-10 rounded-xl ">
          <h2 className="text-xl font-semibold mb-2">{blog.question}</h2>
          <h1 className='text-blue-600 border-t-2 border-gray-400 border-dashed p-2'>Answer:</h1>
          <p className="text-gray-700 border-b-2 border-gray-400 border-dashed pb-4">{blog.answer}</p>
          <div className='flex items-center gap-3 mt-5'>
            <p><IoCalendarNumber /></p>
            <p>Added at {blog.date}</p>
        </div>
        </div>
        
      ))}
    </div>
    );
};

export default Blogs;