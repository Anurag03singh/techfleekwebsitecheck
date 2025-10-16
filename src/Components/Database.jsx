import React from 'react'
import { assets } from '../assets/assets'

const Database = () => {
    const databases = [
        { img: assets.Django, text: 'Django' },
        { img: assets.Flask, text: 'Flask' },
        { img: assets.FastAPI, text: 'FastAPI' },
        { img: assets.SpringBoot, text: 'Sprint boot' },
        { img: assets.Express, text: 'Express.js' },
        { img: assets.Ruby, text: 'Ruby' },
        { img: assets.Laravel, text: 'Laravel' },
        { img: assets.Net, text: 'ASP.NET' }
    ]

    return (
        <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 w-full md:w-[40%]'>
            {
                databases.map((item, index) => (
                    <div key={index} className='border border-[#98C85A] h-[140px] md:h-[156px] w-full gap-2 p-3 rounded-xl flex flex-col justify-center items-center bg-white'>
                        <img className='w-[64px] h-[64px] md:w-[72px] md:h-[72px] object-contain' src={item.img} alt="" />
                        <p className='font-bold text-center text-sm md:text-base mt-2'>{item.text}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default Database


