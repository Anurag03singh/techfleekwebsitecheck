import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#98C85A] to-black text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Get in Touch
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
            Whether you have a project in mind, a question, or just want to say hello, we're 
            here to help bring your vision to life.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 text-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#98C85A] text-sm">⏰</span>
              </div>
              <span>24h Response Time</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#98C85A] text-sm">🔒</span>
              </div>
              <span>Secure & Confidential</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#98C85A] text-sm">💬</span>
              </div>
              <span>Free Consultation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Side - Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-2">
                <span className="text-[#98C85A]">Send us a</span> message
              </h2>
              <p className="text-gray-600 mb-8">We'll get back to you within 24 hours</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="John Smith"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@company.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent outline-none"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 8877665544"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent outline-none"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="web-development">Web Development</option>
                      <option value="mobile-app">Mobile App Development</option>
                      <option value="software-development">Software Development</option>
                      <option value="consulting">Consulting</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="5"
                    placeholder="Tell us about your project or how we can help you..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent outline-none resize-none"
                    required
                  ></textarea>
                </div>
                
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    className="mt-1 w-4 h-4 text-[#98C85A] border-gray-300 rounded focus:ring-[#98C85A]"
                  />
                  <label htmlFor="consent" className="text-sm text-gray-600">
                    I agree to receive communications about services and updates. You can 
                    unsubscribe at any time.
                  </label>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#98C85A] to-black text-white py-3 px-6 rounded-lg font-semibold hover:from-[#7BA048] hover:to-gray-800 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Send Message
                  <span>🚀</span>
                </button>
              </form>
            </div>
            
            {/* Right Side - Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-8">
                <span className="text-[#98C85A]">Get in touch</span> directly
              </h2>
              
              <div className="space-y-6">
                {/* Office Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#98C85A] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">📍</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Office Address</h4>
                    <p className="text-gray-600">
                      O-1106, Officer City - 1, Raj Nagar<br />
                      Extension, Ghaziabad - 201017
                    </p>
                  </div>
                </div>
                
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#98C85A] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">📞</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <p className="text-gray-600 font-semibold">+91 88021 72570</p>
                    <p className="text-gray-500 text-sm">Mon-Fri: 9AM - 6PM PST</p>
                  </div>
                </div>
                
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#98C85A] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">✉️</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-gray-600 font-semibold">hello@techfleek.com</p>
                    <p className="text-gray-500 text-sm">We respond within 24 hours</p>
                  </div>
                </div>
              </div>
              
              {/* Business Hours Card */}
              <div className="mt-8 bg-gradient-to-br from-[#98C85A] to-black rounded-xl p-6 text-white">
                <h4 className="font-bold text-lg mb-4">Business Hours</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-sm opacity-90">
                    Need urgent support? Contact us anytime at hello@techfleek.com
                  </p>
                </div>
              </div>
              
              {/* Social Media */}
              <div className="mt-8">
                <h4 className="font-bold text-lg mb-4">
                  <span className="text-[#98C85A]">Follow us on</span> social media
                </h4>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-[#98C85A] rounded-full flex items-center justify-center hover:bg-[#7BA048] transition-colors">
                    <span className="text-white">🌐</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                    <span className="text-white">in</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                    <span className="text-white">🐦</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                    <span className="text-white">📷</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-900 transition-colors">
                    <span className="text-white">⚡</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>    
  {/* Visit Our Office Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-[#98C85A]">Visit</span> Our Office
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Located in the heart of San Francisco's tech district, our office is easily accessible and 
            designed for collaboration.
          </p>
          
          {/* Map Section */}
          <div className="relative bg-gray-200 rounded-xl overflow-hidden h-96 mb-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-[#98C85A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🗺️</span>
                </div>
                <h3 className="text-xl font-bold mb-2">View On The Map</h3>
                <p className="text-gray-600">Interactive map will be loaded here</p>
              </div>
            </div>
            
            {/* Map markers simulation */}
            <div className="absolute top-20 left-20 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">📍</span>
            </div>
            <div className="absolute top-32 right-32 w-6 h-6 bg-blue-500 rounded-full"></div>
            <div className="absolute bottom-24 left-1/3 w-6 h-6 bg-yellow-500 rounded-full"></div>
            <div className="absolute bottom-32 right-20 w-6 h-6 bg-green-500 rounded-full"></div>
            
            {/* Location labels */}
            <div className="absolute top-16 left-32 bg-white px-2 py-1 rounded shadow text-xs">
              TechFleek Office
            </div>
            <div className="absolute top-28 right-20 bg-white px-2 py-1 rounded shadow text-xs">
              Burger King
            </div>
            <div className="absolute bottom-20 left-1/4 bg-white px-2 py-1 rounded shadow text-xs">
              The Yellow Bowl
            </div>
          </div>
          
          <button className="bg-[#98C85A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#7BA048] transition-colors">
            Get Directions
          </button>
        </div>
      </section>
    </div>
  )
}

export default Contact