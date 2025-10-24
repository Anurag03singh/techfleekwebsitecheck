import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className="w-full bg-white ">
      {/* Main Footer */}
      <div className="flex flex-col md:flex-row items-start gap-10 md:gap-6 lg:gap-12 px-10 py-10 md:py-14 lg:py-16 ">

        {/* Logo & About */}
        <div className="flex flex-col gap-5 max-w-lg md:max-w-md lg:max-w-lg items-start">
          <div className="flex items-center ml-4">
            <img src={assets.Techfleek_Logo} alt="logo" className="w-[175px]" />
          </div>
          <p className="text-sm md:text-[16px]/[24px] leading-6 text-gray-700 text-left ml-4">
            Leading the digital transformation revolution with innovative solutions that empower businesses to achieve extraordinary results.
          </p>
          <div className="flex gap-2 ml-4">
            {[
              assets.facebook,
              assets.twitter,
              assets.linkedin,
              assets.IG,
              assets.uTube
            ].map((icon, i) => (
              <div key={i} className="w-10 h-10 rounded-full bg-[#98C85A] flex items-center justify-center">
                <img src={icon} alt="social-icon" className="w-4" />
              </div>
            ))}
          </div>
        </div>

        <div className='flex justfiy-evenly gap-15 md:gap-30 w-full'>

          {/* Products */}
          <div className="flex flex-col gap-3">
            <p className="text-lg font-semibold">Products</p>
            {["Web Development", "Mobile Apps", "Cloud Solution", "Digital Marketing", "Analytics", "Consulting"].map((item, i) => (
              <Link key={i} to="#" className="text-[16px]/[24px] text-black hover:text-[#98C85A] transition">
                {item}
              </Link>
            ))}
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-3">
            <p className="text-lg font-semibold">Resources</p>
            {["Documentation", "API Reference", "Tutorials", "Case Studies", "Blog", "Webinars"].map((item, i) => (
              <Link key={i} to="#" className="text-base text-black hover:text-[#98C85A] transition">
                {item}
              </Link>
            ))}
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3">
            <p className="text-lg font-semibold">Company</p>
            <Link to="/about" className="text-base text-black hover:text-[#98C85A] transition">
              About us
            </Link>
            <Link to="/careers" className="text-base text-black hover:text-[#98C85A] transition">
              Careers
            </Link>
            <Link to="#" className="text-base text-black hover:text-[#98C85A] transition">
              Press
            </Link>
            <Link to="#" className="text-base text-black hover:text-[#98C85A] transition">
              Partners
            </Link>
            <Link to="/contact" className="text-base text-black hover:text-[#98C85A] transition">
              Contact
            </Link>
            <Link to="#" className="text-base text-black hover:text-[#98C85A] transition">
              Support
            </Link>
          </div>

        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3 max-w-sm  mb-2">
          <p className="text-lg font-semibold">Contact</p>
          <div className="flex gap-3 items-start">
            <img src={assets.dial} alt="phone" className="w-5 h-5 mt-1" />
            <p className="text-base text-black">+91 88021 72570</p>
          </div>
          <div className="flex gap-3 items-start">
            <img src={assets.location} alt="location" className="w-5 h-5 mt-1" />
            <p className="text-base text-black">
              O-1106, Officer City - 1, Raj Nagar Extension, Ghaziabad - 201017
            </p>
          </div>
          <div className="flex gap-3 items-start">
            <img src={assets.mail} alt="mail" className="w-5 h-5 mt-1" />
            <p className="text-base text-black">hello@techfleek.com</p>
          </div>
        </div>

      </div>


      {/* Divider */}
      <hr className="border border-gray-300 w-[95%] mx-auto" />

      {/* Lower Footer */}
      <div className="flex flex-col md:flex-row justify-between items-center px-10 py-4 gap-3">
        <p className="text-sm text-gray-700 text-center md:text-left">
          © 2025 Techfleek Technologies Private Limited. All rights reserved.
        </p>
        <p className="text-sm text-gray-700">GST - 09AALCT2786L1ZI</p>
        <div className="flex flex-wrap justify-center md:justify-end gap-5 text-sm">
          {["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"].map((policy, i) => (
            <Link key={i} to="#" className="text-sm text-black hover:text-[#98C85A] transition">
              {policy}
            </Link>
          ))}
        </div>
      </div>
    </div >
  )
}

export default Footer

