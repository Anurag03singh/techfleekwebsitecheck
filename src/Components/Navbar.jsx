import React, { useEffect, useState } from 'react'
import { assets } from "../assets/assets"
import { Link } from 'react-router-dom'

const Navbar = () => {

  const [menu, setMenu] = useState('');
  const [extend, setExtend] = useState(false);

  // NEW: detect scroll
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    if (extend) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [extend]);

  return (
    <>
      <div className={`px-10 h-[75px] flex justify-between items-center 
        fixed top-0 left-0 w-full z-50 bg-white transition-shadow duration-300 
        ${scrolled ? 'shadow-md' : ''}`}>
        <div className='flex items-center'>
          <Link to='/'><img onClick={() => setMenu('home')} className={menu === 'home' ? 'w-[175px]' : 'w-[175px]'} src={assets.Techfleek_Logo} alt="" /></Link>
        </div>
        <ul className="hidden md:flex gap-6 lg:gap-10 font-semibold items-center">
          <li><Link onClick={() => setMenu('about')} className={menu === 'about' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent' : ''} to='/#about' >About us</Link></li>
          <li><Link onClick={() => setMenu('service')} className={menu === 'service' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent' : ''} to='/#services' >Services</Link></li>
          <li><Link onClick={() => setMenu('casestudy')} className={menu === 'casestudy' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent' : ''} to='/#casestudies' >Case Study</Link></li>
          <li><Link onClick={() => setMenu('dataservices')} className={menu === 'dataservices' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent' : ''} to='/dataservices' >Data Services</Link></li>
          <li><Link onClick={() => setMenu('enquire')} className={menu === 'enquire' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent' : ''} to='/enquire' >Enquire</Link></li>
        </ul>

        <Link to='/contact' className="hidden sm:flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 bg-[#98C85A] rounded-xl hover:opacity-90 transition-opacity">
          <p className='text-white text-sm md:text-base whitespace-nowrap font-medium'>Request a call back</p>
          <img className='w-[14px] h-[14px] md:w-[16px] md:h-[16px]' src={assets.arrow_icon} alt="arrow" />
        </Link>
        <img onClick={() => setExtend(true)} className='lg:hidden h-12' src={assets.toggle} alt="" />
      </div>

      {/* toggle bar */}
      <div className={extend ? "block lg:hidden fixed flex flex-col pt-8 pb-10 px-3 bg-white h-[100%] border w-[40%] absolute right-0 z-50 top-0" : "hidden"}>
        <img onClick={() => setExtend(false)} className='ml-2 w-5' src={assets.Forward_Arrow} alt="" />

        <div className='h-[100%] flex flex-col justify-between'>
          <ul className="mt-15 mx-2 flex flex-col gap-10 font-semibold">
            <li><Link onClick={() => setMenu('about')} className={menu === 'about' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent text-xl' : 'text-xl'} to='/#about' >About us</Link></li>

            <li><Link onClick={() => setMenu('service')} className={menu === 'service' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent text-xl' : 'text-xl'} to='/#services' >Services</Link></li>

            <li><Link onClick={() => setMenu('casestudy')} className={menu === 'casestudy' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent text-xl' : 'text-xl'} to='/#casestudies' >Case Study</Link></li>



            <li><Link onClick={() => setMenu('dataservices')} className={menu === 'dataservices' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent text-xl' : 'text-xl'} to='/dataservices' >Data Services</Link></li>

            <li><Link onClick={() => setMenu('enquire')} className={menu === 'enquire' ? 'bg-gradient-to-r from-[#98C85A] to-[#000000] bg-clip-text text-transparent text-xl' : 'text-xl'} to='/enquire' >Enquire</Link></li>

          </ul>
          <Link to='/contact' className="flex items-center gap-2 pl-3 pr-2 py-2 bg-[#98C85A] rounded-xl w-fit">
            <p className='text-white text-sm'>Request a call</p>
            <img className='w-[14px] h-[14px]' src={assets.arrow_icon} alt="arrow" />
          </Link>
        </div>

      </div>
    </>
  )
}

export default Navbar
