import React, { useRef } from 'react';

import { Link } from 'react-router'; 
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Whiteandblack from './pataofanimesn/whiteandblack';

const Pata1Taxt = () => {
  const boxRef = useRef(null);
  
  useGSAP(() => {
    gsap.to(boxRef.current, {
      x: 2000,
      duration: 90, 
      ease: "power2.inOut"
    });
  });

  return (
    <>

      <div className="row1 w-full min-h-[30vh] lg:h-[30vh] flex flex-col lg:flex-row justify-around items-center p-5 lg:p-0 gap-6 lg:gap-0">
        
        
        <div className="w-full lg:w-[49%] h-auto lg:h-[95%] flex justify-center lg:justify-start items-center">
          <h3 
            
            className="font-veloce text-[20vw] sm:text-[18vw] md:text-[14vw] lg:text-[15vw] leading-none m-0 tracking-tight text-black text-center lg:text-left"
          >
            UELOCE
          </h3>
        </div>

        
        <div className="w-full lg:w-[49%] h-auto lg:h-[95%] flex flex-col items-center lg:items-start justify-center gap-6 lg:gap-0">
          
          <div className="w-full h-auto lg:h-[60%] flex justify-center lg:justify-start items-center lg:items-end pb-2">
        
            <h3 className="font-veloce text-base sm:text-lg md:text-xl lg:text-[1.4vw] mt-1.5 text-center lg:text-left text-black/80">
              The ZERO-PROOF aperitif for modern living.
            </h3>
          </div>

          
          <div className="w-full h-auto lg:h-[30%] border-t border-black/20 pt-4 lg:pt-0 lg:border-t-[1px] lg:border-black flex flex-wrap justify-center lg:justify-between items-center font-veloce text-lg sm:text-xl lg:text-2xl gap-4 sm:gap-6 lg:gap-0">
            <Link to="/about" className="hover:opacity-60 transition-opacity">ABOUT</Link>
            <Link to="/findstocklists" className="hover:opacity-60 transition-opacity">FIND STOCKLISTS</Link>
            <Link to="/contact" className="hover:opacity-60 transition-opacity">CONTACT</Link>
          </div>
          
        </div>
      </div>
      <Whiteandblack/>
    </>
  )
}

export default Pata1Taxt;