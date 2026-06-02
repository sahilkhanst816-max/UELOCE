import React from 'react'
// 1. 'react-router-dom' कर दिया है
import { Link } from 'react-router' 

// 2. 'h' को बड़ा 'H' कर दिया है
const Homepata5 = () => {
  return (
    // md:flex-row से बड़ी स्क्रीन पर टेक्स्ट लेफ्ट और SVG राइट में चला जाएगा
    // justify-between दोनों के बीच में जगह बना देगा
    <div className="w-full min-h-screen bg-[#C89F6E] p-10 sm:p-20 flex flex-col md:flex-row justify-between items-center overflow-hidden">
      
      {/* --- Left Side: आपका Text Menu --- */}
      <div className="flex flex-col z-10">
        
        <h3 className="font-bebas text-[15vw] sm:text-8xl md:text-[10vw] lg:text-[9vw] text-[#4A3219] uppercase leading-[0.85] tracking-tight m-0 hover:text-black transition-colors cursor-pointer">
          LAVANDE
        </h3>
        
        <h3 className="font-bebas text-[15vw] sm:text-8xl md:text-[10vw] lg:text-[9vw] text-[#4A3219] uppercase leading-[0.85] tracking-tight m-0 hover:text-black transition-colors cursor-pointer">
          SPEZIA
        </h3>
        
        <h3 className="font-bebas text-[15vw] sm:text-8xl md:text-[10vw] lg:text-[9vw] text-[#4A3219] uppercase leading-[0.85] tracking-tight m-0 hover:text-black transition-colors cursor-pointer">
          PRIMAVERA
        </h3>

        <h3 className="font-bebas text-[15vw] sm:text-8xl md:text-[10vw] lg:text-[9vw] text-black uppercase leading-[0.85] tracking-tight m-0 mt-4 sm:mt-6 hover:opacity-70 transition-opacity">
          <Link to="/find">FIND US</Link>
        </h3>

      </div>

      {/* --- Right Side: Drink SVG (Aperitif Glass) --- */}
      <div className="w-full md:w-1/2 flex justify-center items-center mt-16 md:mt-0 z-0">
        
        {/* SVG में मैंने hover इफ़ेक्ट (hover:scale-105) लगाया है ताकि माउस ले जाने पर ग्लास थोड़ा बड़ा हो */}
        <svg 
          viewBox="0 0 200 300" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-[60vw] md:w-[30vw] max-w-[350px] drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
        >
          {/* 1. ड्रिंक का लिक्विड (Golden/Amber Color) */}
          <path d="M25 70 C35 150, 165 150, 175 70 Z" fill="#D4AF37" opacity="0.85" />
          
          {/* 2. ग्लास का शेप (Dark Brown Outline) */}
          <path d="M15 50 C20 170, 180 170, 185 50 Z" stroke="#4A3219" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* 3. ग्लास के ऊपर का रिम (Rim) */}
          <ellipse cx="100" cy="50" rx="85" ry="12" stroke="#4A3219" strokeWidth="6" fill="rgba(255,255,255,0.1)" />
          
          {/* 4. ग्लास की डंडी (Stem) */}
          <line x1="100" y1="148" x2="100" y2="260" stroke="#4A3219" strokeWidth="8" strokeLinecap="round" />
          
          {/* 5. ग्लास का बेस (Base) */}
          <path d="M45 270 Q100 250 155 270" stroke="#4A3219" strokeWidth="8" strokeLinecap="round" />
          
          {/* 6. लेमन गार्निश (नींबू का छिलका) */}
          <path d="M140 40 Q160 10 180 50" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" fill="none" />
          
          {/* 7. ड्रिंक के अंदर के बबल्स (Ice/Sparkle) */}
          <circle cx="80" cy="90" r="4" fill="#FFFFFF" opacity="0.7" />
          <circle cx="110" cy="115" r="3" fill="#FFFFFF" opacity="0.6" />
          <circle cx="130" cy="80" r="5" fill="#FFFFFF" opacity="0.8" />
          
        </svg>

      </div>

    </div>
  )
}

export default Homepata5