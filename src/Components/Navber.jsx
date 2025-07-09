import React from 'react';
import { NavLink } from 'react-router';
import logo from '../assets/logo.png';

const Navber = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm max-w-screen-2xl mx-auto sm:px-8 md:px-12 lg:px-16 xl:px-24">
                <div className="navbar-start">
                    <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><a>Item 1</a></li>
                        <li>
                        <a>Parent</a>
                        <ul className="p-2">
                            <li><a>Submenu 1</a></li>
                            <li><a>Submenu 2</a></li>
                        </ul>
                        </li>
                        <li><a>Item 3</a></li>
                    </ul>
                    </div>
                    <div className='flex w-10 items-center'>
                    <img src={logo} alt="Logo" />
                    <a className="btn btn-ghost text-3xl font-bold p-2">Phudu</a>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 flex gap-3">
                    <li>
                        <NavLink to='/' className={({isActive})=> isActive? 'bg-sky-400 text-white' : ''}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to='/booking' className={({isActive})=> isActive? 'bg-sky-300 text-white' : ''}>My-Bookings</NavLink>
                    </li>
                    <li>
                        <NavLink to='/blogs' className={({isActive})=> isActive? 'bg-sky-300 text-white' : ''}>Blogs</NavLink>
                    </li>
                    <li>
                        <NavLink to='/contact' className={({isActive})=> isActive? 'bg-sky-300 text-white' : ''}>Contact Us</NavLink>
                    </li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn bg-blue-700 text-white rounded-4xl px-10 h-11">Emergency</a>
                </div>
                </div>
        </div>
    );
};

export default Navber;