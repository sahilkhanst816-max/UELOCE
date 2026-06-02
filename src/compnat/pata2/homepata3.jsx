import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger);


const Homepata3 = () => {
    const photoRef = useRef()

    useGSAP(() => {
        gsap.to(photoRef.current, {

            width: "100%",
            height: "100%",
            duration: 9,
            ease: "none",

            scrollTrigger: {
                trigger: '.animated-box',
                pin: true,
                start: 'top top',
                end: '+=1000',
                scrub: 1,
            }
        });
    });

    return (
        <>
            <div className="animated-box w-full h-[90vh] flex justify-center items-center">
                <div
                    ref={photoRef}
                    className="w-[80%] h-[80%] bg-[url('/assets/drink2.png')] bg-cover bg-center bg-no-repeat flex justify-center items-center"
                >

                    <div className="w-[50%] h-[40%]  ">
                        <div className="w-full h-full flex items-center justify-center  flex-col">
                            <div className="lg:w-[140px] lg:h-[50px]   w-[90px] h-[30px] border-2 rounded-[50%] border-white  flex justify-center items-center ">
                                <h3 className='font-veloce lg:text-4xl  text-2xl uppercase leading-[0.9] tracking-tight  text-white m-0 row1'>
                                    NEW
                                </h3>
                            </div>
                            <h1 className='font-bebas text-[10vw] uppercase leading-[0.9] tracking-tight text-white m-0'>Primavera</h1>
                            <h3 className='font-bebas text-[1.7vw] uppercase text-center leading-[0.9] tracking-tight text-white m-0'>
                                A bold, spiced aperitif featuring cardamom, ginger, and cinnamon.
                            </h3>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Homepata3