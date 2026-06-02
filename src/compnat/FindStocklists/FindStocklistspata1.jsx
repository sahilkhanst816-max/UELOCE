import React from 'react'

const FindStocklistspata1 = () => {
  
  const stockists = [
    {
      region: "USA",
      name: "THE ARTISANAL GROCER",
      email: "HELLO@FIGMA.COM",
      phone: "415-123-4567"
    },
    {
      region: "EUROPE",
      name: "LE MARCHÉ BIO",
      email: "HELLO@FIGMA.COM"
    },
    {
      region: "ASIA",
      name: "KURASHI & CO.",
      email: "HELLO@FIGMA.COM"
    }
  ];

  return (
    <div className="w-full min-h-[80lvh] py-10 px-4 bg-[url('https://i.ibb.co/Z6Yk2VQv/A-photorealistic-high-resolution-architectural-photograph-202606021016.jpg')] bg-cover bg-center bg-no-repeat flex justify-center items-center">
      
      <div className="w-full max-w-4xl bg-white p-8 sm:p-12 md:p-16 shadow-2xl flex flex-col">
        
        <h2 className="text-center font-sans font-bold text-sm sm:text-base tracking-widest uppercase mb-10 text-black">
          OUR STOCK LISTS
        </h2>

        <div className="w-full border-t border-black mb-8"></div>

        <div className="flex flex-col w-full">
          {stockists.map((item, index) => (
            <React.Fragment key={index}>
              
              <div className="flex flex-col md:flex-row justify-between items-start py-6 gap-4 md:gap-0">
                
                <div className="w-full md:w-1/3">
                  <h3 className="font-sans font-bold text-sm sm:text-base tracking-widest uppercase m-0 text-black">
                    {item.region}
                  </h3>
                </div>
                
                <div className="w-full md:w-2/3 flex flex-col font-sans text-sm sm:text-base font-bold tracking-wide text-black">
                  <p className="m-0 uppercase leading-relaxed">{item.name}</p>
                  <p className="m-0 uppercase leading-relaxed">{item.email}</p>
             
                  {item.phone && <p className="m-0 uppercase leading-relaxed">{item.phone}</p>}
                </div>

              </div>
              
              {index !== stockists.length - 1 && (
                <div className="w-full border-b border-black"></div>
              )}

            </React.Fragment>
          ))}
        </div>

      </div>
    </div>
  )
}

export default FindStocklistspata1