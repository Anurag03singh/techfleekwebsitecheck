import AboutSocialMediaLinks from './AboutSocialMediaLinks';

const AboutTeamMemberCard = ({ 
  name, 
  role, 
  image, 
  socialLinks 
}) => {
  return (
    <div className="flex flex-col items-center w-full max-w-[322px] mx-auto">
      {/* Profile Image Container */}
      <div className="relative w-full mb-[-60px]">
        <div 
          className="w-[322px] h-[301px] rounded-tr-[30px] overflow-hidden"
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))'
          }}
        />
      </div>
      
      {/* Info Card - Overlapping */}
      <div 
        className="relative z-10 bg-white rounded-[25px] flex flex-col items-center overflow-hidden"
        style={{
          width: '284px',
          height: '140px',
          boxShadow: '0px 0px 23.6px 8px rgba(0, 0, 0, 0.25)'
        }}
      >
        {/* Bottom Gradient Blend */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: '25px',
            background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.9) 100%)'
          }}
        />
        {/* Name */}
        <div
          className="absolute flex items-center text-center"
          style={{
            width: '181.14px',
            height: '37px',
            left: '51px',
            top: '20px',
            fontFamily: 'Red Hat Display',
            fontStyle: 'normal',
            fontWeight: 700,
            fontSize: '24px',
            lineHeight: '37px',
            letterSpacing: '2px',
            color: '#000000',
            justifyContent: 'center'
          }}
        >
          {name}
        </div>

        {/* Role */}
        <div
          className="absolute flex items-center text-center"
          style={{
            width: '77.09px',
            height: '16px',
            left: '103px',
            top: '61px',
            fontFamily: 'Red Hat Display',
            fontStyle: 'normal',
            fontWeight: 400,
            fontSize: '16px',
            lineHeight: '37px',
            letterSpacing: '2px',
            color: '#000000',
            justifyContent: 'center'
          }}
        >
          {role}
        </div>

        {/* Social Media Links */}
        <div
          className="absolute z-10"
          style={{
            width: '157px',
            height: '35px',
            left: '64px',
            top: '95px'
          }}
        >
          <AboutSocialMediaLinks socialLinks={socialLinks} />
        </div>
      </div>
    </div>
  );
};

export default AboutTeamMemberCard;