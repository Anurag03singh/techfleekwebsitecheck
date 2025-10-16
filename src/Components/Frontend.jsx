import React from 'react'
import { assets } from '../assets/assets'


const Frontend = () => {

    const techStack = [
        { img: assets.HTML_Logo, text: 'HTML' },
        { img: assets.Tailwind_Logo, text: 'Tailwind CSS' },
        { img: assets.BootStrap_Logo, text: 'Bootstrap' },
        { img: assets.JavaScript_Logo, text: 'JavaScript' },
        { img: assets.React_Logo, text: 'Reactjs' },
        { img: assets.CSS_Logo, text: 'CSS' },
        { img: assets.MaterialUI_Logo, text: 'Material UI' },
        { img: assets.ReactNative_Logo, text: 'React Native' },
        { img: assets.Flutter_Logo, text: 'Flutter' }
      ]
    return (
        <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 w-full md:w-[40%]'>
            {
                techStack.map((item, index) => (
                    <div key={index} className='border border-[#98C85A] h-[140px] md:h-[156px] w-full gap-2 p-3 rounded-xl flex flex-col justify-center items-center bg-white'>
                        <img className='w-[64px] h-[64px] md:w-[72px] md:h-[72px] object-contain' src={item.img} alt="" />
                        <p className='font-bold text-center text-sm md:text-base mt-2'>{item.text}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default Frontend
