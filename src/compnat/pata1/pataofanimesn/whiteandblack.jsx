
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';



const whiteandblack = () => {
    
  const boxRef = useRef(null);
  useGSAP(() => {
   
    gsap.to(boxRef.current, {
    backgroundPositionX: "60px",
     duration: 2,                 
      repeat: -1,                  
      ease: "none"
    });
  });
  return (
    <div className=' overflow-x-hidden'>
        <div ref={boxRef} className="w-full h-[30px] checkerboard-border"></div>
    </div>
  )
}

export default whiteandblack