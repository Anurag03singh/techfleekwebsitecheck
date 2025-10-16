import React from 'react'
import { assets } from '../assets/assets'

const Martech = () => {
  return (
    <div className="mt-3 flex flex-col md:flex-row md:flex justify-center gap-5 md:gap-20 items-center">
          <div className='md:w-[581px] h-[434px] order-2 md:order-1 '>
            <h1 className='text-[20px]/[29px] ml-5'>Power your marketing with intelligent automation</h1>
    
            {/* Text content */}
            <div className='flex w-[600px] gap-15 mt-8  pl-5'>
    
              <div className='flex justify-between flex-wrap gap-14 '>
    
                <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center'>
                  <div className='flex items-center gap-2 mb-2'>
                    <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                    <h1 className='font-bold text-[20px]/[25px]'>Email Marketing </h1>
                  </div>
                  <p className='ml-7 font-semibold text-[16px]/[25px]'>Automated campaign management.</p>
                </div>
    
                <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center'>
                  <div className='flex items-center gap-2 mb-2'>
                    <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                    <h1 className='font-bold text-[20px]/[25px]'>WhatsApp Business</h1>
                  </div>
                  <p className='ml-7 font-semibold text-[16px]/[25px]'>Direct customer engagement.</p>
                </div>
    
                <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center'>
                  <div className='flex items-center gap-2 mb-2'>
                    <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                    <h1 className='font-bold text-[20px]/[25px]'>Marketing Automation</h1>
                  </div>
                  <p className='ml-7 font-semibold text-[16px]/[25px]'>Streamline marketing workflows.</p>
                </div>
    
                <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center '>
                  <div className='flex items-center gap-2 mb-2'>
                    <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                    <h1 className='font-bold text-[20px]/[25px]'>Survey Tools</h1>
                  </div>
                  <p className='ml-7 font-semibold text-[16px]/[25px]'>Gather customer insights.</p>
                </div>
    
              </div>
    
            </div>
          </div>
    
          {/* Image content */}
          <div className="flex justify-center order-1 md:order-2">
            <div className="bg-white md:max-w-[527px] max-w-xl">
              <img
                src={assets.MarTech}
                alt="Empowering businesses"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>
  )
}

export default Martech
