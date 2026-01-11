import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <>
        <div className="flex justify-center flex-col items-center pt-4 gap-3">
        <img src={logo} alt="" />
        <p className='text-accent'>Journalism Without Fear or Favour</p>
        <p className='text-semibold '>{format(new Date(),"EEEE, MMMM dd yyyy")}</p>
        </div>
        
        </>
    );
};

export default Header;