import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  const bg = assets.background;
  const heroData = [
    { img: assets.CRM, text: "CRM" },
    { img: assets.EdTech, text: "EdTech" },
    { img: assets.IOT, text: "IOT" },
    { img: assets.Leads, text: "Leads" },
    { img: assets.Blockchain, text: "Blockchain" },
    { img: assets.PointOfSale, text: "Point Of Sale" },
    { img: assets.Logistic, text: "Logistic" },
    { img: assets.Automation, text: "Automation" },
    { img: assets.Website, text: "Website" },
    { img: assets.Schedular, text: "Schedular" },
    { img: assets.Fintech, text: "Fintech" },
    { img: assets.API, text: "API" },
    { img: assets.Ecommerce, text: "Ecommerce" },
    { img: assets.Martech, text: ".Martech" },
    { img: assets.HealthCare, text: "HealthCare" },
    { img: assets.Purchase, text: "Purchase" },
    { img: assets.Inventry, text: "Inventry" },
    { img: assets.Manufacturing, text: "Manufacturing" },
    { img: assets.Sales, text: "React Sales" },
    { img: assets.HR, text: "HR" },
    { img: assets.Analytics, text: "Analytics" },
    { img: assets.Platform, text: "Platform" },
    { img: assets.ThirdParty, text: "ThirdParty" },
    { img: assets.AgentAI, text: "AgentAI" },
    { img: assets.Nestjs, text: "Nestjs" },
  ]

  return (
    <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
      className="px-4 md:px-10 pb-10 pt-30 min-h-[calc(100vh-75px)] flex flex-col md:flex-row items-center justify-between gap-8"
    >
      {/* left section */}
      <div className="order-2 md:order-1 w-full md:w-[48%] flex flex-col gap-6 h-auto mt-0 px-2 md:px-0">
        <p className="text-[18px] md:text-[20px] font-semibold text-gradient ml-8 md:ml-16 lg:ml-20">
          Delivering Excellence with Every Click
        </p>

        <h1 className="text-3xl md:text-5xl lg:text-[56px] leading-none font-bold ml-8 md:ml-16 lg:ml-20">
          We build custom software solutions for startups
        </h1>

        <p className="text-[16px] md:text-[18px] lg:text-[20px] text-gray-600 max-w-[560px] leading-relaxed ml-8 md:ml-16 lg:ml-20">
          Suspendisse potenti. In eget augue egestas, gravida libero eu, luctus ipsum.
          Aliquam non pulvinar ex. Ut ultricies est eget sapien eleifend, non elementum
          nisi sagittis.
        </p>

        <div className="flex flex-wrap gap-4 md:gap-5 ml-8 md:ml-16 lg:ml-20">
          <button className="cursor-pointer px-8 py-3 text-white shadow-3xl rounded-full bg-theme-color">
            Get Started
          </button>

          <button className="cursor-pointer px-8 py-3 border-2 border-[#98C85A] rounded-full">
            See Work
          </button>
        </div>
      </div>

      {/* right section */}
      <div className="order-1 md:order-2 w-full md:w-[39%] grid grid-cols-5 gap-x-2 md:gap-x-3 gap-y-2 md:gap-y-3 items-start content-start -mt-[4px] md:-mt-[6px] -ml-4 md:-ml-8 lg:-ml-12">
        {
          heroData.map((item, index) => (
            <div key={index} className="rounded-xl shadow-sm bg-white flex flex-col items-center justify-center gap-0.5 h-[70px] md:h-[78px] w-[70px] md:w-[78px] border border-[#E5E5E5]">
              <img className="h-[28px] md:h-[30px] object-contain" src={item.img} alt="" />
              <p className="font-semibold text-[10px] md:text-[11px] text-[#111]">{item.text}</p>
            </div>
          ))
        }
      </div>
    </div>

  )
}

export default Hero
