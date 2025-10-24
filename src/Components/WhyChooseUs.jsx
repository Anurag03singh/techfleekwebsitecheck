import { assets } from '../assets/assets';

const SkillProgressBar = ({ skill, percentage }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span
          className="font-bold text-black tracking-[2px]"
          style={{
            fontFamily: 'Red Hat Display, sans-serif',
            fontSize: '16px',
            lineHeight: '31px'
          }}
        >
          {skill}
        </span>
        <span
          className="font-normal text-black tracking-[2px] text-right"
          style={{
            fontFamily: 'Red Hat Display, sans-serif',
            fontSize: '16px',
            lineHeight: '31px'
          }}
        >
          {percentage}%
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="relative w-full h-2 bg-gray-200 rounded-full">
        {/* Green Progress Bar */}
        <div
          className="h-2 bg-[#98C85A] rounded-full relative"
          style={{ width: `${percentage}%` }}
        >
          {/* Green Dot at the end */}
          <div
            className="absolute w-2 h-2 bg-[#98C85A] rounded-full"
            style={{
              right: '-4px',
              top: '50%',
              transform: 'translateY(-50%)'
            }}
          />
        </div>
      </div>
    </div>
  );
};

const ValueCard = ({
  number,
  title,
  description,
  hasCornerTriangle = false,
  trianglePosition = 'top-right'
}) => {
  return (
    <div className="relative" style={{ width: '308px', height: '135px' }}>
      {/* Main Card */}
      <div
        className="absolute bg-white rounded-[12px]"
        style={{
          width: '308px',
          height: '135px',
          left: '0px',
          top: '0px',
          boxShadow: '0px 5px 19.3px 8px rgba(152, 200, 90, 0.64)'
        }}
      >
        {/* Corner Triangle - Top Right */}
        {hasCornerTriangle && trianglePosition === 'top-right' && (
          <div
            className="absolute rounded-[12px]"
            style={{
              width: '115px',
              height: '92px',
              left: '193px',
              top: '0px',
              background: 'linear-gradient(180deg, #000000 0%, #98C85A 72.83%)'
            }}
          />
        )}

        {/* Corner Triangle - Bottom Right */}
        {hasCornerTriangle && trianglePosition === 'bottom-right' && (
          <div
            className="absolute rounded-[12px]"
            style={{
              width: '159.5px',
              height: '127px',
              left: '148.5px',
              top: '0px',
              background: 'linear-gradient(180deg, #98C85A 0%, #000000 73.23%)'
            }}
          />
        )}

        {/* Card 2 Special Rectangle */}
        {number === '2' && (
          <div
            className="absolute rounded-[12px]"
            style={{
              width: '164px',
              height: '41px',
              left: '144px',
              top: '96px',
              background: 'linear-gradient(90deg, #98C85A 5.81%, #000000 100%)'
            }}
          />
        )}

        {/* Numbered Badge - Ellipse 27 */}
        <div
          className="absolute"
          style={{
            width: '41px',
            height: '41px',
            left: '22px',
            top: '13px',
            background: 'linear-gradient(180deg, #98C85A 0%, #000000 100%)',
            borderRadius: '50%'
          }}
        >
          <span
            className="absolute flex items-center text-center"
            style={{
              width: '26px',
              height: '19px',
              left: '7px',
              top: '11px',
              fontFamily: 'Red Hat Display',
              fontStyle: 'normal',
              fontWeight: 800,
              fontSize: '20px',
              lineHeight: '31px',
              letterSpacing: '2px',
              color: '#FFFFFF',
              justifyContent: 'center'
            }}
          >
            {number}
          </span>
        </div>

        {/* Title */}
        <div
          className="absolute flex items-center"
          style={{
            width: '192px',
            height: '26px',
            left: number === '1' ? '72.32px' : number === '2' ? '71px' : '74px',
            top: number === '3' ? '23px' : '26px',
            fontFamily: 'Red Hat Display',
            fontStyle: 'normal',
            fontWeight: 700,
            fontSize: '15px',
            lineHeight: '5px',
            letterSpacing: '2px',
            color: '#000000'
          }}
        >
          {title}
        </div>

        {/* Description */}
        <div
          className="absolute flex items-center"
          style={{
            width: number === '2' ? '228px' : number === '3' ? '175px' : '192px',
            height: number === '3' ? '56px' : '62px',
            left: number === '1' ? '72.32px' : number === '2' ? '71px' : '74px',
            top: number === '2' ? '57px' : '54px',
            fontFamily: 'Red Hat Display',
            fontStyle: 'normal',
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: number === '3' ? '19px' : '17px',
            letterSpacing: '2px',
            color: '#000000'
          }}
        >
          {description}
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ label, value }) => {
  return (
    <div className="flex flex-col items-center">
      {/* Label */}
      <div
        className="text-[#E5E7EB] font-bold tracking-[2px] mb-4"
        style={{
          fontFamily: 'Red Hat Display, sans-serif',
          fontSize: '16px',
          lineHeight: '31px'
        }}
      >
        {label}
      </div>

      {/* Value with Gradient */}
      <div
        className="font-bold tracking-[2px] text-center"
        style={{
          fontFamily: 'Red Hat Display, sans-serif',
          fontSize: '48px',
          lineHeight: '31px',
          background: 'linear-gradient(90deg, #E5E7EB 0%, #98C85A 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}
      >
        {value}
      </div>
    </div>
  );
};

const WhyChooseUs = () => {
  const skillsData = [
    { skill: 'UI/UX design', percentage: 90 },
    { skill: 'Frontend Development', percentage: 85 },
    { skill: 'Backend Development', percentage: 80 },
    { skill: 'Website Performance Optimization', percentage: 75 },
    { skill: 'Custom Software Solutions', percentage: 70 }
  ];

  return (
    <div
      className="relative mx-auto"
      style={{
        width: '1448px',
        height: '1183px',
        maxWidth: '100%'
      }}
    >
      {/* Value Cards Section - Original Design with Increased Spacing */}
      <div
        className="relative z-20 flex justify-center items-center mb-8"
        style={{
          marginTop: '-80px',
          marginBottom: '-67.5px'
        }}
      >
        {/* Card 1 - Why-1 */}
        <div style={{ width: '308px', height: '135px' }}>
          <img
            src={assets.Why1}
            alt="Radical Integrity - Our people truly care for our work and for each other"
            className="w-full h-full object-cover"
            style={{ 
              width: '308px', 
              height: '135px',
              maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in'
            }}
          />
        </div>

        {/* Spacing between cards */}
        <div style={{ width: '150px' }} />

        {/* Card 2 - Why-2 */}
        <div style={{ width: '308px', height: '135px' }}>
          <img
            src={assets.Why2}
            alt="People First - We believe that a culture will build a thriving company"
            className="w-full h-full object-cover"
            style={{ 
              width: '308px', 
              height: '135px',
              maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in'
            }}
          />
        </div>

        {/* Spacing between cards */}
        <div style={{ width: '120px' }} />

        {/* Card 3 - Why-3 */}
        <div style={{ width: '308px', height: '135px' }}>
          <img
            src={assets.Why3}
            alt="Process Perfection - We're driven to becoming the best version of ourselves"
            className="w-full h-full object-cover"
            style={{ 
              width: '308px', 
              height: '135px',
              maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in'
            }}
          />
        </div>
      </div>

      {/* Background Rectangle */}
      <div
        className="absolute left-0 right-0 rounded-none"
        style={{
          top: '45px',
          height: '963px',
          background: 'linear-gradient(180deg, rgba(229, 231, 235, 0.73) 0%, rgba(229, 231, 235, 0.73) 100%)'
        }}
      />

      {/* Content Container */}
      <div className="relative z-10" style={{ paddingTop: '120px' }}>
        {/* Header Section - Single Frame */}
        <div
          className="text-center mb-12 flex flex-col justify-center items-center mx-auto"
          style={{
            width: '1080px',
            height: '111px',
            maxWidth: '100%'
          }}
        >
          {/* WHY CHOOSE US */}
          <div
            className="font-bold tracking-[0.1px] mb-2"
            style={{
              fontFamily: 'Red Hat Display, sans-serif',
              fontSize: '20px',
              lineHeight: '20px',
              background: 'linear-gradient(90deg, #98C85A 0%, #000000 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            WHY CHOOSE US
          </div>

          {/* Main Heading */}
          <h2
            className="font-bold text-black tracking-[2px] text-center"
            style={{
              fontFamily: 'Red Hat Display, sans-serif',
              fontSize: '32px',
              lineHeight: '37px',
              maxWidth: '100%'
            }}
          >
            Your Trusted Partner for Software, UI/UX, and Website Development
          </h2>
        </div>

        {/* Two Column Section */}
        <div
          className="flex gap-12 justify-center items-start mb-16"
          style={{
            maxWidth: '1068px',
            margin: '0 auto 64px'
          }}
        >
          {/* Left Column - Text and Skills */}
          <div
            className="flex flex-col justify-start"
            style={{
              width: '542px',
              height: '450px',
              maxWidth: '100%'
            }}
          >
            {/* Description Text */}
            <p
              className="text-black tracking-[2px] mb-8"
              style={{
                fontFamily: 'Red Hat Display, sans-serif',
                fontWeight: 500,
                fontSize: '20px',
                lineHeight: '31px'
              }}
            >
              From intuitive UI/UX design to robust software solutions to seamless website development, our team of experts crafts digital experiences that combine creativity, technology, and performance.
            </p>

            {/* Skills Progress Bars */}
            <div className="flex-1">
              {skillsData.map((item, index) => (
                <SkillProgressBar
                  key={index}
                  skill={item.skill}
                  percentage={item.percentage}
                />
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div
            className="rounded-[27px] overflow-hidden"
            style={{
              width: '477px',
              height: '454px',
              boxShadow: '0px 108px 146.6px -94px rgba(152, 200, 90, 0.56)',
              marginTop: '40px'
            }}
          >
            <img
              src={assets.Rectangle77}
              alt="Why Choose Us - UI/UX Design and Development Illustration"
              className="w-full h-full object-cover"
              style={{ width: '477px', height: '454px' }}
            />
          </div>
        </div>

        {/* Statistics Bar - Group 7 */}
        <div
          className="relative mx-auto"
          style={{
            width: '1158px',
            height: '258px',
            maxWidth: 'calc(100% - 48px)',
            marginTop: '-20px'
          }}
        >
          {/* Group 7 Background Image */}
          <img
            src={assets.Group7}
            alt="Statistics Background"
            className="w-full h-full object-cover"
            style={{ 
              width: '1158px', 
              height: '258px',
              maskImage: 'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 3%, rgba(0,0,0,0.8) 8%, rgba(0,0,0,1) 12%, rgba(0,0,0,1) 88%, rgba(0,0,0,0.8) 92%, rgba(0,0,0,0.3) 97%, rgba(0,0,0,0) 100%), linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 5%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0.5) 95%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 3%, rgba(0,0,0,0.8) 8%, rgba(0,0,0,1) 12%, rgba(0,0,0,1) 88%, rgba(0,0,0,0.8) 92%, rgba(0,0,0,0.3) 97%, rgba(0,0,0,0) 100%), linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 5%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0.5) 95%, rgba(0,0,0,0) 100%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in'
            }}
          />

          {/* Statistics Content Overlay */}
          <div
            className="absolute inset-0 flex justify-center items-center h-full gap-16"
            style={{
              paddingLeft: '72px',
              paddingRight: '72px'
            }}
          >
            <StatItem label="ACTIVE CLIENTS" value="8+" />
            <StatItem label="PROJECTS DONE" value="100+" />
            <StatItem label="TEAM ADVISORS" value="10+" />
            <StatItem label="GLORIOUS YEARS" value="10+" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;