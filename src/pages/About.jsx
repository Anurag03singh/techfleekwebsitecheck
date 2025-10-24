import { assets } from '../assets/assets'
import { useRef } from 'react'
import WhyChooseUs from '../Components/WhyChooseUs'
import AboutTeamSection from '../Components/AboutTeamSection'
import PortfolioCard from '../Components/PortfolioCard'
import TestimonialsCarousel from '../Components/TestimonialsCarousel'
import { mockRootProps } from '../Components/aboutTeamMockData'
import { mockRootProps as testimonialsMockData } from './testimonialsMockData'

const About = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.firstChild.offsetWidth;
      const gap = 20;
      const scrollAmount = (cardWidth + gap) * 2;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const client = [
    { img: assets.Bollco, alt: "Bollco" },
    { img: assets.Greysell, alt: "Greysell" },
    { img: assets.Merezer, alt: "Merezer" },
    { img: assets.Rising, alt: "Rising" },
    { img: assets.Fotoart, alt: "Fotoart" },
    { img: assets.Dygo, alt: "Dygo" },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-white w-full overflow-hidden bg-gradient-to-r from-[#98C85A] to-black"
        style={{
          height: '256px',
          backgroundImage: `url(${assets.Group34})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Main Content Container - Perfectly Centered */}
        <div className="flex flex-col items-center justify-center text-center w-full h-full px-4">
          {/* ABOUT US Title */}
          <h1
            className="mb-4"
            style={{
              fontFamily: 'Red Hat Display',
              fontWeight: 800,
              fontSize: '48px',
              lineHeight: '56px',
              letterSpacing: '0.1px',
              color: '#FFFFFF'
            }}
          >
            ABOUT US
          </h1>

          {/* Subtitle */}
          <p
            className="max-w-2xl mx-auto"
            style={{
              fontFamily: 'Red Hat Display',
              fontWeight: 500,
              fontSize: '16px',
              lineHeight: '22px',
              letterSpacing: '2px',
              color: '#FFFFFF'
            }}
          >
            From intuitive UI/UX design to robust software solutions to seamless website development
          </p>

          {/* Breadcrumb - Integrated in the flow */}
          <div className="flex items-center space-x-2 mt-6">
            {/* Home */}
            <span
              style={{
                fontFamily: 'Red Hat Display',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '20px',
                letterSpacing: '1px',
                color: '#FFFFFF',
                opacity: 0.8
              }}
            >
              Home
            </span>

            {/* Separator */}
            <div className="w-1 h-1 bg-white rounded-full opacity-60" />

            {/* About */}
            <span
              style={{
                fontFamily: 'Red Hat Display',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '20px',
                letterSpacing: '1px',
                color: '#FFFFFF'
              }}
            >
              About
            </span>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Overlapping Circles */}
            <div className="relative flex justify-center items-center">
              {/* Large Circle - Ellipse 25 */}
              <div className="relative" style={{ width: '472px', height: '472px' }}>
                <img
                  src={assets.Ellipse25}
                  alt="Digital Solutions Illustration"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Small Circle - Ellipse 2 (Overlapping) */}
              <div
                className="absolute bottom-8 right-8 rounded-full flex items-center justify-center shadow-2xl"
                style={{
                  width: '140px',
                  height: '140px',
                  background: 'linear-gradient(180deg, #98C85A 0%, #000000 100%)'
                }}
              >
                <img
                  src={assets.Ellipse2}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover rounded-full"
                />
                <div className="relative flex flex-col items-center justify-center text-center text-white w-full h-full z-10">
                  <div className="text-3xl font-bold mb-1">10+</div>
                  <div className="text-xs font-semibold leading-tight">Years of<br />Experience</div>
                </div>
              </div>
            </div>

            {/* Right side - Content */}
            <div>
              <p
                className="mb-3 flex items-center"
                style={{
                  width: '158px',
                  height: '20px',
                  fontFamily: 'Red Hat Display',
                  fontStyle: 'normal',
                  fontWeight: 700,
                  fontSize: '24px',
                  lineHeight: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  letterSpacing: '0.1px',
                  background: 'linear-gradient(90deg, #98C85A 0%, #000000 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                WHO WE ARE
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-gray-900">
                We're on a Mission to Change Your View of Building Modern Digital Solutions.
              </h2>

              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                TechFleek is a values-driven software and website development company dedicated to empowering businesses with modern digital solutions.
              </p>

              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                We're more than just developers, with 10+ years of experience, helped dozens of entrepreneurs to solve below listed challenges & delivered successful products. It's not just about building a product—it's about seamlessly integrating your go-to-market strategy from the start.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Complete Redesign */}
      <section className="py-16 px-4 bg-white">
        <WhyChooseUs />
      </section>

      {/* Team Section */}
      <div className="mt-[-120px]">
        <AboutTeamSection teamMembers={mockRootProps.teamMembers} />
      </div>

      {/* Case Studies Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-[1247px] mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#98C85A] font-semibold mb-2 text-lg">Our Portfolio</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Case Studies</h2>
            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              Explore our recent software projects and see how we've helped companies transform their digital presence
            </p>
          </div>

          {/* Portfolio Cards Grid */}
          <div className="flex flex-wrap justify-center gap-[39px] mb-12">
            <PortfolioCard
              image="https://images.unsplash.com/photo-1708192548343-6359167a3efe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlY2hub2xvZ3klMjBkYXNoYm9hcmQlMjBjb3Jwb3JhdGV8ZW58MHwwfHxibHVlfDE3NjEyMTI0MTV8MA&ixlib=rb-4.1.0&q=85"
              imageAlt="Business merger platform - Vishal Tiwari on Unsplash"
              title="MergerDomo"
              description="Custom Wallpaper Platform with AI-Powered Design Tools"
              category="UI/UX Design"
              featured={true}
            />
            <PortfolioCard
              image="https://images.unsplash.com/photo-1758613656356-b3d9030a9ff8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGNhbWVyYSUyMHN0dWRpbyUyMGNyZWF0aXZlfGVufDB8MHx8fDE3NjEyMTI0MTV8MA&ixlib=rb-4.1.0&q=85"
              imageAlt="Photography production studio - Vitaly Gariev on Unsplash"
              title="FOTOART Production"
              description="Enterprise Customer Relationship Management System"
              category="Enterprise Systems"
              featured={false}
            />
            <PortfolioCard
              image="https://images.unsplash.com/photo-1648134859182-98df6e93ef58?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw3fHxhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBkYXRhJTIwY2hhcnRzfGVufDB8MHx8Ymx1ZXwxNzYxMjEyNDE1fDA&ixlib=rb-4.1.0&q=85"
              imageAlt="Analytics dashboard - Team Nocoloco on Unsplash"
              title="Ucom Entertainment"
              description="Real-time Analytics SaaS Platform for Business Intelligence"
              category="Saas Platform"
              featured={false}
            />
          </div>

          {/* Load More Button */}
          <div className="flex justify-center">
            <button
              className="w-[182px] h-[48px] bg-[#98C85A] rounded-[8px] text-white text-[16px] leading-[24px] font-semibold hover:bg-[#87b74a] transition-colors duration-200"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Load More
            </button>
          </div>
        </div>
      </section>

      {/* Our Clients Section - Copied from Home page */}
      <section className="py-8 bg-white">
        {/* Heading */}
        <div className="text-center mb-8">
          <h4 className="text-green-700 text-gradient font-semibold text-[18px]">Our Clients Over the Years</h4>
          <h2 className="text-xl md:text-2xl font-bold text-black">Our Clients</h2>
        </div>

        {/* Clients Logos */}
        <div ref={scrollRef} className="flex items-center justify-center gap-5 md:gap-10 overflow-x-auto px-4 md:px-20 max-w-lg md:max-w-full mx-auto snap-x snap-mandatory scrollbar-hide">
          {/* Card 1 */}
          <div className="ml-257 md:ml-0 min-w-[50%] md:min-w-[172px] rounded-lg shadow-md w-40 md:w-[172px] h-27 md:h-[96px] flex items-center justify-center bg-gradient-to-bl from-[#FEF9C3] to-[#FFD700]">
            <img src={client[0].img} alt={client[0].alt} className="h-[28px] w-[91px] object-contain" />
          </div>

          {/* Card 2 */}
          <div className="min-w-[50%] md:min-w-[172px] rounded-lg shadow-md w-40 md:w-[200px] h-27 md:h-[96px] flex items-center justify-center bg-[linear-gradient(to_left_bottom,#808080_2%,#00C896F2_40%)]">
            <img src={client[1].img} alt={client[1].alt} className="h-[33px] w-[101px] object-contain" />
          </div>

          {/* Card 3 */}
          <div className="min-w-[50%] md:min-w-[172px] rounded-lg shadow-md w-40 md:w-[200px] h-27 md:h-[96px] flex items-center justify-center bg-[linear-gradient(to_left_bottom,#808080_2%,#000000_50%)]">
            <img src={client[2].img} alt={client[2].alt} className="h-[33px] w-[168px] object-contain" />
          </div>

          {/* Card 4 */}
          <div className="min-w-[50%] md:min-w-[172px] rounded-lg shadow-md w-40 md:w-[200px] h-27 md:h-[96px] flex items-center justify-center bg-[linear-gradient(to_left_bottom,#000000_1%,#98C85A_40%)]">
            <img src={client[3].img} alt={client[3].alt} className="h-[75px] w-[118px] object-contain" />
          </div>

          {/* Card 5 */}
          <div className="min-w-[50%] md:min-w-[172px] rounded-lg shadow-md w-40 md:w-[200px] h-27 md:h-[96px] flex items-center justify-center bg-[linear-gradient(to_left_bottom,#808080_2%,#000000_50%)]">
            <img src={client[4].img} alt={client[4].alt} className="h-[54px] w-[114px] object-contain" />
          </div>

          {/* Card 6 */}
          <div className="min-w-[50%] md:min-w-[172px] rounded-lg shadow-md w-40 md:w-[200px] h-27 md:h-[96px] flex items-center justify-center bg-[linear-gradient(to_left_bottom,#FFFFFF_2%,#E5E7EB_40%)]">
            <img src={client[5].img} alt={client[5].alt} className="h-[54px] w-[141px] object-contain" />
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-6 mt-8">
          <button onClick={() => scroll('left')} className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-100 transition">
            <img src={assets.colored_arrow1} alt='' className="w-2 text-green-700" />
          </button>
          <button onClick={() => scroll('right')} className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-100 transition">
            <img src={assets.colored_arrow2} alt='' className="w-2 text-green-700" />
          </button>
        </div>
      </section>


      {/* What Our Clients Say About Us Section */}
      <TestimonialsCarousel testimonials={testimonialsMockData.testimonials} />
    </div>
  )
}

export default About