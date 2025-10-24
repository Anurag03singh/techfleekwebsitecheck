import { assets } from '../assets/assets'

const Enquire = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section - Get in Touch */}
      <section 
        className="relative flex items-center justify-center text-white w-full overflow-hidden"
        style={{
          height: '400px',
          backgroundImage: `url(${assets.Group347})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#f3f4f6' // Fallback color
        }}
      >
        {/* Background overlay for better text readability - very light */}
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        
        {/* Content Container */}
        <div 
          className="relative z-10 text-center flex flex-col items-center justify-center px-4"
          style={{
            maxWidth: '800px',
            width: '100%'
          }}
        >
          {/* Get in Touch Title */}
          <h1 
            className="font-extrabold text-white mb-4"
            style={{
              fontSize: '48px',
              lineHeight: '56px',
              letterSpacing: '0.1px',
              fontFamily: 'Red Hat Display, sans-serif',
              maxWidth: '100%'
            }}
          >
            Get in Touch
          </h1>
          
          {/* Subtitle */}
          <p 
            className="text-white font-medium text-center mb-8"
            style={{
              fontSize: '18px',
              lineHeight: '26px',
              letterSpacing: '0.5px',
              fontFamily: 'Red Hat Display, sans-serif',
              maxWidth: '100%'
            }}
          >
            Whether you have a project in mind, a question, or just want to say hello, we're here to help bring your vision to life.
          </p>
          
          {/* Feature List */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-white">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-sm">🕐</span>
              </div>
              <span className="text-sm font-medium">24h Response Time</span>
            </div>
            
            <div className="w-1 h-1 bg-white bg-opacity-50 rounded-full"></div>
            
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-sm">🛡️</span>
              </div>
              <span className="text-sm font-medium">Secure & Confidential</span>
            </div>
            
            <div className="w-1 h-1 bg-white bg-opacity-50 rounded-full"></div>
            
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-sm">💬</span>
              </div>
              <span className="text-sm font-medium">Free Consultation</span>
            </div>
          </div>
        </div>
        
        {/* Breadcrumb */}
        <div 
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white flex items-center"
          style={{
            fontSize: '14px',
            fontFamily: 'Red Hat Display, sans-serif'
          }}
        >
          <span>Home</span>
          <span className="mx-2">&gt;</span>
          <span>Enquire</span>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Features */}
            <div className="lg:col-span-1">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Tell Us About Your Enquire
                </h2>
                <p className="text-gray-600 text-base leading-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Fill out this form and our expert event planners will get back to you within 24 hours with a customized proposal.
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-6">
                {/* Creative Planning */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-b from-[#98C85A] to-black rounded-full flex items-center justify-center flex-shrink-0">
                    <svg width="12" height="16" viewBox="0 0 12 16" fill="none" className="text-white">
                      <path d="M4.17 0L4.17 16L7.83 8L4.17 0Z" fill="white"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Creative Planning
                    </h3>
                    <p className="text-sm text-gray-600 leading-5" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Unique concepts tailored to your vision and brand
                    </p>
                  </div>
                </div>

                {/* Expert Team */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-b from-[#98C85A] to-black rounded-full flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="16" viewBox="0 0 20 16" fill="none" className="text-white">
                      <path d="M0 0H20V16H0V0Z" fill="white"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Expert Team
                    </h3>
                    <p className="text-sm text-gray-600 leading-5" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Experienced professionals managing every detail
                    </p>
                  </div>
                </div>

                {/* On-Time Delivery */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-b from-[#98C85A] to-black rounded-full flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white">
                      <path d="M0 0H16V16H0V0Z" fill="white"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      On-Time Delivery
                    </h3>
                    <p className="text-sm text-gray-600 leading-5" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Flawless execution within timeline and budget
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-12 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Need to Talk Right Away?
                  </h3>
                  <p className="text-gray-600 text-base leading-6 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Our event planning experts are available to discuss your requirements and answer any questions you may have.
                  </p>
                </div>

                {/* Office Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#98C85A] to-black rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg width="12" height="16" viewBox="0 0 12 16" fill="none" className="text-white">
                      <path d="M4.17 0L4.17 16L7.83 8L4.17 0Z" fill="white"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-900 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Office Address
                    </h4>
                    <p className="text-sm text-gray-600 leading-5" style={{ fontFamily: 'Inter, sans-serif' }}>
                      O-1106, Officer City - 1, Raj Nagar Extension,<br />
                      Ghaziabad - 201017
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#98C85A] to-black rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white">
                      <path d="M0 0H16V16H0V0Z" fill="white"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-900 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Phone
                    </h4>
                    <p className="text-sm text-gray-600 leading-5" style={{ fontFamily: 'Inter, sans-serif' }}>
                      +91 88021 72570
                    </p>
                    <p className="text-xs text-gray-500 leading-5" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Mon-Fri: 9AM - 6PM PST
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#98C85A] to-black rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white">
                      <path d="M0 0H16V16H0V0Z" fill="white"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-900 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Email
                    </h4>
                    <p className="text-sm text-gray-600 leading-5" style={{ fontFamily: 'Inter, sans-serif' }}>
                      hello@techfleek.com
                    </p>
                    <p className="text-xs text-gray-500 leading-5" style={{ fontFamily: 'Inter, sans-serif' }}>
                      We respond within 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8" style={{ boxShadow: '0px 8px 10px rgba(0, 0, 0, 0.1), 0px 20px 25px rgba(0, 0, 0, 0.1)' }}>
                <form className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        First Name *
                      </label>
                      <input 
                        type="text" 
                        className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all"
                        placeholder="Enter your first name"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Last Name *
                      </label>
                      <input 
                        type="text" 
                        className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all"
                        placeholder="Enter your last name"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      />
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Email Address *
                      </label>
                      <input 
                        type="email" 
                        className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all"
                        placeholder="your@email.com"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Phone Number *
                      </label>
                      <input 
                        type="tel" 
                        className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all"
                        placeholder="+1 (555) 123-4567"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Company/Organization
                    </label>
                    <input 
                      type="text" 
                      className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all"
                      placeholder="Your company name"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>

                  {/* Event Details */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Event Type *
                      </label>
                      <select className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all" style={{ fontFamily: 'Inter, sans-serif' }}>
                        <option value="">Select event type</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="wedding">Wedding</option>
                        <option value="conference">Conference</option>
                        <option value="exhibition">Exhibition</option>
                        <option value="party">Party</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Event Theme *
                      </label>
                      <select className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all" style={{ fontFamily: 'Inter, sans-serif' }}>
                        <option value="">Select guest count</option>
                        <option value="50-100">50-100 guests</option>
                        <option value="100-200">100-200 guests</option>
                        <option value="200-500">200-500 guests</option>
                        <option value="500+">500+ guests</option>
                      </select>
                    </div>
                  </div>

                  {/* Date and Budget */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Preferred Date
                      </label>
                      <div className="relative">
                        <input 
                          type="date" 
                          className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Budget Range
                      </label>
                      <select className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all" style={{ fontFamily: 'Inter, sans-serif' }}>
                        <option value="">Select budget range</option>
                        <option value="under-5k">Under $5,000</option>
                        <option value="5k-15k">$5,000 - $15,000</option>
                        <option value="15k-30k">$15,000 - $30,000</option>
                        <option value="30k-50k">$30,000 - $50,000</option>
                        <option value="50k-plus">$50,000+</option>
                        <option value="discuss">Let's discuss</option>
                      </select>
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Event Location/Venue
                    </label>
                    <input 
                      type="text" 
                      className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all"
                      placeholder="City, venue name, or 'Need venue suggestions'"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Event Description & Requirements
                    </label>
                    <textarea 
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98C85A] focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your event vision, specific requirements, themes, or any special requests..."
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    ></textarea>
                  </div>

                  {/* Services Checkboxes */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Services Needed (Select all that apply)
                    </label>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <label className="flex items-center gap-3">
                          <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded" />
                          <span className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>Event Planning & Coordination</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded" />
                          <span className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>Catering Services</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded" />
                          <span className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>Entertainment & Music</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded" />
                          <span className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>Audio/Visual Equipment</span>
                        </label>
                      </div>
                      <div className="space-y-3">
                        <label className="flex items-center gap-3">
                          <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded" />
                          <span className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>Venue Selection</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded" />
                          <span className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>Photography & Videography</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded" />
                          <span className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>Decoration & Design</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded" />
                          <span className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>Transportation & Logistics</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Terms */}
                  <div>
                    <label className="flex items-start gap-3">
                      <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded mt-1" />
                      <span className="text-sm text-gray-600 leading-5" style={{ fontFamily: 'Inter, sans-serif' }}>
                        I agree to receive communications about my enquiry and understand that my information will be handled according to the Privacy Policy.
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div>
                    <button 
                      type="submit"
                      className="w-full h-15 bg-gradient-to-r from-black to-[#98C85A] text-white font-semibold rounded-lg transition-all duration-300 hover:opacity-90 flex items-center justify-center gap-2"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-white">
                        <path d="M0 0H18V18H0V0Z" fill="white"/>
                      </svg>
                      Submit Enquiry
                    </button>
                    <p className="text-center text-sm text-gray-500 mt-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Our team will respond within 24 hours with a personalized proposal
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Enquire
