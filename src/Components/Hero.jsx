import { assets } from '../assets/assets'

const Hero = () => {
  const bg = assets.background;
  const heroData = [
    { img: assets.CRM, text: "CRM" },
    { img: assets.EdTech, text: "EdTech" },
    { img: assets.IOT, text: "IOT" },
    { img: assets.Leads, text: "Leads" },
    { img: assets.Blockchain, text: "Blockchain" },
    { img: assets.PointOfSale, text: "Point of Sale" },
    { img: assets.Logistic, text: "Logistic" },
    { img: assets.Automation, text: "Automation" },
    { img: assets.Website, text: "Website" },
    { img: assets.Schedular, text: "Scheduler" },
    { img: assets.Fintech, text: "Fintech" },
    { img: assets.API, text: "API" },
    { img: assets.Ecommerce, text: "Ecommerce" },
    { img: assets.Martech, text: "Martech" },
    { img: assets.HealthCare, text: "Healthcare" },
    { img: assets.Purchase, text: "Purchase" },
    { img: assets.Inventry, text: "Inventory" },
    { img: assets.Manufacturing, text: "Manufacturing" },
    { img: assets.Sales, text: "Sales" },
    { img: assets.HR, text: "HR" },
    { img: assets.Analytics, text: "Analytics" },
    { img: assets.Platform, text: "Platform" },
    { img: assets.ThirdParty, text: "Third Party" },
    { img: assets.AgentAI, text: "Agent AI" },
    { img: assets.Nestjs, text: "Nest.js" },
  ]

  return (
    <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
      className="px-4 md:px-10 lg:px-16 pb-10 pt-0 -mt-4 md:-mt-6 lg:-mt-8 min-h-[calc(100vh-75px)] flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10"
    >
      {/* left section */}
      <div className="order-2 md:order-1 w-full md:w-[48%] flex flex-col h-auto mt-0 px-2 md:px-0">
        <p className="text-[18px] md:text-[20px] lg:text-[22px] font-semibold text-gradient ml-2 md:ml-4 lg:ml-5 mb-7 md:mb-9 w-full md:w-[360px]">
          Delivering Excellence with Every Click
        </p>

        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-[64px] leading-tight md:leading-tight lg:leading-tight xl:leading-[1.1] font-bold ml-2 md:ml-4 lg:ml-5 mb-6 md:mb-8 w-full md:w-[592px]">
          We build custom software solutions for startups
        </h1>

        <p className="text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] text-gray-600 leading-relaxed ml-2 md:ml-4 lg:ml-5 mb-8 md:mb-10 w-full md:w-[509.88px]">
          Suspendisse potenti. In eget augue egestas, gravida libero eu, luctus ipsum.
          Aliquam non pulvinar ex. Ut ultricies est eget sapien eleifend, non elementum
          nisi sagittis.
        </p>

        <div className="flex flex-wrap gap-4 md:gap-5 ml-2 md:ml-4 lg:ml-5">
          <button className="cursor-pointer px-6 md:px-8 py-2.5 md:py-3 text-white text-sm md:text-base shadow-3xl rounded-full bg-theme-color hover:opacity-90 transition-opacity">
            Get Started
          </button>

          <button className="cursor-pointer px-6 md:px-8 py-2.5 md:py-3 text-sm md:text-base border-2 border-[#98C85A] rounded-full hover:bg-[#98C85A] hover:text-white transition-colors">
            See Work
          </button>
        </div>
      </div>

      {/* right section - icon grid */}
      <div className="order-1 md:order-2 w-full md:w-[584px] grid grid-cols-5 gap-x-[8px] gap-y-[8px] items-start content-start md:mt-0 ml-auto mr-auto">
        {
          heroData.map((item, index) => (
            <div key={index} className="rounded-xl shadow-sm bg-white flex flex-col items-center justify-center gap-1 w-[107.6px] h-[97px] border border-[#E5E5E5] hover:shadow-md transition-shadow">
              <img className="h-[32px] w-auto object-contain" src={item.img} alt={item.text} />
              <p className="font-semibold text-[11px] text-[#111] text-center leading-tight px-1">{item.text}</p>
            </div>
          ))
        }
      </div>
    </div>

  )
}

export default Hero