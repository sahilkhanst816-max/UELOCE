import React from 'react'
import { Link } from 'react-router';
const nav = () => {
    return (
        <div className="w-full h-[8lvh]  flex justify-between items-center">
            <h3

                className="font-veloce text-[11vw] sm:text-[10vw] md:text-[7vw] lg:text-[4vw] leading-none m-0 tracking-tight text-black text-center lg:text-left"
            >
               <Link to='/'>UELOCE</Link> 
            </h3>
            <div className=" font-veloce w-[50%] h-full text-[4vw] sm:text-[4vw] md:text-[4vw] lg:text-[2vw] flex justify-evenly items-center">
                <Link to="/about" className="hover:opacity-60 transition-opacity">ABOUT</Link>
                <Link to="/findstocklists" className="hover:opacity-60 transition-opacity">FIND STOCKLISTS</Link>
                <Link to="/contact" className="hover:opacity-60 transition-opacity">CONTACT</Link>
            </div>
        </div>
    )
}

export default nav