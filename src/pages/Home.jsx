import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../Components/Hero'
import { assets } from '../assets/assets'
import Sales from '../Components/Sales'
import Healthtech from '../Components/Healthtech'
import Edtech from '../Components/Edtech'
import Finance from '../Components/Finance'
import Martech from '../Components/Martech'
import HumanResource from '../Components/HumanResource'
import InventryManufacturing from '../Components/InventryManufacturing'
import Frontend from '../Components/Frontend'
import Backend from '../Components/Backend'
import Framework from '../Components/Framework'
import Database from '../Components/Database'
import TestimonialCard from '../Components/TestimonialCard'
import TestimonialsCarousel from '../Components/TestimonialsCarousel'
import { mockRootProps } from './testimonialsMockData'



const Home = () => {
  const [experties, setExperties] = useState('Sales')
  const [tech, setTech] = useState('Frontend')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.firstChild.offsetWidth; // ek card ki width
      const gap = 20; // approx gap (Tailwind `gap-5` = 20px)
      const scrollAmount = (cardWidth + gap) * 2; // 2 cards ek sath
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const nextSlide = () => {
    if (!isTransitioning && currentIndex < services.length - 3) {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev + 1);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  const prevSlide = () => {
    if (!isTransitioning && currentIndex > 0) {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev - 1);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  const handleMouseMove = (e) => {
    const screenWidth = window.innerWidth;
    const mouseX = e.clientX;
    const leftThreshold = screenWidth * 0.2; // Left 20% of screen
    const rightThreshold = screenWidth * 0.8; // Right 20% of screen
    
    if (mouseX < leftThreshold) {
      prevSlide();
    } else if (mouseX > rightThreshold) {
      nextSlide();
    }
  };

  const services = [
    {
      icon: assets.code,
      title: 'Custom Software Development',
      desc: 'Tailored software solutions built from scratch to meet your unique business requirements and scale with your growth.',
      points: ['Enterprise Applications', 'API Development & Integration', 'Database Architecture'],
      btn: 'Learn More',
      arrow: assets.arrow_icon
    },
    {
      icon: assets.webDev,
      title: 'Web Development',
      desc: 'Modern, responsive websites and web applications that deliver exceptional user experiences across all devices.',
      points: ['React & Next.js Development', 'E-commerce Solutions', 'Progressive Web Apps'],
      btn: 'View Projects',
      arrow: assets.arrow_icon
    },
    {
      icon: assets.mobile,
      title: 'Mobile App Development',
      desc: 'Native and cross-platform mobile applications that engage users and drive business results on iOS and Android.',
      points: ['iOS & Android Native', 'React Native & Flutter', 'App Store Optimization'],
      btn: 'Get Started',
      arrow: assets.arrow_icon
    },
    {
      icon: assets.code,
      title: 'Service Title 4',
      desc: 'Add your service description here. This will be a detailed explanation of what this service offers to clients.',
      points: ['Feature Point 1', 'Feature Point 2', 'Feature Point 3'],
      btn: 'Learn More',
      arrow: assets.arrow_icon
    },
    {
      icon: assets.webDev,
      title: 'Service Title 5',
      desc: 'Add your service description here. This will be a detailed explanation of what this service offers to clients.',
      points: ['Feature Point 1', 'Feature Point 2', 'Feature Point 3'],
      btn: 'Explore',
      arrow: assets.arrow_icon
    },
  ]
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

  const client = [
    { img: assets.Bollco, alt: "Bollco" },
    { img: assets.Greysell, alt: "Greysell" },
    { img: assets.Merezer, alt: "Merezer" },
    { img: assets.Rising, alt: "Rising" },
    { img: assets.Fotoart, alt: "Fotoart" },
    { img: assets.Dygo, alt: "Dygo" },

  ]

  return (
    <div>
      <Hero />
      <section id="about" className="background-img py-8 flex gap-5 lg:gap-0 flex-col lg:flex-row justify-center items-center scroll-mt-[75px]">
        {/* left about sec */}
        <div className="w-full lg:w-[40%] flex justify-center">
          <img
            className="w-full max-w-[573px] mx-auto lg:ml-5"
            src={assets.About_pic}
            alt="about-pic"
          />
        </div>

        {/* right about sec */}
        <div className="w-full lg:w-[40%] flex flex-col gap-5 items-start px-4 md:px-0">
          <p className="text-[18px] md:text-[20px] font-semibold text-gradient">
            About TechFleek Technologies
          </p>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold">
            TechFleek is a technology firm specializing in building modern digital
            solutions.
          </h1>

          <p className="text-[16px]/[26px] md:text-[18px]/[28px] lg:text-[20px]/[32px]  lg:px-1">
            We're more than just developers, with 10+ years of experience, helped
            dozens of entrepreneurs to solve below listed challenges & delivered
            successful products. It's not just about building a product—it's about
            seamlessly integrating your go-to-market strategy from the start.
          </p>

          <Link to='/about' className="pl-2 md:pl-3 py-.5 bg-theme-color shadow-lg rounded-[15px] flex items-center gap-6 md:gap-0">
            <p className="text-lg md:text-xl font-normal text-white">
              Know More
            </p>
            <span className="h-10 w-10 rounded-full flex items-center justify-center">
              <img className="h-4 w-4" src={assets.arrow_icon} alt="arrow" />
            </span>
          </Link>
        </div>
      </section>

      <section id="services" className="background-img flex flex-col items-center gap-8 py-12 md:py-16 px-4 scroll-mt-[75px] min-h-screen" onMouseMove={handleMouseMove}>
        {/* heading */}
        <div className="flex flex-col items-center gap-3 max-w-[1200px]">
          <p className="text-[18px] md:text-[20px] font-semibold text-gradient">
            TechFleek Services
          </p>
          <h1 className="text-[32px] md:text-[40px] lg:text-[48px] font-semibold text-center leading-tight">
            Transforming Ideas Into Digital Reality
          </h1>
          <p className="text-center text-[16px] md:text-[18px] leading-relaxed w-full md:w-[90%] lg:w-[80%] max-w-[900px]">
            We deliver cutting-edge software solutions that drive business growth,
            enhance user experiences, and keep you ahead of the competition.
          </p>
        </div>

        {/* cards carousel */}
        <div className="w-full max-w-[1100px] mx-auto px-4 flex-1 flex items-center">
          <div className="relative w-full overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${currentIndex * 33.333}%)`,
                width: `${services.length * 33.333}%`
              }}
            >
              {services.map((service, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 px-2 lg:px-3"
                  style={{ width: `${100 / services.length}%` }}
                >
                  <div className="flex flex-col items-start w-full h-auto md:h-[528px] p-4 lg:p-6 hover:bg-gradient-to-b from-[#fff] to-[#98C85A] duration-150 cursor-pointer rounded-2xl border border-[#E1E1E1] hover:shadow-4xl bg-white">
                    <div className="p-4 h-[72px] w-[72px] flex justify-center items-center rounded-xl bg-gradient-to-br from-[#98C85A] to-[#000000] mb-6">
                      <img className="w-[32px] h-[32px]" src={service.icon} alt="" />
                    </div>

                    <h1 className="font-bold text-[22px] lg:text-[22px] leading-tight mb-4">{service.title}</h1>
                    <p className="text-[15px]/[24px] lg:text-[16px]/[26px] mb-6">{service.desc}</p>

                    <div className="space-y-4 mb-5">
                      {service.points.map((pt, i) => (
                        <span key={i} className="flex items-center gap-2.5">
                          <img src={assets.tick} alt="" className="w-5 h-5 flex-shrink-0" />
                          <p className='text-[14px]/[20px]'>{pt}</p>
                        </span>
                      ))}
                    </div>

                    <Link to='/#services' className="flex gap-2 items-center text-white py-2.5 px-7 bg-theme-color rounded-lg text-[15px] hover:opacity-90 transition-opacity mt-auto -mt-3">
                      {service.btn}
                      <img src={service.arrow} alt="" className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation indicators */}
        <div className="flex gap-2 mt-4">
          {Array.from({ length: services.length - 2 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                currentIndex === idx ? 'bg-theme-color' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </section>

      <section className='flex flex-col py-8'>

        <div className='flex flex-col justify-center items-center gap-2'>
          <p className='text-[18px] md:text-[20px] font-semibold text-gradient' >See What Technology TechFleek Uses </p>
          <h1 className='text-2xl md:text-3xl font-semibold'>Tech Stack</h1>
          <p className='text-center text-[16px]/[26px] lg:text-[18px]/[28px] w-full md:w-[70%]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,</p>
        </div>

        <div className='mt-8 flex gap-20 items-center justify-center '>
          <div className='flex flex-col gap-5 flex-wrap' >
            <div 
              onMouseEnter={() => setTech('Frontend')} 
              onClick={() => setTech('Frontend')}
              className={`${tech === 'Frontend' ? 'shadow-c ring-1 ring-[#98C85A] bg-[#F6FCEB]' : 'bg-white'} border p-4 w-115 md:w-[500px] md:h-[120px] rounded-xl border-[#E1E1E1] hover:shadow-c hover:bg-white hover:scale-103 duration-200 ease-in-out cursor-pointer`}
            >
              <h1 className='font-bold text-base'>Frontend</h1>
              <p className='text-[16px]/[24px]' >Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt </p>
            </div>

            <div 
              onMouseEnter={() => setTech('Backend')} 
              onClick={() => setTech('Backend')}
              className={`${tech === 'Backend' ? 'shadow-c ring-1 ring-[#98C85A] bg-[#F6FCEB]' : 'bg-white'} border p-4 w-115 md:w-[500px] md:h-[120px] rounded-xl border-[#E1E1E1] hover:shadow-c hover:bg-white hover:scale-103 duration-200 ease-in-out cursor-pointer`}
            >
              <h1 className='font-bold text-base'>Backend</h1>
              <p className='text-[16px]/[24px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt </p>
            </div>

            <div 
              onMouseEnter={() => setTech('Framework')} 
              onClick={() => setTech('Framework')}
              className={`${tech === 'Framework' ? 'shadow-c ring-1 ring-[#98C85A] bg-[#F6FCEB]' : 'bg-white'} border p-4 w-115 md:w-[500px] md:h-[120px] rounded-xl border-[#E1E1E1] hover:shadow-c hover:bg-white hover:scale-103 duration-200 ease-in-out cursor-pointer`}
            >
              <h1 className='font-bold text-base'>Framework</h1>
              <p className='text-[16px]/[24px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt </p>
            </div>

            <div 
              onMouseEnter={() => setTech('Databases')} 
              onClick={() => setTech('Databases')}
              className={`${tech === 'Databases' ? 'shadow-c ring-1 ring-[#98C85A] bg-[#F6FCEB]' : 'bg-white'} border p-4 w-115 md:w-[500px] md:h-[120px] rounded-xl border-[#E1E1E1] hover:shadow-c hover:bg-white hover:scale-103 duration-200 ease-in-out cursor-pointer`}
            >
              <h1 className='font-bold text-base'>Databases</h1>
              <p className='text-[16px]/[24px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt </p>
            </div>
          </div>
          {tech === "Frontend" && <Frontend />}
          {tech === "Backend" && <Backend />}
          {tech === "Framework" && <Framework />}
          {tech === "Databases" && <Database />}
        </div>



      </section>

      <section className="background-img w-full px-4 md:px-16 py-8 bg-white">
        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-gradient font-semibold text-[18px] md:text-[20px] md:text-base">
            Our expertise spans all industries
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0D172A] mt-2">
            Our Industry Experties
          </h2>
          <p className=" mt-3 text-sm md:text-[18px]/[32px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
            minim veniam,
          </p>
        </div>

        {/* Tabs */}
        <div
          className="mt-6 mx-auto max-w-full md:max-w-[1100px] h-auto border pl-22 md:pl-1 p-1 flex justify-center gap- lg:justify-center rounded-full overflow-x-auto"
        >
          {/* Active tab */}
          <button
            onClick={() => setExperties('Sales')}
            className={
              experties === 'Sales'
                ? 'shadow-4xl bg-theme-color px-4 md:px-6 py-2 text-sm md:text-[20px]/[28px] rounded-full text-white font-semibold'
                : 'px-4 md:px-6 py-2 text-sm md:text-[20px]/[28px] rounded-full text-gray-700 font-semibold'
            }
          >
            Sales
          </button>

          <button
            onClick={() => setExperties('Healthtech')}
            className={
              experties === 'Healthtech'
                ? 'shadow-4xl bg-theme-color px-3 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-white font-semibold'
                : 'px-3 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-gray-700 font-semibold'
            }
          >
            Healthtech
          </button>

          <button
            onClick={() => setExperties('Edtech')}
            className={
              experties === 'Edtech'
                ? 'shadow-4xl bg-theme-color px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-white font-semibold'
                : 'px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-gray-700 font-semibold'
            }
          >
            Edtech
          </button>

          <button
            onClick={() => setExperties('Finance')}
            className={
              experties === 'Finance'
                ? 'shadow-4xl bg-theme-color px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-white font-semibold'
                : 'px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-gray-700 font-semibold'
            }
          >
            Finance
          </button>

          <button
            onClick={() => setExperties('Martech')}
            className={
              experties === 'Martech'
                ? 'shadow-4xl bg-theme-color px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-white font-semibold'
                : 'px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-gray-700 font-semibold'
            }
          >
            Martech
          </button>

          <button
            onClick={() => setExperties('HR')}
            className={
              experties === 'HR'
                ? 'shadow-4xl bg-theme-color px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-white font-semibold'
                : 'px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-gray-700 font-semibold'
            }
          >
            Human Resource
          </button>

          <button
            onClick={() => setExperties('Inventry')}
            className={
              experties === 'Inventry'
                ? 'shadow-4xl bg-theme-color px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-white font-semibold'
                : 'px-4 md:px-5 py-2 text-sm md:text-[20px]/[28px] rounded-full text-gray-700 font-semibold'
            }
          >
            Inventry Manufacturing
          </button>

        </div>

        {/* Content */}
        <div>
          {experties === "Sales" && <Sales />}
          {experties === "Healthtech" && <Healthtech />}
          {experties === "Edtech" && <Edtech />}
          {experties === "Finance" && <Finance />}
          {experties === "Martech" && <Martech />}
          {experties === "HR" && <HumanResource />}
          {experties === "Inventry" && <InventryManufacturing />}
        </div>


      </section>

      <section className="py-8 bg-white">
        {/* Heading */}
        <div className="text-center mb-8">
          <h4 className="text-green-700 text-gradient font-semibold text-[18px]">Our Clients Over the Years</h4>
          <h2 className="text-xl md:text-2xl font-bold text-black">Our Clients</h2>
        </div>

        {/* Clients Logos */}
        <div ref={scrollRef} className="flex items-center justify-center gap-5 md:gap-10 overflow-x-auto px-4 md:px-20 max-w-lg md:max-w-full mx-auto snap-x snap-mandatory scrollbar-hide" >
          {/* Card 1 */}
          <div className="ml-257 md:ml-0 min-w-[50%] md:min-w-[172px] rounded-lg shadow-md w-40 md:w-[172px] h-27 md:h-[96px] flex items-center justify-center bg-gradient-to-bl from-[#FEF9C3]  to-[#FFD700]">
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
            <img src={client[3].img} alt={client[3].alt} className="h-[75px] w-[118px]object-contain" />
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

      <section id="casestudies" className="background-img text-center py-8 px-5 bg-white bg-[url('../../assets/background.png')] bg-cover bg-center scroll-mt-[75px]">
        {/* Green Text */}
        <span className="text-gradient font-semibold text-base block">
          Our Portfolio
        </span>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-black leading-snug mb-3">
          Case Studies
        </h2>

        {/* Subtitle */}
        <p className="text-sm md:text-base text-gray-600 max-w-[650px] mx-auto mb-10 whitespace-nowrap">
          Explore our recent software projects and see how we've helped companies transform their digital presence
        </p>



        {/* Case Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6 justify-items-center px-2 sm:px-10 md:px-16 lg:px-20">

          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-md hover:shadow-c transition-transform duration-200 ease-in-out overflow-hidden w-[389px] h-[453px]">
            <div className="bg-gray-100 flex justify-center items-center h-[280px]">
              <img src={assets.CaseStudy1} alt="Analytics SaaS Platform" className="w-full h-full object-cover" />
            </div>
            <div className="p-5 text-left h-[173px] flex flex-col justify-between">
              <h3 className="text-lg font-medium mb-2 text-black">Analytics SaaS Platform</h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Complete dashboard redesign for a data analytics company, improving
                user engagement by 40%.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-md hover:shadow-c transition-transform duration-200 ease-in-out overflow-hidden w-[389px] h-[453px]">
            <div className="bg-gray-100 flex justify-center items-center h-[280px]">
              <img src={assets.CaseStudy1} alt="FinTech Mobile App" className="w-full h-full object-cover" />
            </div>
            <div className="p-5 text-left h-[173px] flex flex-col justify-between">
              <h3 className="text-lg font-medium mb-2 text-black">FinTech Mobile App</h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                End-to-end mobile application design and development for a financial
                services startup.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-md hover:shadow-c transition-transform duration-200 ease-in-out overflow-hidden w-[389px] h-[453px]">
            <div className="bg-gray-100 flex justify-center items-center h-[280px]">
              <img src={assets.CaseStudy1} alt="E-Commerce Platform" className="w-full h-full object-cover" />
            </div>
            <div className="p-5 text-left h-[173px] flex flex-col justify-between">
              <h3 className="text-lg font-medium mb-2 text-black">E-Commerce Platform</h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Custom web application development for a growing e-commerce business
                with advanced features.
              </p>
            </div>
          </div>
        </div>

        {/* See More Projects Button */}
        <div className="flex justify-center mt-8">
          <Link to="/casestudy" className="bg-theme-color text-white px-8 py-3 rounded-full font-semibold text-base hover:opacity-90 transition-opacity flex items-center gap-2">
            See More Projects
            <img src={assets.arrow_icon} alt="arrow" className="w-4 h-4" />
          </Link>
        </div>

      </section>

      {/* New Testimonials Section with Carousel using original card design */}
      <TestimonialsCarousel testimonials={mockRootProps.testimonials} />

      <section className='bg-[linear-gradient(120deg,#000000_50%,#98C85A)] h-[320px]'>

        <div className='banner w-[95%] h-[95%] flex flex-col items-center justify-center gap-4 py-5 mx-auto'>
          <h1 className='font-semibold text-white text-[20px] text-center md:text-[40px]'>Let's Build Your Next <span className='text-color'>Software Experience</span></h1>
          <p className='text-[16px]/[24px] md:text-[18px]/[26px] md:w-[617px] text-white text-center'>Ready to transform your ideas into powerful software solutions? Let's discuss your project and create something amazing together.</p>
          <div className='flex gap-6 mt-3'>
            <button className='cursor-pointer text-[14px] md:text-[16px] px-6 md:px-8 py-2.5 md:py-3 bg-theme-color rounded-full text-white'>Start Your Project</button>
            <button className='cursor-pointer text-[14px] md:text-[16px] px-6 md:px-8 py-2.5 md:py-3 border-2 border-white rounded-full text-white'>Schedule a Call</button>
          </div>
        </div>

      </section>

      {/* <section>

        <div className=''>
          <p className='text-gradient font-semibold'>See What Our Clients Say About Us</p>
          <div>
            <img src={assets.Backward_Arrow} alt="backward arrow" />
            <h1>What Our Clients Say About Us</h1>
            <img src={assets.Forward_Arrow} alt="forward arrow" />
          </div>
          <div className='flex gap-5 '>
            <span className='h-2 w-2 bg-black rounded-full'></span>
            <span className='h-2 w-2 bg-black rounded-full'></span>
            <span className='h-2 w-2 bg-black rounded-full'></span>
            <span className='h-2 w-2 bg-black rounded-full'></span>
            <span className='h-2 w-2 bg-black rounded-full'></span>
          </div>
        </div>

      </section> */}

    </div>
  )
}

export default Home
