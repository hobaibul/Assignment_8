import React from 'react';
import BannerImg from '../assets/banner-img-1.png'

const Banner = () => {
    return (
        <div className=' py-16 rounded-3xl bg-white '>


            <div>
                <h1 className='text-gray-900 text-5xl text-center font-bold mb-6'>Dependable Care, Backed by Trusted <br /> Professionals.</h1>
                <p className='text-center text-gray-700 max-w-4xl m-auto'>
                    Connecting you with trusted, experienced doctors for personalized care, online appointments, expert advice, and 24/7 support — anytime, anywhere.
                </p>
            </div>
            <div>
                <form className='flex flex-col md:flex-row justify-center items-center mb-4 md:px-14 cursor-pointer mt-7'>
                    <input type="text"  placeholder="Type here" className="input w-2/5 h-10 focus:outline-none md:mr-3 rounded-4xl" />
                    <button className='btn bg-blue-700 text-white rounded-4xl px-10 h-11'>Search Now</button>
                </form>
            </div>
            <div className='flex gap-3 justify-center items-center'>
                <img src={BannerImg} alt="Banner Image" />
                <img src={BannerImg} alt="Banner Image" />
            </div>
        </div>
    );
};

export default Banner;