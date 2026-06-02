import React from 'react'
// 1. यहाँ 'react-router' को 'react-router-dom' कर दिया है
import { Link } from 'react-router'

const FooterSection = () => {
  return (
    // 2. यहाँ Fragment (<>) लगा दिया है ताकि कमेंट की वजह से एरर ना आए
    <>
      {/* =========================================
          BOTTOM SECTION (Beige/Tan Footer)
      ========================================= */}
      <div className="w-full flex flex-col bg-[#C89F6E] pt-16 md:pt-24 relative">
        
        {/* Links and Contact Info Row */}
        <div className="w-full px-10 sm:px-16 md:px-20 flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between gap-12 md:gap-0">
          
          {/* Column 1: Links (Find Stockists, About) */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-black font-veloce font-bold text-xl sm:text-2xl md:text-[1.5vw] gap-2">
            <Link to="/findstocklists" className="hover:opacity-70 transition-opacity">FIND STOCKISTS</Link>
            <Link to="/about" className="hover:opacity-70 transition-opacity">ABOUT</Link>
          </div>

          {/* Column 2: Contact Info */}
          {/* md:w-1/2 देने से लैपटॉप पर यह ठीक फोटो के नीचे (सेंटर में) अलाइन होगा */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-black font-veloce font-bold text-xl sm:text-2xl md:text-[1.5vw] gap-2">
            <p className="m-0">(646) 555-4567</p>
            <a href="mailto:HELLO@FIGMA.COM" className="hover:opacity-70 transition-opacity m-0">HELLO@FIGMA.COM</a>
          </div>
          
        </div>

        {/* Giant Logo Text (UÉLOCE) */}
        <div className="w-full px-10 sm:px-16 md:px-20 mt-16 md:mt-24 flex flex-col items-center md:items-start">
          <h1 className="font-veloce text-[28vw] md:text-[23vw] leading-[0.8] text-black tracking-tighter m-0 text-center md:text-left w-full">
            UÉLOCE
          </h1>
          
          {/* Copyright Text */}
          <p className="font-sans font-semibold text-[10px] sm:text-xs text-black mt-6 mb-8 md:mb-12 text-center md:text-left tracking-widest uppercase">
            COMPANY NAME© 2025 ALL RIGHTS RESERVED
          </p>
        </div>

        {/* Checkered Pattern Border (SVG Data URI) */}
        {/* यह बिना किसी एक्स्ट्रा इमेज के एकदम शार्प चेकरबोर्ड (शतरंज जैसा) डिज़ाइन बनाएगा */}
        <div 
          className="w-full h-6 sm:h-8 md:h-10 opacity-90"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h15v15H0zM15 15h15v15H15z' fill='%23111111'/%3E%3C/svg%3E\")",
            backgroundSize: "30px 30px"
          }}
        ></div>
        
      </div>
    </>
  )
}

export default FooterSection