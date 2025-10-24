import React from 'react'
import { assets } from '../assets/assets'

const CaseStudy = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative text-white px-4 overflow-hidden flex items-center justify-center"
        style={{ height: '431px' }} // Match the background height for perfect alignment
      >
        {/* Background Group 347 */}
        <div 
          className="absolute"
          style={{
            width: '1627px',
            height: '431px',
            left: '-113px',
            top: '0px',
            backgroundImage: `url(${assets.Group347})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '40px 0px'
          }}
        />
        
        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto text-center w-full">
          <div className="inline-block bg-white text-black px-6 py-3 rounded-full mb-8">
            <span className="text-[#98C85A] font-semibold">SUCCESS STORY</span>
            <span className="mx-2">•</span>
            <span className="font-semibold">E-commerce</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            How TechCorp Increased Revenue by<br />
            340% with Data-Driven Insights
          </h1>
          
          <p className="text-lg md:text-xl mb-8 max-w-4xl mx-auto opacity-90">
            Discover how TechCorp transformed their business operations and achieved unprecedented 
            growth using our advanced analytics platform in just 6 months.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 text-base">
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
      <section 
        className="relative bg-white"
        style={{
          width: '1440px',
          height: '537px',
          marginTop: '50px', // Reduced space between hero and case study heading
          borderRadius: '0px'
        }}
      >
        <div 
          className="absolute"
          style={{
            width: '1280px',
            height: '409px',
            left: '80px',
            top: '112px', // Increased to provide more space for floating card
            borderRadius: '0px'
          }}
        >
          <div 
            className="absolute"
            style={{
              width: '1232px',
              height: '409px',
              left: '24px',
              top: '0px',
              borderRadius: '0px'
            }}
          >
            {/* Left Content - Group 250 */}
            <div 
              className="absolute"
              style={{
                width: '584px',
                height: '442px',
                left: '0px',
                top: '-33px'
              }}
            >
              {/* Case Study No-1 */}
              <div 
                className="absolute flex items-center"
                style={{
                  width: '157px',
                  height: '20px',
                  left: '0px',
                  top: '0px',
                  fontFamily: 'Red Hat Display',
                  fontWeight: 700,
                  fontSize: '20px',
                  lineHeight: '20px',
                  letterSpacing: '0.1px',
                  background: 'linear-gradient(90deg, #98C85A 0%, #000000 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Case Study No-1
              </div>

              {/* Content Container */}
              <div 
                className="absolute"
                style={{
                  width: '584px',
                  height: '409px',
                  left: '0px',
                  top: '33px',
                  borderRadius: '0px'
                }}
              >
                {/* About TechCorp Title */}
                <h2 
                  className="absolute"
                  style={{
                    width: '246px',
                    height: '36px',
                    left: '0px',
                    top: '0px',
                    fontFamily: 'Inter',
                    fontWeight: 700,
                    fontSize: '30px',
                    lineHeight: '36px',
                    color: '#111827'
                  }}
                >
                  About TechCorp
                </h2>

                {/* Description */}
                <p 
                  className="absolute"
                  style={{
                    width: '584px',
                    height: '117px',
                    left: '0px',
                    top: '60px',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '30px',
                    color: '#4B5563'
                  }}
                >
                  TechCorp is a leading e-commerce platform serving over 2 million customers worldwide. Founded in 2018, they specialize in consumer electronics and have built a reputation for innovation and customer excellence.
                </p>

                {/* Stats Grid */}
                <div 
                  className="absolute"
                  style={{
                    width: '584px',
                    height: '208px',
                    left: '0px',
                    top: '201px',
                    borderRadius: '0px'
                  }}
                >
                  {/* 2M+ Active Customers */}
                  <div 
                    className="absolute"
                    style={{
                      width: '280px',
                      height: '92px',
                      left: '0px',
                      top: '0px',
                      background: 'rgba(152, 200, 90, 0.36)',
                      borderRadius: '8px'
                    }}
                  >
                    <div 
                      className="absolute text-center"
                      style={{
                        width: '59px',
                        height: '32px',
                        left: '113px',
                        top: '17px',
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '24px',
                        lineHeight: '29px',
                        background: 'linear-gradient(180deg, #98C85A 0%, #98C85A 41.35%, #98C85A 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      2M+
                    </div>
                    <div 
                      className="absolute text-center"
                      style={{
                        width: '123px',
                        height: '20px',
                        left: '81px',
                        top: '57px',
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '17px',
                        color: '#525252'
                      }}
                    >
                      Active Customers
                    </div>
                  </div>

                  {/* $50M Annual Revenue */}
                  <div 
                    className="absolute"
                    style={{
                      width: '280px',
                      height: '92px',
                      left: '304px',
                      top: '0px',
                      background: 'rgba(152, 200, 90, 0.36)',
                      borderRadius: '8px'
                    }}
                  >
                    <div 
                      className="absolute text-center"
                      style={{
                        width: '75px',
                        height: '32px',
                        left: '105px',
                        top: '17px',
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '24px',
                        lineHeight: '29px',
                        background: 'linear-gradient(180deg, #98C85A 0%, #98C85A 41.35%, #98C85A 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      $50M
                    </div>
                    <div 
                      className="absolute text-center"
                      style={{
                        width: '112px',
                        height: '20px',
                        left: '87px',
                        top: '57px',
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '17px',
                        color: '#525252'
                      }}
                    >
                      Annual Revenue
                    </div>
                  </div>

                  {/* 15 Countries */}
                  <div 
                    className="absolute"
                    style={{
                      width: '280px',
                      height: '92px',
                      left: '0px',
                      top: '116px',
                      background: 'rgba(152, 200, 90, 0.36)',
                      borderRadius: '8px'
                    }}
                  >
                    <div 
                      className="absolute text-center"
                      style={{
                        width: '31px',
                        height: '32px',
                        left: '127px',
                        top: '17px',
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '24px',
                        lineHeight: '29px',
                        background: 'linear-gradient(180deg, #98C85A 0%, #98C85A 41.35%, #98C85A 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      15
                    </div>
                    <div 
                      className="absolute text-center"
                      style={{
                        width: '70px',
                        height: '20px',
                        left: '108px',
                        top: '57px',
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '17px',
                        color: '#525252'
                      }}
                    >
                      Countries
                    </div>
                  </div>

                  {/* 500+ Employees */}
                  <div 
                    className="absolute"
                    style={{
                      width: '280px',
                      height: '92px',
                      left: '304px',
                      top: '116px',
                      background: 'rgba(152, 200, 90, 0.36)',
                      borderRadius: '8px'
                    }}
                  >
                    <div 
                      className="absolute text-center"
                      style={{
                        width: '69px',
                        height: '32px',
                        left: '108px',
                        top: '17px',
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '24px',
                        lineHeight: '29px',
                        background: 'linear-gradient(180deg, #98C85A 0%, #98C85A 41.35%, #98C85A 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      500+
                    </div>
                    <div 
                      className="absolute text-center"
                      style={{
                        width: '78px',
                        height: '20px',
                        left: '104px',
                        top: '57px',
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '17px',
                        color: '#525252'
                      }}
                    >
                      Employees
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image Container */}
            <div 
              className="absolute"
              style={{
                width: '584px',
                height: '384px',
                left: '648px',
                top: '12.5px',
                borderRadius: '0px'
              }}
            >
              {/* Main Image */}
              <img 
                src={assets.CaseStudy1}
                alt="TechCorp Office"
                className="absolute"
                style={{
                  width: '584px',
                  height: '384px',
                  left: '0px',
                  top: '0px',
                  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 10px 15px rgba(0, 0, 0, 0.1)',
                  borderRadius: '12px',
                  objectFit: 'cover'
                }}
              />

              {/* Industry Leader Badge - Floating over image and background */}
              <div 
                className="absolute bg-white z-20"
                style={{
                  width: '299.73px',
                  height: '96px',
                  left: '285px', // Pushed further towards right
                  top: '336px', // Positioned to float half over image, half over white background
                  boxShadow: '0px 8px 25px rgba(0, 0, 0, 0.15), 0px 4px 10px rgba(0, 0, 0, 0.1)',
                  borderRadius: '12px'
                }}
              >
                <div 
                  className="absolute flex items-center"
                  style={{
                    width: '251.73px',
                    height: '48px',
                    left: '24px',
                    top: '24px',
                    borderRadius: '0px'
                  }}
                >
                  {/* Icon */}
                  <div 
                    className="absolute flex items-center justify-center"
                    style={{
                      width: '48px',
                      height: '48px',
                      left: '0px',
                      top: '0px',
                      background: '#6366F1',
                      borderRadius: '8px'
                    }}
                  >
                    <svg 
                      className="absolute"
                      style={{
                        width: '18px',
                        height: '16px',
                        left: '15px',
                        top: '16px'
                      }}
                      viewBox="0 0 18 16" 
                      fill="none"
                    >
                      <path d="M0 0h18v16H0z" fill="#FFFFFF"/>
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div 
                    className="absolute"
                    style={{
                      width: '191.73px',
                      height: '44px',
                      left: '60px',
                      top: '2px',
                      borderRadius: '0px'
                    }}
                  >
                    <div 
                      className="absolute"
                      style={{
                        width: '129px',
                        height: '24px',
                        left: '0px',
                        top: '2px',
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '16px',
                        lineHeight: '19px',
                        color: '#111827'
                      }}
                    >
                      Industry Leader
                    </div>
                    <div 
                      className="absolute"
                      style={{
                        width: '192px',
                        height: '20px',
                        left: '0px',
                        top: '25px',
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '17px',
                        color: '#4B5563'
                      }}
                    >
                      Top 10 E-commerce Platform
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* The Challenge Section */}
      <section 
        className="absolute"
        style={{
          width: '1440px',
          height: '568px',
          left: '0px',
          top: '1130px', // Increased from 1030px to 1130px to add 100px gap
          background: '#FFFFFF',
          borderRadius: '0px'
        }}
      >
        {/* Header Section - Group 308 */}
        <div 
          className="absolute"
          style={{
            width: '896px',
            height: '128px',
            left: '270px',
            top: '15px' // Adjusted from 1045px to be relative to section
          }}
        >
          {/* Group 277 */}
          <div 
            className="absolute"
            style={{
              width: '896px',
              height: '128px',
              left: '0px',
              top: '0px'
            }}
          >
            {/* Content Container */}
            <div 
              className="absolute"
              style={{
                width: '896px',
                height: '88px',
                left: '0px',
                top: '40px',
                borderRadius: '0px'
              }}
            >
              <div 
                className="absolute"
                style={{
                  width: '896px',
                  height: '80px',
                  left: '0px',
                  top: '0px',
                  borderRadius: '0px'
                }}
              >
                {/* The Challenge Title */}
                <h2 
                  className="absolute"
                  style={{
                    width: '217px',
                    height: '36px',
                    left: '342.19px',
                    top: '0px',
                    fontFamily: 'Inter',
                    fontWeight: 700,
                    fontSize: '30px',
                    lineHeight: '36px',
                    textAlign: 'center',
                    color: '#111827'
                  }}
                >
                  The Challenge
                </h2>

                {/* Description */}
                <p 
                  className="absolute"
                  style={{
                    width: '659px',
                    height: '28px',
                    left: '121.25px',
                    top: '52px',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '28px',
                    textAlign: 'center',
                    color: '#4B5563'
                  }}
                >
                  TechCorp faced significant obstacles that were limiting their growth potential
                </p>
              </div>
            </div>

            {/* Subtitle with Gradient */}
            <div 
              className="absolute flex items-center"
              style={{
                width: '436px',
                height: '20px',
                left: '230px', // Adjusted to be relative to container
                top: '0px',
                fontFamily: 'Red Hat Display',
                fontWeight: 700,
                fontSize: '20px',
                lineHeight: '20px',
                letterSpacing: '0.1px',
                background: 'linear-gradient(90deg, #98C85A 0%, #000000 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              The Challenge We Faced During Development
            </div>
          </div>
        </div>

        <div 
          className="absolute"
          style={{
            width: '1152px',
            height: '416px',
            left: '144px',
            top: '160px', // Adjusted to be below the header
            borderRadius: '0px'
          }}
        >
              {/* Requirements & Scope Card */}
              <div 
                className="absolute"
                style={{
                  width: '560px',
                  height: '192px',
                  left: '-32px',
                  top: '0px',
                  background: '#F3F4F6',
                  boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
                  borderRadius: '12px'
                }}
              >
                <div 
                  className="absolute"
                  style={{
                    width: '496px',
                    height: '104px',
                    left: '32px',
                    top: '32px',
                    borderRadius: '0px'
                  }}
                >
                  {/* Icon */}
                  <div 
                    className="absolute flex items-center justify-center"
                    style={{
                      width: '61px',
                      height: '60px',
                      left: '-10px',
                      top: '-16px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  >
                    <svg 
                      className="absolute"
                      style={{
                        width: '15px',
                        height: '20px',
                        left: '23px',
                        top: '18px'
                      }}
                      viewBox="0 0 15 20" 
                      fill="none"
                    >
                      <path d="M0 0h15v20H0z" fill="#FFFFFF"/>
                    </svg>
                  </div>

                  {/* Content */}
                  <div 
                    className="absolute"
                    style={{
                      width: '228.41px',
                      height: '104px',
                      left: '63px',
                      top: '0px',
                      borderRadius: '0px'
                    }}
                  >
                    <h3 
                      className="absolute"
                      style={{
                        width: '226px',
                        height: '28px',
                        left: '0px',
                        top: '0px',
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '20px',
                        lineHeight: '28px',
                        color: '#111827'
                      }}
                    >
                      Requirements & Scope
                    </h3>

                    <ul 
                      className="absolute"
                      style={{
                        width: '228.41px',
                        height: '60px',
                        left: '0px',
                        top: '44px',
                        borderRadius: '0px'
                      }}
                    >
                      <li 
                        className="absolute flex items-center"
                        style={{
                          width: '228.41px',
                          height: '24px',
                          left: '0px',
                          top: '0px',
                          borderRadius: '0px'
                        }}
                      >
                        <div 
                          className="absolute"
                          style={{
                            width: '8px',
                            height: '8px',
                            left: '0px',
                            top: '8px',
                            background: '#98C85A',
                            borderRadius: '9999px'
                          }}
                        />
                        <span 
                          className="absolute"
                          style={{
                            width: '209px',
                            height: '24px',
                            left: '20px',
                            top: '0px',
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '24px',
                            color: '#374151'
                          }}
                        >
                          Unclear client requirements
                        </span>
                      </li>

                      <li 
                        className="absolute flex items-center"
                        style={{
                          width: '228.41px',
                          height: '24px',
                          left: '0px',
                          top: '36px',
                          borderRadius: '0px'
                        }}
                      >
                        <div 
                          className="absolute"
                          style={{
                            width: '8px',
                            height: '8px',
                            left: '0px',
                            top: '8px',
                            background: '#98C85A',
                            borderRadius: '9999px'
                          }}
                        />
                        <span 
                          className="absolute"
                          style={{
                            width: '188px',
                            height: '24px',
                            left: '20px',
                            top: '0px',
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '24px',
                            color: '#374151'
                          }}
                        >
                          Frequent scope changes
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Time & Deadlines Card */}
              <div 
                className="absolute"
                style={{
                  width: '560px',
                  height: '192px',
                  left: '588px',
                  top: '0px',
                  background: '#F3F4F6',
                  boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
                  borderRadius: '12px'
                }}
              >
                <div 
                  className="absolute"
                  style={{
                    width: '496px',
                    height: '104px',
                    left: '32px',
                    top: '32px',
                    borderRadius: '0px'
                  }}
                >
                  {/* Icon */}
                  <div 
                    className="absolute flex items-center justify-center"
                    style={{
                      width: '60px',
                      height: '60px',
                      left: '0px',
                      top: '-16px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  >
                    <svg 
                      className="absolute"
                      style={{
                        width: '20px',
                        height: '20px',
                        left: '20px',
                        top: '20px'
                      }}
                      viewBox="0 0 20 20" 
                      fill="none"
                    >
                      <path d="M0 0h20v20H0z" fill="#FFFFFF"/>
                    </svg>
                  </div>

                  {/* Content */}
                  <div 
                    className="absolute"
                    style={{
                      width: '169.03px',
                      height: '104px',
                      left: '68px',
                      top: '0px',
                      borderRadius: '0px'
                    }}
                  >
                    <h3 
                      className="absolute"
                      style={{
                        width: '170px',
                        height: '28px',
                        left: '0px',
                        top: '0px',
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '20px',
                        lineHeight: '28px',
                        color: '#111827'
                      }}
                    >
                      Time & Deadlines
                    </h3>

                    <ul 
                      className="absolute"
                      style={{
                        width: '169.03px',
                        height: '60px',
                        left: '0px',
                        top: '44px',
                        borderRadius: '0px'
                      }}
                    >
                      <li 
                        className="absolute flex items-center"
                        style={{
                          width: '169.03px',
                          height: '24px',
                          left: '0px',
                          top: '0px',
                          borderRadius: '0px'
                        }}
                      >
                        <div 
                          className="absolute"
                          style={{
                            width: '8px',
                            height: '8px',
                            left: '0px',
                            top: '8px',
                            background: '#98C85A',
                            borderRadius: '9999px'
                          }}
                        />
                        <span 
                          className="absolute"
                          style={{
                            width: '121px',
                            height: '24px',
                            left: '20px',
                            top: '0px',
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '24px',
                            color: '#374151'
                          }}
                        >
                          Tight schedules
                        </span>
                      </li>

                      <li 
                        className="absolute flex items-center"
                        style={{
                          width: '169.03px',
                          height: '24px',
                          left: '0px',
                          top: '36px',
                          borderRadius: '0px'
                        }}
                      >
                        <div 
                          className="absolute"
                          style={{
                            width: '8px',
                            height: '8px',
                            left: '0px',
                            top: '8px',
                            background: '#98C85A',
                            borderRadius: '9999px'
                          }}
                        />
                        <span 
                          className="absolute"
                          style={{
                            width: '142px',
                            height: '24px',
                            left: '20px',
                            top: '0px',
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '24px',
                            color: '#374151'
                          }}
                        >
                          Unforeseen delays
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Team & Communication Card */}
              <div 
                className="absolute"
                style={{
                  width: '560px',
                  height: '192px',
                  left: '-32px',
                  top: '216px',
                  background: '#F3F4F6',
                  boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
                  borderRadius: '12px'
                }}
              >
                <div 
                  className="absolute"
                  style={{
                    width: '496px',
                    height: '104px',
                    left: '32px',
                    top: '32px',
                    borderRadius: '0px'
                  }}
                >
                  {/* Icon */}
                  <div 
                    className="absolute flex items-center justify-center"
                    style={{
                      width: '60px',
                      height: '60px',
                      left: '0px',
                      top: '-16px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  >
                    <svg 
                      className="absolute"
                      style={{
                        width: '25px',
                        height: '20px',
                        left: '18px',
                        top: '20px'
                      }}
                      viewBox="0 0 25 20" 
                      fill="none"
                    >
                      <path d="M0 0h25v20H0z" fill="#FFFFFF"/>
                    </svg>
                  </div>

                  {/* Content */}
                  <div 
                    className="absolute"
                    style={{
                      width: '243.36px',
                      height: '104px',
                      left: '73px',
                      top: '0px',
                      borderRadius: '0px'
                    }}
                  >
                    <h3 
                      className="absolute"
                      style={{
                        width: '237px',
                        height: '28px',
                        left: '0px',
                        top: '0px',
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '20px',
                        lineHeight: '28px',
                        color: '#111827'
                      }}
                    >
                      Team & Communication
                    </h3>

                    <ul 
                      className="absolute"
                      style={{
                        width: '243.36px',
                        height: '60px',
                        left: '0px',
                        top: '44px',
                        borderRadius: '0px'
                      }}
                    >
                      <li 
                        className="absolute flex items-center"
                        style={{
                          width: '243.36px',
                          height: '24px',
                          left: '0px',
                          top: '0px',
                          borderRadius: '0px'
                        }}
                      >
                        <div 
                          className="absolute"
                          style={{
                            width: '8px',
                            height: '8px',
                            left: '0px',
                            top: '8px',
                            background: '#98C85A',
                            borderRadius: '9999px'
                          }}
                        />
                        <span 
                          className="absolute"
                          style={{
                            width: '222px',
                            height: '24px',
                            left: '20px',
                            top: '0px',
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '24px',
                            color: '#374151'
                          }}
                        >
                          Misalignment between teams
                        </span>
                      </li>

                      <li 
                        className="absolute flex items-center"
                        style={{
                          width: '243.36px',
                          height: '24px',
                          left: '0px',
                          top: '36px',
                          borderRadius: '0px'
                        }}
                      >
                        <div 
                          className="absolute"
                          style={{
                            width: '8px',
                            height: '8px',
                            left: '0px',
                            top: '8px',
                            background: '#98C85A',
                            borderRadius: '9999px'
                          }}
                        />
                        <span 
                          className="absolute"
                          style={{
                            width: '224px',
                            height: '24px',
                            left: '20px',
                            top: '0px',
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '24px',
                            color: '#374151'
                          }}
                        >
                          Limited stakeholder feedback
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Resources & Technology Card */}
              <div 
                className="absolute"
                style={{
                  width: '560px',
                  height: '192px',
                  left: '588px',
                  top: '216px',
                  background: '#F3F4F6',
                  boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
                  borderRadius: '12px'
                }}
              >
                <div 
                  className="absolute"
                  style={{
                    width: '496px',
                    height: '104px',
                    left: '32px',
                    top: '32px',
                    borderRadius: '0px'
                  }}
                >
                  {/* Icon */}
                  <div 
                    className="absolute flex items-center justify-center"
                    style={{
                      width: '60px',
                      height: '60px',
                      left: '0px',
                      top: '-16px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  >
                    <svg 
                      className="absolute"
                      style={{
                        width: '25px',
                        height: '20px',
                        left: '18px',
                        top: '20px'
                      }}
                      viewBox="0 0 25 20" 
                      fill="none"
                    >
                      <path d="M0.57% 1.56% 1.25% 0.72%" fill="#FFFFFF"/>
                    </svg>
                  </div>

                  {/* Content */}
                  <div 
                    className="absolute"
                    style={{
                      width: '241.19px',
                      height: '104px',
                      left: '73px',
                      top: '0px',
                      borderRadius: '0px'
                    }}
                  >
                    <h3 
                      className="absolute"
                      style={{
                        width: '242px',
                        height: '28px',
                        left: '0px',
                        top: '0px',
                        fontFamily: 'Inter',
                        fontWeight: 700,
                        fontSize: '20px',
                        lineHeight: '28px',
                        color: '#111827'
                      }}
                    >
                      Resources & Technology
                    </h3>

                    <ul 
                      className="absolute"
                      style={{
                        width: '241.19px',
                        height: '60px',
                        left: '0px',
                        top: '44px',
                        borderRadius: '0px'
                      }}
                    >
                      <li 
                        className="absolute flex items-center"
                        style={{
                          width: '241.19px',
                          height: '24px',
                          left: '0px',
                          top: '0px',
                          borderRadius: '0px'
                        }}
                      >
                        <div 
                          className="absolute"
                          style={{
                            width: '8px',
                            height: '8px',
                            left: '0px',
                            top: '8px',
                            background: '#98C85A',
                            borderRadius: '9999px'
                          }}
                        />
                        <span 
                          className="absolute"
                          style={{
                            width: '144px',
                            height: '24px',
                            left: '20px',
                            top: '0px',
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '24px',
                            color: '#374151'
                          }}
                        >
                          Budget constraints
                        </span>
                      </li>

                      <li 
                        className="absolute flex items-center"
                        style={{
                          width: '241.19px',
                          height: '24px',
                          left: '0px',
                          top: '36px',
                          borderRadius: '0px'
                        }}
                      >
                        <div 
                          className="absolute"
                          style={{
                            width: '8px',
                            height: '8px',
                            left: '0px',
                            top: '8px',
                            background: '#98C85A',
                            borderRadius: '9999px'
                          }}
                        />
                        <span 
                          className="absolute"
                          style={{
                            width: '197px',
                            height: '24px',
                            left: '20px',
                            top: '0px',
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '24px',
                            color: '#374151'
                          }}
                        >
                          Integration with new tools
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
        </div>
      </section>



      {/* The Solution Section */}
      <section 
        className="absolute"
        style={{
          width: '1440px',
          height: '371px',
          left: '0px',
          top: '1783px', // Increased from 1683px to 1783px to maintain spacing
          background: '#FFFFFF',
          borderRadius: '0px'
        }}
      >
        {/* Header Section - Group 304 */}
        <div 
          className="absolute"
          style={{
            width: '896px',
            height: '128px',
            left: '271px',
            top: '0px'
          }}
        >
          {/* Group 278 */}
          <div 
            className="absolute"
            style={{
              width: '896px',
              height: '128px',
              left: '0px',
              top: '0px'
            }}
          >
            {/* Content Container */}
            <div 
              className="absolute"
              style={{
                width: '896px',
                height: '88px',
                left: '0px',
                top: '40px',
                borderRadius: '0px'
              }}
            >
              <div 
                className="absolute"
                style={{
                  width: '896px',
                  height: '80px',
                  left: '0px',
                  top: '0px',
                  borderRadius: '0px'
                }}
              >
                {/* The Solution Title */}
                <h2 
                  className="absolute"
                  style={{
                    width: '217px',
                    height: '36px',
                    left: '340px',
                    top: '0px',
                    fontFamily: 'Inter',
                    fontWeight: 700,
                    fontSize: '30px',
                    lineHeight: '36px',
                    textAlign: 'center',
                    color: '#111827'
                  }}
                >
                  The Solution
                </h2>

                {/* Description */}
                <p 
                  className="absolute"
                  style={{
                    width: '659px',
                    height: '28px',
                    left: '120px',
                    top: '52px',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '28px',
                    textAlign: 'center',
                    color: '#4B5563'
                  }}
                >
                  TechCorp faced significant solution that were help their growth potential
                </p>
              </div>
            </div>

            {/* Subtitle with Gradient */}
            <div 
              className="absolute flex items-center"
              style={{
                width: '436px',
                height: '20px',
                left: '230px',
                top: '0px',
                fontFamily: 'Red Hat Display',
                fontWeight: 700,
                fontSize: '20px',
                lineHeight: '20px',
                letterSpacing: '0.1px',
                background: 'linear-gradient(90deg, #98C85A 0%, #000000 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              The Challenge We Faced During Development
            </div>
          </div>
        </div>

        {/* Solution Cards Container - Group 348 */}
        <div 
          className="absolute"
          style={{
            width: '1152px',
            height: '208px',
            left: '142px',
            top: '163px',
            borderRadius: '0px'
          }}
        >
          {/* Gradient Line */}
          <div 
            className="absolute"
            style={{
              width: '1152px',
              height: '2px',
              left: '0px',
              top: '96px',
              background: 'linear-gradient(90deg, #3B82F6 0%, #10B981 50%, #3B82F6 100%)',
              borderRadius: '0px'
            }}
          />

          {/* Requirements & Scope Card */}
          <div 
            className="absolute"
            style={{
              width: '264px',
              height: '208px',
              left: '0px',
              top: '0px',
              borderRadius: '0px'
            }}
          >
            {/* Icon with Gradient */}
            <div 
              className="absolute flex items-center justify-center"
              style={{
                width: '80px',
                height: '80px',
                left: '92px',
                top: '0px',
                background: 'linear-gradient(135deg, #98C85A 0%, #82AA4F 70.71%)',
                boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 10px 15px rgba(0, 0, 0, 0.1)',
                borderRadius: '9999px'
              }}
            >
              <svg 
                className="absolute"
                style={{
                  width: '18px',
                  height: '24px',
                  left: '31px',
                  top: '28px'
                }}
                viewBox="0 0 18 24" 
                fill="none"
              >
                <path d="M0 0h18v24H0z" fill="#FFFFFF"/>
              </svg>
            </div>

            {/* Content */}
            <div 
              className="absolute"
              style={{
                width: '228.41px',
                height: '104px',
                left: '17.8px',
                top: '104px',
                borderRadius: '0px'
              }}
            >
              <h3 
                className="absolute"
                style={{
                  width: '226px',
                  height: '28px',
                  left: '3.98px',
                  top: '0px',
                  fontFamily: 'Inter',
                  fontWeight: 700,
                  fontSize: '20px',
                  lineHeight: '28px',
                  textAlign: 'center',
                  color: '#111827'
                }}
              >
                Requirements & Scope
              </h3>

              <div 
                className="absolute"
                style={{
                  width: '228.41px',
                  height: '60px',
                  left: '0px',
                  top: '44px',
                  borderRadius: '0px'
                }}
              >
                <div 
                  className="absolute flex items-center"
                  style={{
                    width: '228.41px',
                    height: '24px',
                    left: '0px',
                    top: '0px',
                    borderRadius: '0px'
                  }}
                >
                  <div 
                    className="absolute"
                    style={{
                      width: '8px',
                      height: '8px',
                      left: '0px',
                      top: '8px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  />
                  <span 
                    className="absolute"
                    style={{
                      width: '209px',
                      height: '24px',
                      left: '20px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      color: '#4B5563'
                    }}
                  >
                    Unclear client requirements
                  </span>
                </div>

                <div 
                  className="absolute flex items-center"
                  style={{
                    width: '228.41px',
                    height: '24px',
                    left: '0px',
                    top: '36px',
                    borderRadius: '0px'
                  }}
                >
                  <div 
                    className="absolute"
                    style={{
                      width: '8px',
                      height: '8px',
                      left: '0px',
                      top: '8px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  />
                  <span 
                    className="absolute"
                    style={{
                      width: '188px',
                      height: '24px',
                      left: '20px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      color: '#4B5563'
                    }}
                  >
                    Frequent scope changes
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Time & Deadlines Card */}
          <div 
            className="absolute"
            style={{
              width: '264px',
              height: '208px',
              left: '296px',
              top: '0px',
              borderRadius: '0px'
            }}
          >
            {/* Icon with Gradient */}
            <div 
              className="absolute flex items-center justify-center"
              style={{
                width: '80px',
                height: '80px',
                left: '92px',
                top: '0px',
                background: 'linear-gradient(135deg, #98C85A 0%, #7CA449 70.71%)',
                boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 10px 15px rgba(0, 0, 0, 0.1)',
                borderRadius: '9999px'
              }}
            >
              <svg 
                className="absolute"
                style={{
                  width: '24px',
                  height: '24px',
                  left: '28px',
                  top: '28px'
                }}
                viewBox="0 0 24 24" 
                fill="none"
              >
                <path d="M0 0h24v24H0z" fill="#FFFFFF"/>
              </svg>
            </div>

            {/* Content */}
            <div 
              className="absolute"
              style={{
                width: '169.03px',
                height: '104px',
                left: '47.48px',
                top: '104px',
                borderRadius: '0px'
              }}
            >
              <h3 
                className="absolute"
                style={{
                  width: '170px',
                  height: '28px',
                  left: '0px',
                  top: '0px',
                  fontFamily: 'Inter',
                  fontWeight: 700,
                  fontSize: '20px',
                  lineHeight: '28px',
                  textAlign: 'center',
                  color: '#111827'
                }}
              >
                Time & Deadlines
              </h3>

              <div 
                className="absolute"
                style={{
                  width: '169.03px',
                  height: '60px',
                  left: '0px',
                  top: '44px',
                  borderRadius: '0px'
                }}
              >
                <div 
                  className="absolute flex items-center"
                  style={{
                    width: '169.03px',
                    height: '24px',
                    left: '0px',
                    top: '0px',
                    borderRadius: '0px'
                  }}
                >
                  <div 
                    className="absolute"
                    style={{
                      width: '8px',
                      height: '8px',
                      left: '0px',
                      top: '8px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  />
                  <span 
                    className="absolute"
                    style={{
                      width: '121px',
                      height: '24px',
                      left: '20px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      color: '#4B5563'
                    }}
                  >
                    Tight schedules
                  </span>
                </div>

                <div 
                  className="absolute flex items-center"
                  style={{
                    width: '169.03px',
                    height: '24px',
                    left: '0px',
                    top: '36px',
                    borderRadius: '0px'
                  }}
                >
                  <div 
                    className="absolute"
                    style={{
                      width: '8px',
                      height: '8px',
                      left: '0px',
                      top: '8px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  />
                  <span 
                    className="absolute"
                    style={{
                      width: '142px',
                      height: '24px',
                      left: '20px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      color: '#4B5563'
                    }}
                  >
                    Unforeseen delays
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Team & Communication Card */}
          <div 
            className="absolute"
            style={{
              width: '264px',
              height: '208px',
              left: '592px',
              top: '0px',
              borderRadius: '0px'
            }}
          >
            {/* Icon with Gradient */}
            <div 
              className="absolute flex items-center justify-center"
              style={{
                width: '80px',
                height: '80px',
                left: '92px',
                top: '0px',
                background: 'linear-gradient(135deg, #98C85A 0%, #82AA4F 70.71%)',
                boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 10px 15px rgba(0, 0, 0, 0.1)',
                borderRadius: '9999px'
              }}
            >
              <svg 
                className="absolute"
                style={{
                  width: '30px',
                  height: '24px',
                  left: '25px',
                  top: '28px'
                }}
                viewBox="0 0 30 24" 
                fill="none"
              >
                <path d="M0 0h30v24H0z" fill="#FFFFFF"/>
              </svg>
            </div>

            {/* Content */}
            <div 
              className="absolute"
              style={{
                width: '243.36px',
                height: '104px',
                left: '10.31px',
                top: '104px',
                borderRadius: '0px'
              }}
            >
              <h3 
                className="absolute"
                style={{
                  width: '237px',
                  height: '28px',
                  left: '5.88px',
                  top: '0px',
                  fontFamily: 'Inter',
                  fontWeight: 700,
                  fontSize: '20px',
                  lineHeight: '28px',
                  textAlign: 'center',
                  color: '#111827'
                }}
              >
                Team & Communication
              </h3>

              <div 
                className="absolute"
                style={{
                  width: '243.36px',
                  height: '60px',
                  left: '0px',
                  top: '44px',
                  borderRadius: '0px'
                }}
              >
                <div 
                  className="absolute flex items-center"
                  style={{
                    width: '243.36px',
                    height: '24px',
                    left: '0px',
                    top: '0px',
                    borderRadius: '0px'
                  }}
                >
                  <div 
                    className="absolute"
                    style={{
                      width: '8px',
                      height: '8px',
                      left: '0px',
                      top: '8px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  />
                  <span 
                    className="absolute"
                    style={{
                      width: '222px',
                      height: '24px',
                      left: '20px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      color: '#4B5563'
                    }}
                  >
                    Misalignment between teams
                  </span>
                </div>

                <div 
                  className="absolute flex items-center"
                  style={{
                    width: '243.36px',
                    height: '24px',
                    left: '0px',
                    top: '36px',
                    borderRadius: '0px'
                  }}
                >
                  <div 
                    className="absolute"
                    style={{
                      width: '8px',
                      height: '8px',
                      left: '0px',
                      top: '8px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  />
                  <span 
                    className="absolute"
                    style={{
                      width: '224px',
                      height: '24px',
                      left: '20px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      color: '#4B5563'
                    }}
                  >
                    Limited stakeholder feedback
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Resources & Technology Card */}
          <div 
            className="absolute"
            style={{
              width: '264px',
              height: '208px',
              left: '888px',
              top: '0px',
              borderRadius: '0px'
            }}
          >
            {/* Icon with Gradient */}
            <div 
              className="absolute flex items-center justify-center"
              style={{
                width: '80px',
                height: '80px',
                left: '92px',
                top: '0px',
                background: 'linear-gradient(135deg, #98C85A 0%, #7CA449 70.71%)',
                boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 10px 15px rgba(0, 0, 0, 0.1)',
                borderRadius: '9999px'
              }}
            >
              <svg 
                className="absolute"
                style={{
                  width: '30px',
                  height: '24px',
                  left: '25px',
                  top: '28px'
                }}
                viewBox="0 0 30 24" 
                fill="none"
              >
                <path d="M0.57% 1.56% 1.25% 0.72%" fill="#FFFFFF"/>
              </svg>
            </div>

            {/* Content */}
            <div 
              className="absolute"
              style={{
                width: '241.19px',
                height: '104px',
                left: '11.41px',
                top: '104px',
                borderRadius: '0px'
              }}
            >
              <h3 
                className="absolute"
                style={{
                  width: '242px',
                  height: '28px',
                  left: '0px',
                  top: '0px',
                  fontFamily: 'Inter',
                  fontWeight: 700,
                  fontSize: '20px',
                  lineHeight: '28px',
                  textAlign: 'center',
                  color: '#111827'
                }}
              >
                Resources & Technology
              </h3>

              <div 
                className="absolute"
                style={{
                  width: '241.19px',
                  height: '60px',
                  left: '0px',
                  top: '44px',
                  borderRadius: '0px'
                }}
              >
                <div 
                  className="absolute flex items-center"
                  style={{
                    width: '241.19px',
                    height: '24px',
                    left: '0px',
                    top: '0px',
                    borderRadius: '0px'
                  }}
                >
                  <div 
                    className="absolute"
                    style={{
                      width: '8px',
                      height: '8px',
                      left: '0px',
                      top: '8px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  />
                  <span 
                    className="absolute"
                    style={{
                      width: '144px',
                      height: '24px',
                      left: '20px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      color: '#4B5563'
                    }}
                  >
                    Budget constraints
                  </span>
                </div>

                <div 
                  className="absolute flex items-center"
                  style={{
                    width: '241.19px',
                    height: '24px',
                    left: '0px',
                    top: '36px',
                    borderRadius: '0px'
                  }}
                >
                  <div 
                    className="absolute"
                    style={{
                      width: '8px',
                      height: '8px',
                      left: '0px',
                      top: '8px',
                      background: '#98C85A',
                      borderRadius: '9999px'
                    }}
                  />
                  <span 
                    className="absolute"
                    style={{
                      width: '197px',
                      height: '24px',
                      left: '20px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      color: '#4B5563'
                    }}
                  >
                    Integration with new tools
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outstanding Results Section */}
      <section className="py-16 px-4 bg-gray-100" style={{ marginTop: '1100px' }}>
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
      <section 
        className="absolute"
        style={{
          width: '1440px',
          height: '640px',
          left: '1px',
          top: '3119px', // Increased from 3019px to 3119px to maintain spacing
          background: '#FFFFFF',
          borderRadius: '0px'
        }}
      >
        {/* Main Content Container */}
        <div 
          className="absolute"
          style={{
            width: '1280px',
            height: '512px',
            left: '80px',
            top: '64px',
            borderRadius: '0px'
          }}
        >
          <div 
            className="absolute"
            style={{
              width: '896px',
              height: '512px',
              left: '192px',
              top: '0px',
              borderRadius: '0px'
            }}
          >
            {/* Testimonial Content Container */}
            <div 
              className="absolute"
              style={{
                width: '896px',
                height: '352px',
                left: '0px',
                top: '0px',
                borderRadius: '0px'
              }}
            >
              {/* Profile Image */}
              <img 
                src={assets.Profile_Pic1}
                alt="Jane Dow"
                className="absolute"
                style={{
                  width: '96px',
                  height: '96px',
                  left: '400px',
                  top: '0px',
                  borderRadius: '9999px',
                  objectFit: 'cover'
                }}
              />

              {/* Testimonial Quote */}
              <blockquote 
                className="absolute"
                style={{
                  width: '883px',
                  height: '156px',
                  left: '13.44px',
                  top: '120px',
                  fontFamily: 'Inter',
                  fontWeight: 500,
                  fontSize: '24px',
                  lineHeight: '39px',
                  textAlign: 'center',
                  color: '#111827'
                }}
              >
                "DataFlow didn't just provide us with analytics – they transformed our entire approach to customer engagement. The results speak for themselves: 340% revenue growth in just 6 months. It's been absolutely game-changing for our business."
              </blockquote>

              {/* Author Name */}
              <div 
                className="absolute"
                style={{
                  width: '896px',
                  height: '28px',
                  left: '0px',
                  top: '300px',
                  borderRadius: '0px'
                }}
              >
                <p 
                  className="absolute"
                  style={{
                    width: '107px',
                    height: '28px',
                    left: '397.14px',
                    top: '3px',
                    fontFamily: 'Inter',
                    fontWeight: 700,
                    fontSize: '18px',
                    lineHeight: '22px',
                    textAlign: 'center',
                    color: '#111827'
                  }}
                >
                  Jane Dow
                </p>
              </div>

              {/* Author Title */}
              <div 
                className="absolute"
                style={{
                  width: '896px',
                  height: '24px',
                  left: '0px',
                  top: '328px',
                  borderRadius: '0px'
                }}
              >
                <p 
                  className="absolute"
                  style={{
                    width: '229px',
                    height: '24px',
                    left: '336.47px',
                    top: '2px',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '19px',
                    textAlign: 'center',
                    color: '#4B5563'
                  }}
                >
                  CEO & Co-founder, TechCorp
                </p>
              </div>
            </div>

            {/* Statistics Cards Container */}
            <div 
              className="absolute"
              style={{
                width: '896px',
                height: '112px',
                left: '0px',
                top: '400px',
                borderRadius: '0px'
              }}
            >
              {/* 98% Customer Satisfaction Card */}
              <div 
                className="absolute"
                style={{
                  width: '277.33px',
                  height: '112px',
                  left: '0px',
                  top: '0px',
                  background: '#E5E7EB',
                  borderRadius: '12px'
                }}
              >
                <div 
                  className="absolute"
                  style={{
                    width: '229.33px',
                    height: '36px',
                    left: '24px',
                    top: '24px',
                    borderRadius: '0px'
                  }}
                >
                  <h3 
                    className="absolute"
                    style={{
                      width: '75px',
                      height: '36px',
                      left: '79.92px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 700,
                      fontSize: '30px',
                      lineHeight: '36px',
                      textAlign: 'center',
                      color: '#98C85A'
                    }}
                  >
                    98%
                  </h3>
                </div>

                <div 
                  className="absolute"
                  style={{
                    width: '229.33px',
                    height: '20px',
                    left: '24px',
                    top: '68px',
                    borderRadius: '0px'
                  }}
                >
                  <p 
                    className="absolute"
                    style={{
                      width: '152px',
                      height: '20px',
                      left: '41.64px',
                      top: '1px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '17px',
                      textAlign: 'center',
                      color: '#4B5563'
                    }}
                  >
                    Customer Satisfaction
                  </p>
                </div>
              </div>

              {/* 24/7 Real-time Monitoring Card */}
              <div 
                className="absolute"
                style={{
                  width: '277.33px',
                  height: '112px',
                  left: '309.33px',
                  top: '0px',
                  background: '#E5E7EB',
                  borderRadius: '12px'
                }}
              >
                <div 
                  className="absolute"
                  style={{
                    width: '229.33px',
                    height: '36px',
                    left: '24px',
                    top: '24px',
                    borderRadius: '0px'
                  }}
                >
                  <h3 
                    className="absolute"
                    style={{
                      width: '73px',
                      height: '36px',
                      left: '80.75px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 700,
                      fontSize: '30px',
                      lineHeight: '36px',
                      textAlign: 'center',
                      color: '#98C85A'
                    }}
                  >
                    24/7
                  </h3>
                </div>

                <div 
                  className="absolute"
                  style={{
                    width: '229.33px',
                    height: '20px',
                    left: '24px',
                    top: '68px',
                    borderRadius: '0px'
                  }}
                >
                  <p 
                    className="absolute"
                    style={{
                      width: '144px',
                      height: '20px',
                      left: '45.5px',
                      top: '1px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '17px',
                      textAlign: 'center',
                      color: '#4B5563'
                    }}
                  >
                    Real-time Monitoring
                  </p>
                </div>
              </div>

              {/* ROI 15x Return on Investment Card */}
              <div 
                className="absolute"
                style={{
                  width: '277.34px',
                  height: '112px',
                  left: '618.66px',
                  top: '0px',
                  background: '#E5E7EB',
                  borderRadius: '12px'
                }}
              >
                <div 
                  className="absolute"
                  style={{
                    width: '229.34px',
                    height: '36px',
                    left: '24px',
                    top: '24px',
                    borderRadius: '0px'
                  }}
                >
                  <h3 
                    className="absolute"
                    style={{
                      width: '57px',
                      height: '36px',
                      left: '89.05px',
                      top: '0px',
                      fontFamily: 'Inter',
                      fontWeight: 700,
                      fontSize: '30px',
                      lineHeight: '36px',
                      textAlign: 'center',
                      color: '#98C85A'
                    }}
                  >
                    ROI
                  </h3>
                </div>

                <div 
                  className="absolute"
                  style={{
                    width: '229.34px',
                    height: '20px',
                    left: '24px',
                    top: '68px',
                    borderRadius: '0px'
                  }}
                >
                  <p 
                    className="absolute"
                    style={{
                      width: '172px',
                      height: '20px',
                      left: '31.39px',
                      top: '1px',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '17px',
                      textAlign: 'center',
                      color: '#4B5563'
                    }}
                  >
                    15x Return on Investment
                  </p>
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
      <section 
        className="absolute"
        style={{
          width: '1440px',
          height: '372px',
          left: '-3px',
          top: '4566px', // Increased from 4466px to 4566px to maintain spacing
          background: 'linear-gradient(90deg, #000000 0%, #000000 50%, #98C85A 100%)',
          borderRadius: '0px'
        }}
      >
        {/* Background Overlay */}
        <div 
          className="absolute"
          style={{
            width: '1326px',
            height: '372px',
            left: '0px',
            top: '0px',
            opacity: 0.2,
            borderRadius: '0px'
          }}
        />

        {/* Decorative Circle - Top Right */}
        <div 
          className="absolute"
          style={{
            width: '128px',
            height: '128px',
            left: '1272px',
            top: '40px',
            background: '#FFFFFF',
            borderRadius: '9999px'
          }}
        />

        {/* Decorative Circle - Bottom Left */}
        <div 
          className="absolute"
          style={{
            width: '96px',
            height: '96px',
            left: '40px',
            top: '236px',
            background: '#EDEDED',
            borderRadius: '9999px'
          }}
        />

        {/* Main Content Container */}
        <div 
          className="absolute"
          style={{
            width: '1280px',
            height: '212px',
            left: '80px',
            top: '80px',
            borderRadius: '0px'
          }}
        >
          {/* Main Heading */}
          <h2 
            className="absolute"
            style={{
              width: '905px',
              height: '60px',
              left: '186.2px',
              top: '0px',
              fontFamily: 'Outfit',
              fontWeight: 400,
              fontSize: '48px',
              lineHeight: '48px',
              textAlign: 'center',
              color: '#FFFFFF'
            }}
          >
            Let's Build Your Next Software Experience
          </h2>

          {/* Description */}
          <p 
            className="absolute"
            style={{
              width: '617px',
              height: '56px',
              left: '334.36px',
              top: '72px',
              fontFamily: 'Outfit',
              fontWeight: 400,
              fontSize: '20px',
              lineHeight: '28px',
              textAlign: 'center',
              color: '#E5E7EB'
            }}
          >
            Ready to transform your ideas into powerful software solutions? Let's discuss your project and create something amazing together.
          </p>

          {/* Buttons Container */}
          <div 
            className="absolute"
            style={{
              width: '1232px',
              height: '52px',
              left: '24px',
              top: '160px',
              borderRadius: '0px'
            }}
          >
            {/* Start Your Project Button */}
            <button 
              className="absolute"
              style={{
                width: '192.48px',
                height: '52px',
                left: '423.38px',
                top: '0px',
                background: '#98C85A',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <span 
                className="absolute"
                style={{
                  width: '134px',
                  height: '24px',
                  left: '32px',
                  top: '16px',
                  fontFamily: 'Outfit',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '20px',
                  textAlign: 'center',
                  color: '#FFFFFF'
                }}
              >
                Start Your Project
              </span>
            </button>

            {/* Schedule a Call Button */}
            <button 
              className="absolute"
              style={{
                boxSizing: 'border-box',
                width: '176.77px',
                height: '52px',
                left: '631.86px',
                top: '0px',
                border: '2px solid #FFFFFF',
                borderRadius: '9999px',
                background: 'transparent',
                cursor: 'pointer'
              }}
            >
              <span 
                className="absolute"
                style={{
                  width: '114px',
                  height: '24px',
                  left: '34px',
                  top: '16px',
                  fontFamily: 'Outfit',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '20px',
                  textAlign: 'center',
                  color: '#FFFFFF'
                }}
              >
                Schedule a Call
              </span>
            </button>
          </div>
        </div>
      </section>


    </div>
  )
}

export default CaseStudy