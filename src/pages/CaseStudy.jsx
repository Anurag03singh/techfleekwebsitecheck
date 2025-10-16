import React from 'react'
import { assets } from '../assets/assets'

const CaseStudy = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-[#98C85A] text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block bg-white text-black px-4 py-2 rounded-full mb-6">
            <span className="text-[#98C85A] font-semibold">SUCCESS STORY</span>
            <span className="mx-2">•</span>
            <span className="font-semibold">E-commerce</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            How TechCorp Increased Revenue by<br />
            340% with Data-Driven Insights
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
            Discover how TechCorp transformed their business operations and achieved unprecedented 
            growth using our advanced analytics platform in just 6 months.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 text-lg">
            <div className="flex items-center gap-2">
              <span>📅</span>
              <span>6 months implementation</span>
            </div>
            <div className="flex items-center gap-2">
              <span>👥</span>
              <span>500+ employees</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📈</span>
              <span>340% revenue increase</span>
            </div>
          </div>
        </div>
      </section>

      {/* About TechCorp Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#98C85A] font-semibold mb-2">Case Study No-1</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">About TechCorp</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                TechCorp is a leading e-commerce platform serving over 2 million 
                customers worldwide. Founded in 2018, they specialize in consumer 
                electronics and have built a reputation for innovation and customer 
                excellence.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#F0F8E8] p-6 rounded-lg text-center">
                  <h3 className="text-2xl font-bold text-[#98C85A]">2M+</h3>
                  <p className="text-gray-600">Active Customers</p>
                </div>
                <div className="bg-[#F0F8E8] p-6 rounded-lg text-center">
                  <h3 className="text-2xl font-bold text-[#98C85A]">$50M</h3>
                  <p className="text-gray-600">Annual Revenue</p>
                </div>
                <div className="bg-[#F0F8E8] p-6 rounded-lg text-center">
                  <h3 className="text-2xl font-bold text-[#98C85A]">15</h3>
                  <p className="text-gray-600">Countries</p>
                </div>
                <div className="bg-[#F0F8E8] p-6 rounded-lg text-center">
                  <h3 className="text-2xl font-bold text-[#98C85A]">500+</h3>
                  <p className="text-gray-600">Employees</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={assets.CaseStudy1} 
                alt="TechCorp Office" 
                className="w-full h-auto rounded-lg shadow-lg"
              />
              <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                    <span className="text-white font-bold">T</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Industry Leader</p>
                    <p className="text-xs text-gray-600">Top 10 E-commerce Platform</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* The Challenge Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2">The Challenge We Faced During Development</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">The Challenge</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            TechCorp faced significant obstacles that were limiting their growth potential
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-[#98C85A] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white font-bold">📋</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Requirements & Scope</h3>
              <ul className="text-left space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-[#98C85A]">•</span>
                  Unclear client requirements
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#98C85A]">•</span>
                  Frequent scope changes
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-[#98C85A] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white font-bold">⏰</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Time & Deadlines</h3>
              <ul className="text-left space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-[#98C85A]">•</span>
                  Tight schedules
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#98C85A]">•</span>
                  Unforeseen delays
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-[#98C85A] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white font-bold">👥</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Team & Communication</h3>
              <ul className="text-left space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-[#98C85A]">•</span>
                  Misalignment between teams
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#98C85A]">•</span>
                  Limited stakeholder feedback
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-[#98C85A] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white font-bold">💻</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Resources & Technology</h3>
              <ul className="text-left space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-[#98C85A]">•</span>
                  Budget constraints
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#98C85A]">•</span>
                  Integration with new tools
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2">The Challenge We Faced During Development</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">The Solution</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            TechCorp faced significant solution that were help their growth potential
          </p>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#98C85A] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white font-bold text-xl">🔒</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Requirements & Scope</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Unclear client requirements</li>
                <li>• Frequent scope changes</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#98C85A] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white font-bold text-xl">💰</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Time & Deadlines</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Tight schedules</li>
                <li>• Unforeseen delays</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#98C85A] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white font-bold text-xl">🔗</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Team & Communication</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Misalignment between teams</li>
                <li>• Limited stakeholder feedback</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#98C85A] rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-white font-bold text-xl">📊</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Resources & Technology</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Budget constraints</li>
                <li>• Integration with new tools</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Outstanding Results Section */}
      <section className="py-16 px-4 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2">See Our Outstanding Result</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Outstanding Results</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            The transformation achieved in just 6 months exceeded all expectations
          </p>
          
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-4xl font-bold text-[#98C85A] mb-2">340%</h3>
              <p className="text-lg font-semibold mb-1">Revenue Increase</p>
              <p className="text-sm text-gray-600">From $50M to $220M annually</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-4xl font-bold text-[#98C85A] mb-2">85%</h3>
              <p className="text-lg font-semibold mb-1">Conversion Rate Boost</p>
              <p className="text-sm text-gray-600">From 2.1% to 3.9%</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-4xl font-bold text-[#98C85A] mb-2">67%</h3>
              <p className="text-lg font-semibold mb-1">Customer Retention</p>
              <p className="text-sm text-gray-600">Improved from 43% to 75%</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-4xl font-bold text-[#98C85A] mb-2">250%</h3>
              <p className="text-lg font-semibold mb-1">Customer LTV</p>
              <p className="text-sm text-gray-600">Average value increased significantly</p>
            </div>
          </div>

          {/* Performance Timeline */}
          <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-8">Performance Timeline</h3>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#98C85A] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">M1</span>
                </div>
                <div className="text-left">
                  <h4 className="font-bold">Implementation & Setup</h4>
                  <p className="text-gray-600">DataFlow platform deployed and integrated with existing systems</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#98C85A] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">M3</span>
                </div>
                <div className="text-left">
                  <h4 className="font-bold">First Results Visible</h4>
                  <p className="text-gray-600">45% improvement in conversion rates, customer insights driving decisions</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">M6</span>
                </div>
                <div className="text-left">
                  <h4 className="font-bold">Full Transformation Complete</h4>
                  <p className="text-gray-600">340% revenue increase achieved, customer satisfaction at all-time high</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <img 
              src={assets.Profile_Pic1} 
              alt="Jane Doe" 
              className="w-20 h-20 rounded-full mx-auto mb-4"
            />
          </div>
          
          <blockquote className="text-2xl md:text-3xl font-medium text-gray-800 mb-8 leading-relaxed">
            "DataFlow didn't just provide us with analytics – they transformed our entire 
            approach to customer engagement. The results speak for themselves: 340% 
            revenue growth in just 6 months. It's been absolutely game-changing for our 
            business."
          </blockquote>
          
          <div>
            <p className="font-bold text-lg">Jane Doe</p>
            <p className="text-gray-600">CEO & Co-founder, TechCorp</p>
          </div>
          
          <div className="flex justify-center gap-8 mt-12">
            <div className="bg-gray-100 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-[#98C85A]">98%</h3>
              <p className="text-gray-600">Customer Satisfaction</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-[#98C85A]">24/7</h3>
              <p className="text-gray-600">Real-time Monitoring</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-[#98C85A]">ROI</h3>
              <p className="text-gray-600">15x Return on Investment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Portfolio Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2">Our Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Case Studies</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Explore our recent software projects and see how we've helped companies transform their digital presence
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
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
          
          <button className="bg-[#98C85A] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#7BA048] transition-colors">
            See More Projects →
          </button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-black to-[#98C85A] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let's Build Your Next <span className="text-[#98C85A]">Software Experience</span>
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Ready to transform your ideas into powerful software solutions? Let's 
            discuss your project and create something amazing together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#98C85A] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#7BA048] transition-colors">
              Start Your Project
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition-colors">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CaseStudy