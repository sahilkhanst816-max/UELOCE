import React from 'react'
import { Link } from 'react-router'
const card = (data) => {
    return (
        <>
            <div className="w-[350px] lg:w-[500px] flex flex-col gap-4">

                <div className="relative w-full h-[450px]">

                    <h2 className="absolute top-4 left-4 text-white font-bebas text-4xl tracking-widest m-0 z-10">
                        LAVANDE
                    </h2>

                    <img
                        src={data.img}
                        alt="Lavande Drink"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex flex-col gap-4">

                    <p className="font-bebas text-xl uppercase leading-[1.1] tracking-tight text-black m-0">
                        {data.title}
                    </p>

                    <Link to="/find" className="font-bebas font-bold text-lg uppercase tracking-wide text-black hover:opacity-70 transition-opacity">
                        {data.name}
                    </Link>

                </div>

            </div></>
    )
}

export default card