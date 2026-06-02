import React from 'react'


const Homepata1 = () => {
  return (
    // Extra ">" hata diya aur justify-start kar diya
    <div className="w-full h-[70vh] bg-[url('/assets/drink.png')] bg-cover bg-center bg-no-repeat flex justify-start items-center">

      <div className="w-[40%] h-full bg-[#CD9D65] p-10 flex flex-col justify-between">

        <h3 className="font-bebas text-[8vw] lg:text-[3vw] uppercase leading-[0.9] tracking-tight text-black m-0">
          The only SPIRIT-FREE aperitif that tastes as good as it makes you feel.
        </h3>

        <div className="lg:w-[190px] w-[100px] h-[40px] lg:h-[60px] rounded-[50%] flex justify-center items-center rotate-6 bg-black">
          <h3 className='font-veloce  text-[4vw] lg:text-4xl uppercase leading-[0.9] tracking-tight text-[#CD9D65] m-0'>Shop now</h3>
        </div>
      </div>
    </div>
  )
}

export default Homepata1