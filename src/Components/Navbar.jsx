import React from 'react';
import { NavLink } from 'react-router';
import userlogo from "../assets/user.png"

const Navbar = () => {
    return (
        <div className='flex justify-between'>
            <div className="    "></div>
            <div className="nav flex gap-3 text-accent">
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className="login-btn flex gap-2">
                <img src={userlogo} alt="" />
                <button className='btn btn-primary'>Login</button>
            </div>
        </div>
    );
};

export default Navbar;