import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  const skillsData = [
    { skill: 'UI/UX design', percentage: 90 },
    { skill: 'Frontend Development', percentage: 85 },
    { skill: 'Backend Development', percentage: 80 },
    { skill: 'Website Performance Optimization', percentage: 75 },
    { skill: 'Custom Software Solutions', percentage: 70 }
  ]

  const teamMembers = [
    {
      name: 'Jane Dow',
      position: 'CEO',
      image: assets.Profile_Pic1,
      social: {
        linkedin: '#',
        facebook: '#',
        github: '#',
        email: '#'
      }
    },
    {
      name: 'Jane Dow',
      position: 'CEO',
      image: assets.Profile_Pic2,
      social: {
        linkedin: '#',
        facebook: '#',
        github: '#',
        email: '#'
      }
    },
    {
      name: 'Jane Dow',
      position: 'CEO',
      image: assets.Profile_Pic3,
      social: {
        linkedin: '#',
        facebook: '#',
        github: '#',
        email: '#'
      }
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-[#98C85A] text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            ABOUT US
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
            From Intuitive UI/UX design to robust software solutions to seamless website development
          </p>
          <div className="flex items-center justify-center gap-2 text-lg">
            <span>Home</span>
            <span>></span>
            <span>About</span>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-96 h-96 rounded-full bg-gradient-to-br from-blue-900 via-purple-800 to-cyan-400 flex items-center justify-center relative overflow-hidden">
                {/* Isometric illustration placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700 opacity-80"></div>
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 bg-[#98C85A] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">10+</span>
                  </div>
                  <p className="text-white font-semibold">Years of Experience</p>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-10 left-10 w-8 h-8 bg-cyan-400 rounded opacity-60"></div>
                <div className="absolute bottom-20 right-15 w-6 h-6 bg-purple-300 rounded opacity-60"></div>
                <div className="absolute top-1/2 right-10 w-4 h-4 bg-pink-400 rounded opacity-60"></div>
              </div>
            </div>
            
            <div>
              <p className="text-[#98C85A] font-semibold mb-2 text-lg">WHO WE ARE</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                We're on a Mission to Change Your View of Building Modern Digital Solutions.
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                TechFleek is a values-driven software and website development company dedicated to empowering businesses with modern digital solutions.
              </p>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We're more than just developers, with 10+ years of experience, helped dozens of entrepreneurs to solve below listed challenges & delivered successful products. It's not just about building a product—it's about seamlessly integrating your go-to-market strategy from the start.
              </p>


            </div>
          </div>
        </div>
      </section>

      {/* Value Cards Section */}
      <section className="py-16 px-4 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 - Radical Integrity */}
            <div className="bg-gradient-to-br from-[#98C85A] via-[#7BA048] to-black rounded-xl p-6 text-white relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#98C85A] font-bold text-lg">1</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Radical Integrity</h4>
                  <p className="text-sm opacity-90 leading-relaxed">
                    Our people truly care for our work and for each other.
                  </p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white opacity-10 rounded-full"></div>
            </div>
            
            {/* Card 2 - People First */}
            <div className="bg-gradient-to-br from-black via-gray-800 to-[#98C85A] rounded-xl p-6 text-white relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-black font-bold text-lg">2</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">People First</h4>
                  <p className="text-sm opacity-90 leading-relaxed">
                    We believe that a culture will build a thriving company.
                  </p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-[#98C85A] opacity-20 rounded-full"></div>
            </div>
            
            {/* Card 3 - Process Perfection */}
            <div className="bg-white border-2 border-[#98C85A] rounded-xl p-6 relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#98C85A] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">3</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-gray-800">Process Perfection</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    We're driven to becoming the best version of ourselves.
                  </p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-[#98C85A] opacity-10 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2 text-lg">WHY CHOOSE US</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Your Trusted Partner for Software, UI/UX, and Website Development
          </h2>
        </div>
      </section>

      {/* Skills & Experience Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                From intuitive UI/UX design to robust software solutions to seamless website development, our team of experts crafts digital experiences that combine creativity, technology, and performance.
              </p>
              
              <div className="space-y-6">
                {skillsData.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-800">{item.skill}</span>
                      <span className="font-semibold text-gray-800">{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-[#98C85A] h-3 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              {/* Isometric design illustration placeholder */}
              <div className="w-full h-96 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-4xl">🎨</span>
                  </div>
                  <p className="text-gray-600 font-semibold">UI/UX Design & Development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-[#98C85A] to-black rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-2">8+</h3>
                <p className="text-sm md:text-base opacity-90">ACTIVE CLIENTS</p>
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-2">100+</h3>
                <p className="text-sm md:text-base opacity-90">PROJECTS DONE</p>
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-2">10+</h3>
                <p className="text-sm md:text-base opacity-90">TEAM ADVISORS</p>
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-2">10+</h3>
                <p className="text-sm md:text-base opacity-90">GLORIOUS YEARS</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2 text-lg">PROFESSIONAL TEAM</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet Our Leadership Team</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Our strength lies in our people – passionate designers, developers, and innovators who bring 
            creativity and expertise to every project. With a professional team at the core, we deliver solutions 
            that inspire and perform.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gray-200 h-64 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-2xl">👤</span>
                    </div>
                    <p className="text-sm">Photo Coming Soon</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-gray-600 mb-4">{member.position}</p>
                  <div className="flex justify-center gap-3">
                    <a href={member.social.linkedin} className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white text-sm">in</span>
                    </a>
                    <a href={member.social.facebook} className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                      <span className="text-white text-sm">f</span>
                    </a>
                    <a href={member.social.github} className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center">
                      <span className="text-white text-sm">gh</span>
                    </a>
                    <a href={member.social.email} className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
                      <span className="text-white text-sm">@</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Pagination dots */}
          <div className="flex justify-center gap-2">
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-[#98C85A] rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2 text-lg">Our Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Case Studies</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Explore our recent software projects and see how we've helped companies transform their digital presence
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-cyan-400 to-blue-600 h-48 flex items-center justify-center">
                <img src={assets.CaseStudy1} alt="Analytics Dashboard" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold mb-2">Analytics SaaS Platform</h3>
                <p className="text-gray-600 mb-4">
                  Complete dashboard redesign for a data analytics company, improving user engagement by 40%.
                </p>
                <button className="text-[#98C85A] font-semibold hover:underline">Read More →</button>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-green-400 to-teal-600 h-48 flex items-center justify-center">
                <img src={assets.CaseStudy1} alt="Mobile App" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold mb-2">FinTech Mobile App</h3>
                <p className="text-gray-600 mb-4">
                  End-to-end mobile application design and development for a financial services startup.
                </p>
                <button className="text-[#98C85A] font-semibold hover:underline">Read More →</button>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-blue-400 to-indigo-600 h-48 flex items-center justify-center">
                <img src={assets.CaseStudy1} alt="E-commerce Platform" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold mb-2">E-Commerce Platform</h3>
                <p className="text-gray-600 mb-4">
                  Custom web application development for a growing e-commerce business with advanced features.
                </p>
                <button className="text-[#98C85A] font-semibold hover:underline">Read More →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2 text-lg">See What Our Clients Say About Us</p>
          
          <div className="flex items-center justify-center gap-8 mb-8">
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-100 transition">
              <span className="text-gray-600">‹</span>
            </button>
            
            <h2 className="text-3xl md:text-4xl font-bold">What Our Clients Say About Us</h2>
            
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-100 transition">
              <span className="text-gray-600">›</span>
            </button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Testimonial 1 */}
            <div className="relative">
              <div className="bg-white p-8 rounded-2xl shadow-lg relative">
                <div className="absolute -top-4 left-8">
                  <div className="w-16 h-16 bg-gray-300 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                    <span className="text-gray-500 text-xl">👤</span>
                  </div>
                </div>
                <div className="pt-8">
                  <h4 className="font-bold mb-1">Hannah Schmitt</h4>
                  <p className="text-gray-600 text-sm mb-4">Lead Designer</p>
                  <div className="flex justify-center mb-4">
                    <div className="flex text-yellow-400">
                      ★★★★★
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim.
                  </p>
                </div>
              </div>
              {/* Green curved decoration */}
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-[#98C85A] rounded-full opacity-20"></div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="relative">
              <div className="bg-white p-8 rounded-2xl shadow-lg relative">
                <div className="absolute -top-4 left-8">
                  <div className="w-16 h-16 bg-gray-300 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                    <span className="text-gray-500 text-xl">👤</span>
                  </div>
                </div>
                <div className="pt-8">
                  <h4 className="font-bold mb-1">Hannah Schmitt</h4>
                  <p className="text-gray-600 text-sm mb-4">Lead Designer</p>
                  <div className="flex justify-center mb-4">
                    <div className="flex text-yellow-400">
                      ★★★★★
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="relative">
              <div className="bg-white p-8 rounded-2xl shadow-lg relative">
                <div className="absolute -top-4 left-8">
                  <div className="w-16 h-16 bg-gray-300 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                    <span className="text-gray-500 text-xl">👤</span>
                  </div>
                </div>
                <div className="pt-8">
                  <h4 className="font-bold mb-1">Hannah Schmitt</h4>
                  <p className="text-gray-600 text-sm mb-4">Lead Designer</p>
                  <div className="flex justify-center mb-4">
                    <div className="flex text-yellow-400">
                      ★★★★★
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim.
                  </p>
                </div>
              </div>
              {/* Green curved decoration */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-[#98C85A] rounded-full opacity-20"></div>
            </div>
          </div>
          
          {/* Pagination dots */}
          <div className="flex justify-center gap-2">
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-[#98C85A] rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About