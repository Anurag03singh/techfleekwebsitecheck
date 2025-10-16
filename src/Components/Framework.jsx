import React from 'react'
import { assets } from '../assets/assets'

const Framework = () => {
    const frameworks = [
        { img: assets.React_Logo, text: 'React.js' },
        { img: assets.Angular_Logo, text: 'Angular' },
        { img: assets.Vue_Logo, text: 'Vue.js' },
        { img: assets.Svelte_Logo, text: 'Svelte.js' },
        { img: assets.Next_logo, text: 'next.js' }
    ]

    return (
        <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 w-full md:w-[40%]'>
            {
                frameworks.map((item, index) => (
                    <div key={index} className='border border-[#98C85A] h-[140px] md:h-[156px] w-full gap-2 p-3 rounded-xl flex flex-col justify-center items-center bg-white'>
                        <img className='w-[64px] h-[64px] md:w-[72px] md:h-[72px] object-contain' src={item.img} alt="" />
                        <p className='font-bold text-center text-sm md:text-base mt-2'>{item.text}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default Framework


