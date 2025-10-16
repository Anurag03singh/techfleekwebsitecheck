import React from 'react'
import { assets } from '../assets/assets'

const InventryManufacturing = () => {
  return (
    <div className="mt-3 flex flex-col md:flex-row md:flex justify-center gap-5 md:gap-20 items-center">
      {/* Text content */}
      <div className='md:w-[581px] h-[434px] order-2 md:order-1 '>
        <h1 className='text-[20px]/[29px] ml-5'>Streamline your operations with smart solutions</h1>

        <div className='flex w-[600px] gap-15 mt-8  pl-5'>

          <div className='flex flex-col gap-5'>

            <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center'>
              <div className='flex items-center gap-2 mb-2'>
                <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                <h1 className='font-bold text-[20px]/[25px]'>Inventory</h1>
              </div>
              <p className='ml-7 font-semibold text-[16px]/[25px]'>Manage your stock and logistics activities.</p>
            </div>

            <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center'>
              <div className='flex items-center gap-2 mb-2'>
                <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                <h1 className='font-bold text-[20px]/[25px]'>Manufacturing</h1>
              </div>
              <p className='ml-7 font-semibold text-[16px]/[25px]'>Manufacturing Orders & BOMs.</p>
            </div>

            <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center'>
              <div className='flex items-center gap-2 mb-2'>
                <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                <h1 className='font-bold text-[20px]/[25px]'>PLM</h1>
              </div>
              <p className='ml-7 font-semibold text-[16px]/[25px]'>Purchase orders, tenders and agreements.</p>
            </div>

          </div>

          <div className='flex flex-col gap-5'>

            <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center'>
              <div className='flex items-center gap-2 mb-2'>
                <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                <h1 className='font-bold text-[20px]/[25px]'>Purchase</h1>
              </div>
              <p className='ml-7 font-semibold text-[16px]/[25px]'>Track equipment and manage requests.</p>
            </div>

            <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center'>
              <div className='flex items-center gap-2 mb-2'>
                <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                <h1 className='font-bold text-[20px]/[25px]'>Maintenance</h1>
              </div>
              <p className='ml-7 font-semibold text-[16px]/[25px]'>Streamline hiring process.</p>
            </div>

            <div className='rounded-2xl border p-2 w-[260px] h-[105px] flex flex-col justify-center'>
              <div className='flex items-center gap-2 mb-2'>
                <div className='h-[18px] text-white w-[18px] p-2 flex items-center justify-center bg-theme-color border'>✓</div>
                <h1 className='font-bold text-[20px]/[25px]'>Quality</h1>
              </div>
              <p className='ml-7 font-semibold text-[16px]/[25px]'>Control the quality of your products.</p>
            </div>

          </div>

        </div>
      </div>

      {/* Image content */}
      <div className="flex justify-center order-1 md:order-2">
        <div className="bg-white md:max-w-[527px] max-w-xl">
          <img
            src={assets.Inventry_BG}
            alt="Empowering businesses"
            className="w-full h-auto rounded-xl"
          />
        </div>
      </div>
    </div>
  )
}

export default InventryManufacturing
