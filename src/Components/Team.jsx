import { useState } from 'react';
import TeamMember from './TeamMember';
import { assets } from '../assets/assets';

const Team = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const teamMembers = [
    {
      id: 1,
      name: 'Jane Dow',
      role: 'CEO',
      image: assets.profile,
      badge: assets.Group50,
      socialLinks: {
        linkedin: 'https://linkedin.com',
        facebook: 'https://facebook.com',
        github: 'https://github.com',
        email: 'jane.dow@example.com'
      }
    },
    {
      id: 2,
      name: 'Jane Dow',
      role: 'CEO',
      image: assets.profile,
      badge: assets.Group50,
      socialLinks: {
        linkedin: 'https://linkedin.com',
        facebook: 'https://facebook.com',
        github: 'https://github.com',
        email: 'jane.dow@example.com'
      }
    },
    {
      id: 3,
      name: 'Jane Dow',
      role: 'CEO',
      image: assets.profile,
      badge: assets.Group50,
      socialLinks: {
        linkedin: 'https://linkedin.com',
        facebook: 'https://facebook.com',
        github: 'https://github.com',
        email: 'jane.dow@example.com'
      }
    },
    {
      id: 4,
      name: 'Jane Dow',
      role: 'CTO',
      image: assets.profile,
      badge: assets.Group50,
      socialLinks: {
        linkedin: 'https://linkedin.com',
        facebook: 'https://facebook.com',
        github: 'https://github.com',
        email: 'jane.dow@example.com'
      }
    },
    {
      id: 5,
      name: 'Jane Dow',
      role: 'CFO',
      image: assets.profile,
      badge: assets.Group50,
      socialLinks: {
        linkedin: 'https://linkedin.com',
        facebook: 'https://facebook.com',
        github: 'https://github.com',
        email: 'jane.dow@example.com'
      }
    }
  ];

  const totalSlides = teamMembers.length - 2; // Show 3 at a time

  return (
    <section className="background-img py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1110px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p 
            className="testimonials-gradient-text inline-block mb-4"
          >
            PROFESSIONAL TEAM
          </p>
          <h2 
            className="text-[32px] leading-[37px] font-bold tracking-[2px] text-black mb-6"
            style={{ fontFamily: "'Red Hat Display', sans-serif" }}
          >
            Meet Our Leadership Team
          </h2>
          <p 
            className="text-[20px] leading-[28px] tracking-[2px] text-black max-w-[1094px] mx-auto"
            style={{ fontFamily: "'Red Hat Display', sans-serif" }}
          >
            Our strength lies in our people — passionate designers, developers, and innovators who bring 
            creativity and expertise to every project. With a professional team at the core, we deliver 
            solutions that inspire and perform.
          </p>
        </div>

        {/* Team Members Carousel */}
        <div className="relative overflow-hidden mb-10">
          <div 
            className="flex transition-transform duration-500 ease-in-out gap-6 lg:gap-[40px]"
            style={{ 
              transform: `translateX(-${currentSlide * (100 / 3)}%)`,
            }}
          >
            {teamMembers.map((member) => (
              <div 
                key={member.id} 
                className="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-27px)]"
              >
                <TeamMember
                  name={member.name}
                  role={member.role}
                  image={member.image}
                  badge={member.badge}
                  socialLinks={member.socialLinks}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-[7px]">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`rounded-full transition-all duration-300 ${
                currentSlide === index 
                  ? 'w-[18px] h-[18px] bg-[#98C85A]' 
                  : 'w-[15px] h-[15px] bg-black/25'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;