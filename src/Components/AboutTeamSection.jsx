import { useState } from 'react';
import AboutTeamMemberCard from './AboutTeamMemberCard';
import AboutPaginationDots from './AboutPaginationDots';

const AboutTeamSection = ({ teamMembers = [] }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = Math.max(0, teamMembers.length - 2); // Show 3 at a time

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-[1110px] mx-auto">
        {/* Header Group */}
        <div className="text-center mb-12">
          <p className="testimonials-gradient-text inline-block mb-4">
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

        {/* Team Cards Grid - Carousel */}
        <div className="relative overflow-hidden mb-10">
          <div 
            className="flex transition-transform duration-500 ease-in-out gap-[50px]"
            style={{ 
              transform: `translateX(-${currentSlide * (100 / 3)}%)`,
            }}
          >
            {teamMembers.map((member) => (
              <div 
                key={member.id} 
                className="flex-shrink-0 w-full md:w-[calc(50%-25px)] lg:w-[calc(33.333%-34px)]"
              >
                <AboutTeamMemberCard
                  name={member.name}
                  role={member.role}
                  image={member.image}
                  socialLinks={member.socialLinks}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        {totalSlides > 0 && (
          <AboutPaginationDots
            total={totalSlides}
            current={currentSlide}
            onChange={setCurrentSlide}
          />
        )}
      </div>
    </section>
  );
};

export default AboutTeamSection;