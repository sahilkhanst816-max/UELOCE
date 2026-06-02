import React from 'react'

import { Link } from 'react-router' 

const Homepata2 = () => {
    return (
        <div className='h-[60lvh] w-full flex justify-center pl-9 flex-col'>
            <div className="w-11/12 h-[50%]">
                
                <h3 className='font-bebas text-[6vw] sm:text-[4vw] uppercase leading-[0.9] tracking-tight text-black m-0'>
                    Véloce is the ZERO-PROOF aperitif for modern living, crafted with super herbs and nutraceuticals to elevate your well-being, without compromising the sophisticated ritual of the aperitif.
                </h3>
                
            </div>
            <div className="w-[190px] h-[60px] border-1 rounded-[50%] flex justify-center items-center mt-5">
                <h3 className='font-veloce text-4xl uppercase leading-[0.9] tracking-tight text-black m-0 row1'>
                    <Link to='/about'>ABOUT</Link>
                </h3>
            </div>
        </div>
    )
}

export default Homepata2