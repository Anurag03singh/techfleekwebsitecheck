import React from 'react'
import { assets } from '../assets/assets'

const Sales = () => {
    return (
        <div className="mt-3 flex flex-col md:flex-row md:flex justify-center gap-5 md:gap-20 items-center">

            {/* Text content */}
            <div className='md:w-[581px] h-[434px] order-2 md:order-1' >
                <h3 className="text-xl md:text-2xl font-semibold text-gray-800">
                    Empowering businesses with tailored solutions that deliver measurable results.
                </h3>

                <div className="mt-6 space-y-6">
                    <div>
                        <h4 className="font-bold text-gray-800">CRM System</h4>
                        <p className="text-gray-500 text-sm md:text-base">
                            • Explore our recent software projects and see how we've helped companies transform their digital presence
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800">E-Commerce</h4>
                        <p className="text-gray-500 text-sm md:text-base">
                            • Explore our recent software projects and see how we've helped companies transform their digital presence
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800">Rental Management</h4>
                        <p className="text-gray-500 text-sm md:text-base">
                            • Explore our recent software projects and see how we've helped companies transform their digital presence
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800">POS Solution</h4>
                        <p className="text-gray-500 text-sm md:text-base">
                            • Explore our recent software projects and see how we've helped companies transform their digital presence
                        </p>
                    </div>
                </div>
            </div>

            {/* Image content */}
            <div className="flex justify-center order-1 md:order-2">
                <div className="bg-white md:max-w-[527px] max-w-xl">
                    <img
                        src={assets.Sale}
                        alt="Empowering businesses"
                        className="w-full h-auto rounded-xl"
                    />
                </div>
            </div>
        </div>
    )
}

export default Sales
