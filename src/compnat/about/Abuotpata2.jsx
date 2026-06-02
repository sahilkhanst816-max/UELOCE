import React from 'react'

const Abuotpata2 = () => {
    const awards = [
        { year: "2025", title: "BEST BOTANICAL BLEND" },
        { year: "2025", title: "GOLD MEDAL — BITTERSWEET CATEGORY" },
        { year: "2024", title: "BEST SUSTAINABLE PACKAGING" },
        { year: "2024", title: "ECO-FRIENDLY BRAND OF THE YEAR" },
        { year: "2023", title: "EDITOR'S CHOICE — BEST APERITIF" },
        { year: "2023", title: "MOST ELEGANT BOTTLE DESIGN" },
        { year: "2022", title: "BEST LOW & NO ALCOHOL BEVERAGE" },
    ]
    return (



        <div className="w-full flex flex-col-reverse lg:flex-row bg-[#C89F6E]">


            <div className="w-full lg:w-1/2 p-10 sm:p-16 lg:p-20 flex flex-col justify-center">


                <p className="font-sans text-[10px] sm:text-xs font-bold text-black tracking-widest uppercase mb-12">
                    Recognition
                </p>


                <div className="flex flex-col w-full">
                    {awards.map((award, index) => (

                        <div
                            key={index}
                            className="w-full flex items-center border-b border-black/30 py-4 lg:py-5"
                        >
                            <span className="w-16 sm:w-20 font-sans font-bold text-xs sm:text-sm text-black">
                                {award.year}
                            </span>

                            <span className="font-bebas text-lg sm:text-2xl md:text-3xl lg:text-[2vw] text-black tracking-wide m-0 leading-none">
                                {award.title}
                            </span>
                        </div>
                    ))}
                </div>

            </div>


            <div className="w-full lg:w-1/2 relative h-[60vh] sm:h-[70vh] lg:h-auto min-h-[500px]">

                <img
                    src="https://i.ibb.co/WWpv83y8/A-photorealistic-vintage-style-photograph-of-202606021009.jpg"
                    alt="Mike Vera - Founder"
                    className="absolute inset-0 w-full h-full object-cover grayscale brightness-75"
                />

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[85%] sm:w-[70%] bg-[#0a0a0a] rounded-2xl overflow-hidden flex flex-col items-center pt-8 border border-black/50 shadow-2xl">

                    <div className="border border-white rounded-[100%] px-8 py-1 mb-4 flex justify-center items-center">
                        <span className="font-sans text-white text-xs sm:text-sm tracking-[0.2em] uppercase">
                            Founder
                        </span>
                    </div>


                    <h2 className="font-bebas text-white text-[20vw] sm:text-[15vw] lg:text-[9vw] leading-[0.8] tracking-tight m-0 mb-6 text-center">
                        MIKE VERA
                    </h2>

                    <div
                        className="w-full h-6 sm:h-8"
                        style={{
                            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h15v15H0zM15 15h15v15H15z' fill='%23ffffff'/%3E%3C/svg%3E\")",
                            backgroundSize: "30px 30px"
                        }}
                    ></div>

                </div>

            </div>

        </div>
    )
}

export default Abuotpata2