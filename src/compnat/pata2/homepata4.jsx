import React, { useState } from 'react'
import { Link } from 'react-router'

import Card from './card'
const homepata4 = () => {
    const [data, setdata] = useState([
        {
            img: "https://i.ibb.co/8n4zdW14/A-photorealistic-high-end-beverage-photography-202606011003.jpg",
            name: 'Lavande',
            title: "A delicate and floral aperitif with notes of lavender and chamomile."
        },
        {
            img: "https://i.ibb.co/nsptGrSp/A-high-end-sophisticated-bar-photograph-202606020927.jpg",
            name: 'Primavera',
            title: "A refreshing and vibrant aperitif with bright citrus notes."
        },
        {
            img: "https://i.ibb.co/fVhsk2K2/A-photorealistic-high-end-product-photography-202606020932.jpg",
            name: 'Spezia',
            title: "A bold, spiced aperitif featuring cardamom, ginger, and cinnamon."
        },


    ])

    return (
        <div className='w-full h-auto flex flex-col items-center justify-evenly mt-8 lg:flex-row lg:gap-3'>
            {data.map((elme, idx) => {
                return <Card key={idx} img={elme.img} name={elme.name} title={elme.title} />
            })}

        </div>
    )
}

export default homepata4