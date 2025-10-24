import { useState } from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
import WhyUXDesign from '../Components/WhyUXDesign'
import ProductCTA from '../Components/ProductCTA'
import PricingSection from '../Components/PricingSection'
import PricingCards from '../Components/PricingCards'
import TestimonialsCarousel from '../Components/TestimonialsCarousel'
import { mockRootProps } from './testimonialsMockData'

const Services = () => {
  const [activeTab, setActiveTab] = useState('interaction-design')

  const tabs = [
    { id: 'interaction-design', label: 'Interaction Design' },
    { id: 'human-centered', label: 'Human-Centered Design' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative flex items-center justify-center text-white w-full overflow-hidden"
        style={{
          height: '320px',
          backgroundImage: `url(${assets.Group347})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Background overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        
        {/* Content Container */}
        <div className="relative z-10 text-center flex flex-col items-center justify-center max-w-4xl px-4">
          <h1 className="font-extrabold text-white mb-4 text-4xl md:text-5xl lg:text-6xl">
            Our Services
          </h1>
          
          <p className="text-white font-medium text-center text-base md:text-lg max-w-3xl">
            Comprehensive digital solutions tailored to transform your business and drive growth through innovative technology
          </p>
        </div>
        
        {/* Breadcrumb */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white flex items-center text-sm">
          <Link to="/" className="hover:text-[#98C85A] transition">Home</Link>
          <span className="mx-2">&gt;</span>
          <span>Services</span>
        </div>
      </section>

      {/* We Design Experiences Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <p 
              className="font-bold text-[20px] leading-[20px] mb-4"
              style={{
                fontFamily: "'Red Hat Display', sans-serif",
                letterSpacing: '0.1px',
                background: 'linear-gradient(90deg, #98C85A 0%, #000000 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              WE DESIGN EXPERIENCES
            </p>
            <h2 
              className="font-bold text-[32px] leading-[37px] text-center text-black"
              style={{
                fontFamily: "'Red Hat Display', sans-serif",
                letterSpacing: '2px'
              }}
            >
              What is UI/UX Design?
            </h2>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left Side - Content */}
            <div className="space-y-8">
              {/* Tab Buttons */}
              <div className="border border-[#98C85A] rounded-[40px] p-2 flex items-center justify-between max-w-[376px]">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-4 rounded-full text-[16px] leading-[20px] transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-[#98C85A] text-white font-bold shadow-[0px_4px_18.7px_rgba(0,0,0,0.44)]'
                        : 'text-black font-normal'
                    }`}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Description */}
              <p 
                className="text-[16px] leading-[26px] text-black max-w-[587px]"
                style={{
                  fontFamily: "'Red Hat Display', sans-serif",
                  letterSpacing: '2px'
                }}
              >
                We help ambitious businesses like yours improve conversions, reduce churn, and elevate customer satisfaction by crafting intuitive interfaces, optimizing user flows, and building products people love to use. Book a call to discuss your goals.
              </p>

              {/* Check Items */}
              <div className="space-y-6 max-w-[551px]">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                    <img src={assets.tick} alt="check" className="w-6 h-6" />
                  </div>
                  <p 
                    className="text-[14px] leading-[20px] text-black"
                    style={{
                      fontFamily: "'Red Hat Display', sans-serif",
                      letterSpacing: '2px'
                    }}
                  >
                    We provide a revolutionary level of transparency into our design process—from stakeholder interviews and analytics audits to user research, wireframes.
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                    <img src={assets.tick} alt="check" className="w-6 h-6" />
                  </div>
                  <p 
                    className="text-[14px] leading-[19px] text-black"
                    style={{
                      fontFamily: "'Red Hat Display', sans-serif",
                      letterSpacing: '2px'
                    }}
                  >
                    Want to test our process before a larger engagement? Start with a UX audit, a rapid prototype, or a 2-week design sprint.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="flex justify-center lg:justify-end">
              <div 
                className="w-full max-w-[558px] h-[317px] rounded-tr-[25px] shadow-[0px_1px_27.9px_8px_rgba(0,0,0,0.05)]"
                style={{
                  backgroundImage: `url(${assets.Rectangle86})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why UI/UX Design Section */}
      <WhyUXDesign />

      {/* Product CTA Section - Overlapping */}
      <ProductCTA />

      {/* Pricing Section */}
      <PricingSection />

      {/* Pricing Cards */}
      <PricingCards />

      {/* Testimonials Section */}
      <TestimonialsCarousel testimonials={mockRootProps.testimonials} />
    </div>
  )
}

export default Services