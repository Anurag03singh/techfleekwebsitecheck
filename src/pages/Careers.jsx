import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Careers = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments')
  const [expandedJob, setExpandedJob] = useState(null)

  const jobOpenings = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      department: 'Engineering',
      location: 'Remote / Delhi',
      type: 'Full-Time',
      experience: '30d+',
      overview: 'We are looking for a highly skilled Senior Software Engineer to join our engineering team. In this role, you will lead the development of scalable, reliable, and high-performance software solutions that empower businesses worldwide. You will collaborate with cross-functional teams, mentor junior developers, and ensure best coding practices to deliver impactful products.',
      responsibilities: [
        'Design, build, and maintain large-scale software applications.',
        'Write clean, efficient, and reusable code using modern technologies (React, Node.js, Python, or similar).',
        'Develop APIs, integrate third-party services, and optimize backend systems.',
        'Collaborate closely with designers, product managers, and DevOps engineers.',
        'Conduct code reviews, provide mentorship, and enforce engineering standards.',
        'Debug, troubleshoot, and improve existing applications for performance and security.',
        'Stay updated with industry trends, tools, and frameworks to continuously improve development processes.'
      ],
      requirements: [
        'Bachelor\'s/Master\'s degree in Computer Science, Engineering, or a related field.',
        '5+ years of professional experience in software development.',
        'Strong expertise in JavaScript/TypeScript, React, Node.js, or similar frameworks.',
        'Solid understanding of cloud infrastructure (AWS, GCP, or Azure).',
        'Experience with relational and NoSQL databases (MySQL, PostgreSQL, MongoDB).',
        'Knowledge of microservices architecture, containerization (Docker, Kubernetes).',
        'Strong problem-solving skills and ability to handle complex challenges.',
        'Excellent communication and leadership skills.'
      ],
      niceToHave: [
        'Experience with CI/CD pipelines and DevOps practices.',
        'Knowledge of AI/ML integrations or data-intensive applications.',
        'Contributions to open-source projects.'
      ],
      benefits: [
        'Competitive salary with performance-based incentives.',
        'Flexible working hours and remote work options.',
        'Health insurance and wellness programs.',
        'Paid time off, holidays, and generous leave policies.',
        'Professional development budget for certifications, workshops, and conferences.',
        'Opportunity to work with a global, diverse, and innovative team.',
        'A culture that values collaboration, innovation, and growth.'
      ]
    },
    {
      id: 2,
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Remote / New Delhi',
      type: 'Full-Time',
      experience: '30d+',
      overview: 'Join our design team to create intuitive and beautiful user experiences that delight our customers.',
      responsibilities: [
        'Create user-centered design solutions',
        'Collaborate with product and engineering teams',
        'Conduct user research and usability testing'
      ],
      requirements: [
        'Bachelor\'s degree in Design or related field',
        '3+ years of UX/UI design experience',
        'Proficiency in Figma, Sketch, or Adobe Creative Suite'
      ],
      niceToHave: [
        'Experience with design systems',
        'Knowledge of front-end development'
      ],
      benefits: [
        'Creative freedom and autonomy',
        'Latest design tools and software',
        'Design conference attendance'
      ]
    },
    {
      id: 3,
      title: 'Frontend Engineer',
      department: 'Engineering',
      location: 'Remote / New Delhi',
      type: 'Full-Time',
      experience: '30d+',
      overview: 'Build responsive and performant web applications using modern frontend technologies.',
      responsibilities: [
        'Develop user interfaces using React/Vue/Angular',
        'Optimize applications for maximum speed and scalability',
        'Collaborate with designers and backend developers'
      ],
      requirements: [
        'Strong knowledge of JavaScript, HTML, CSS',
        '2+ years of frontend development experience',
        'Experience with modern frontend frameworks'
      ],
      niceToHave: [
        'TypeScript experience',
        'Knowledge of testing frameworks'
      ],
      benefits: [
        'Latest development tools',
        'Flexible work arrangements',
        'Learning and development opportunities'
      ]
    },
    {
      id: 4,
      title: 'Product Manager',
      department: 'Product',
      location: 'Remote / New Delhi',
      type: 'Full-Time',
      experience: '30d+',
      overview: 'Lead product strategy and execution to deliver exceptional user experiences.',
      responsibilities: [
        'Define product roadmap and strategy',
        'Work with cross-functional teams',
        'Analyze market trends and user feedback'
      ],
      requirements: [
        'MBA or equivalent experience',
        '4+ years of product management experience',
        'Strong analytical and communication skills'
      ],
      niceToHave: [
        'Technical background',
        'Experience with agile methodologies'
      ],
      benefits: [
        'Strategic impact on product direction',
        'Cross-functional collaboration',
        'Growth opportunities'
      ]
    },
    {
      id: 5,
      title: 'Digital Marketing Specialist',
      department: 'Marketing',
      location: 'Remote / New Delhi',
      type: 'Full-Time',
      experience: '30d+',
      overview: 'Drive digital marketing campaigns and grow our online presence.',
      responsibilities: [
        'Manage social media and content marketing',
        'Execute SEO and SEM strategies',
        'Analyze marketing performance metrics'
      ],
      requirements: [
        'Bachelor\'s degree in Marketing or related field',
        '2+ years of digital marketing experience',
        'Knowledge of marketing tools and analytics'
      ],
      niceToHave: [
        'Google Ads certification',
        'Experience with marketing automation'
      ],
      benefits: [
        'Creative marketing projects',
        'Performance bonuses',
        'Marketing conference attendance'
      ]
    },
    {
      id: 6,
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Remote / New Delhi',
      type: 'Full-Time',
      experience: '30d+',
      overview: 'Build and maintain scalable infrastructure and deployment pipelines.',
      responsibilities: [
        'Manage cloud infrastructure and deployments',
        'Implement CI/CD pipelines',
        'Monitor system performance and reliability'
      ],
      requirements: [
        'Experience with AWS/GCP/Azure',
        '3+ years of DevOps experience',
        'Knowledge of containerization and orchestration'
      ],
      niceToHave: [
        'Kubernetes certification',
        'Infrastructure as Code experience'
      ],
      benefits: [
        'Cutting-edge infrastructure projects',
        'Cloud certification support',
        'Technical growth opportunities'
      ]
    },
    {
      id: 7,
      title: 'UX/UI Researcher',
      department: 'Design',
      location: 'Remote / New Delhi',
      type: 'Full-Time',
      experience: '30d+',
      overview: 'Conduct user research to inform design decisions and improve user experiences.',
      responsibilities: [
        'Plan and conduct user research studies',
        'Analyze user behavior and feedback',
        'Present insights to design and product teams'
      ],
      requirements: [
        'Degree in Psychology, HCI, or related field',
        '2+ years of UX research experience',
        'Experience with research methodologies'
      ],
      niceToHave: [
        'Statistical analysis skills',
        'Experience with research tools'
      ],
      benefits: [
        'Impact on user experience',
        'Research conference attendance',
        'Collaborative work environment'
      ]
    },
    {
      id: 8,
      title: 'Backend Engineer',
      department: 'Engineering',
      location: 'Remote / New Delhi',
      type: 'Full-Time',
      experience: '30d+',
      overview: 'Build robust and scalable backend systems and APIs.',
      responsibilities: [
        'Develop server-side applications and APIs',
        'Design database schemas and optimize queries',
        'Implement security and performance best practices'
      ],
      requirements: [
        'Strong knowledge of server-side languages',
        '3+ years of backend development experience',
        'Database design and optimization skills'
      ],
      niceToHave: [
        'Microservices architecture experience',
        'Cloud platform expertise'
      ],
      benefits: [
        'Complex technical challenges',
        'Scalable system design',
        'Professional development support'
      ]
    }
  ]

  const departments = ['All Departments', 'Engineering', 'Design', 'Product', 'Marketing']

  const filteredJobs = selectedDepartment === 'All Departments' 
    ? jobOpenings 
    : jobOpenings.filter(job => job.department === selectedDepartment)

  const getDepartmentColor = (dept) => {
    const colors = {
      'Engineering': 'bg-blue-100 text-blue-800',
      'Design': 'bg-purple-100 text-purple-800',
      'Product': 'bg-green-100 text-green-800',
      'Marketing': 'bg-orange-100 text-orange-800'
    }
    return colors[dept] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#98C85A] to-black text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Build Your Future with <span className="text-[#98C85A]">TechFleek</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
            Join our team of innovators shaping the future of software & digital solutions. Create impactful products 
            that transform businesses worldwide.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#98C85A] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#7BA048] transition-colors">
              Explore Open Roles
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition-colors">
              Learn About Us
            </button>
          </div>
        </div>
      </section>      {
/* Why Choose TechFleek Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2 text-lg">See What We Offer</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose TechFleek?</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            We're more than just a workplace. We're a community of passionate 
            professionals dedicated to excellence and growth.
          </p>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F0F8E8] rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-[#98C85A] text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Innovation First</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Work with cutting-edge technologies and contribute to groundbreaking solutions 
                that push industry boundaries.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F0F8E8] rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-[#98C85A] text-2xl">📈</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Career Growth</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Accelerate your career with mentorship programs, skill 
                development workshops, and leadership opportunities.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F0F8E8] rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-[#98C85A] text-2xl">🌍</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Global Flexibility</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Enjoy remote work options, flexible schedules, and the 
                freedom to work from anywhere in the world.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F0F8E8] rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-[#98C85A] text-2xl">⚖️</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Work-Life Balance</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Maintain a healthy balance with generous PTO, wellness 
                programs, and a culture that values your well-being.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Life at TechFleek Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2 text-lg">See What We Offer</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Life at TechFleek</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Get a glimpse into our vibrant culture, collaborative environment, and the 
            amazing people that make TechFleek special.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Row 1 */}
            <div className="relative bg-gray-300 rounded-xl overflow-hidden h-64 group cursor-pointer">
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Collaborative Teams</h3>
                  <p className="text-sm opacity-90">Working together to solve complex challenges</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 opacity-60"></div>
            </div>
            
            <div className="relative bg-gray-300 rounded-xl overflow-hidden h-64 group cursor-pointer">
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Continuous Learning</h3>
                  <p className="text-sm opacity-90">Growing skills through workshops and mentorship</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-teal-600 opacity-60"></div>
            </div>
            
            <div className="relative bg-gray-300 rounded-xl overflow-hidden h-64 group cursor-pointer">
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Work-Life Harmony</h3>
                  <p className="text-sm opacity-90">Flexibility to work where you're most productive</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 opacity-60"></div>
            </div>
            
            {/* Row 2 */}
            <div className="relative bg-gray-300 rounded-xl overflow-hidden h-64 group cursor-pointer">
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Celebrating Success</h3>
                  <p className="text-sm opacity-90">Recognizing achievements and milestones together</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500 to-orange-600 opacity-60"></div>
            </div>
            
            <div className="relative bg-gray-300 rounded-xl overflow-hidden h-64 group cursor-pointer">
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Innovation Spaces</h3>
                  <p className="text-sm opacity-90">Inspiring environments that fuel creativity</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-60"></div>
            </div>
            
            <div className="relative bg-gray-300 rounded-xl overflow-hidden h-64 group cursor-pointer">
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Team Building</h3>
                  <p className="text-sm opacity-90">Building strong relationships beyond work</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-rose-600 opacity-60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#98C85A] font-semibold mb-2 text-lg">See What We Offer</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Open Positions</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Find your perfect role and join our growing team of talented professionals.
            </p>
          </div>
          
          {/* Department Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                  selectedDepartment === dept
                    ? 'bg-[#98C85A] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
          
          {/* Job Listings */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Column - Job List */}
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => setExpandedJob(job.id)}
                  className={`p-6 border rounded-xl cursor-pointer transition-all hover:shadow-md ${
                    expandedJob === job.id ? 'border-[#98C85A] bg-[#F0F8E8]' : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold">{job.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDepartmentColor(job.department)}`}>
                      {job.department}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                    <span className="text-[#98C85A] font-medium">{job.location}</span>
                    <span>•</span>
                    <span>{job.type}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-500">{job.experience}</span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Right Column - Job Details */}
            <div className="sticky top-4">
              {expandedJob ? (
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  {(() => {
                    const job = jobOpenings.find(j => j.id === expandedJob)
                    return (
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h2 className="text-2xl font-bold mb-2">{job.title}</h2>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                              <span className="text-[#98C85A] font-medium">{job.location}</span>
                              <span>•</span>
                              <span>{job.type}</span>
                            </div>
                          </div>
                          <button className="bg-[#98C85A] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#7BA048] transition-colors">
                            Apply Now
                          </button>
                        </div>
                        
                        <div className="space-y-6 max-h-96 overflow-y-auto">
                          <div>
                            <h3 className="font-bold text-lg mb-2">Position Overview</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">{job.overview}</p>
                          </div>
                          
                          <div>
                            <h3 className="font-bold text-lg mb-2">Key Responsibilities</h3>
                            <ul className="space-y-1">
                              {job.responsibilities.map((resp, index) => (
                                <li key={index} className="text-gray-600 text-sm flex items-start gap-2">
                                  <span className="text-[#98C85A] mt-1">•</span>
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h3 className="font-bold text-lg mb-2">Requirements</h3>
                            <ul className="space-y-1">
                              {job.requirements.map((req, index) => (
                                <li key={index} className="text-gray-600 text-sm flex items-start gap-2">
                                  <span className="text-[#98C85A] mt-1">•</span>
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h3 className="font-bold text-lg mb-2">Nice to Have</h3>
                            <ul className="space-y-1">
                              {job.niceToHave.map((nice, index) => (
                                <li key={index} className="text-gray-600 text-sm flex items-start gap-2">
                                  <span className="text-[#98C85A] mt-1">•</span>
                                  <span>{nice}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h3 className="font-bold text-lg mb-2">Benefits & Perks</h3>
                            <ul className="space-y-1">
                              {job.benefits.map((benefit, index) => (
                                <li key={index} className="text-gray-600 text-sm flex items-start gap-2">
                                  <span className="text-[#98C85A] mt-1">•</span>
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        
                        <div className="mt-6 pt-4 border-t">
                          <div className="flex gap-3">
                            <button className="text-[#98C85A] font-semibold hover:underline">
                              Read Less ↑
                            </button>
                            <button className="bg-[#98C85A] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#7BA048] transition-colors ml-auto">
                              Apply Now
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })()}
                </div>
              ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-gray-400 text-2xl">👋</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Select a Position</h3>
                  <p className="text-gray-600 text-sm">
                    Click on any job opening to view detailed information about the role, 
                    requirements, and benefits.
                  </p>
                </div>
              )}
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button className="border-2 border-[#98C85A] text-[#98C85A] px-8 py-3 rounded-lg font-semibold hover:bg-[#98C85A] hover:text-white transition-colors">
              View less
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-black to-[#98C85A] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#98C85A] font-semibold mb-2 text-lg">Didn't find the right role?</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            We'd still love to hear from you.
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Send us your resume and we'll reach out when a suitable role 
            opens up. Great talent is always welcome at TechFleek.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#98C85A] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#7BA048] transition-colors">
              Send your Resume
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

export default Careers