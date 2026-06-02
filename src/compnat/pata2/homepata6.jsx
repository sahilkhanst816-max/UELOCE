import React from 'react'
import { Link } from 'react-router';
const homepata6 = () => {
  return (
    <div className="w-full flex flex-col font-bebas">

      {/* =========================================
          TOP SECTION (White Background)
          Desktop: 50% Text / 50% Image
          Mobile: Text on Top / Image Below
      ========================================= */}
      <div className="w-full flex flex-col md:flex-row bg-white">
        
        {/* Left Side: Text Box */}
        <div className="w-full md:w-1/2 p-10 sm:p-16 md:p-20 flex items-center justify-center md:justify-start text-center md:text-left">
          <h2 className="text-[7vw] sm:text-[5vw] md:text-[3.5vw] lg:text-[2.8vw] leading-[1.1] text-black tracking-tight m-0">
            EXPERIENCE THE REFINED TASTE OF VÉLOCE. VISIT OUR PREMIUM STOCKISTS FOR YOUR NEXT ALCOHOL-FREE APERITIF.
          </h2>
        </div>
        
        {/* Right Side: Image Box */}
        {/* अपनी इमेज का नाम यहाँ src में सेट कर लेना */}
        <div className="w-full md:w-1/2 h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh]">
          <img 
            src="https://i.ibb.co/RGg0FS9L/Top-down-view-bird-s-eye-angle-A-202606020929.jpg" 
            alt="Hand holding Véloce drink" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>



    </div>
  )
}

export default homepata6