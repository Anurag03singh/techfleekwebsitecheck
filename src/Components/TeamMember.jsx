import type { FC } from 'react';
import { Linkedin, Facebook, Github, Mail } from 'lucide-react';

interface SocialLinks {
  linkedin?: string;
  facebook?: string;
  github?: string;
  email?: string;
}

interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
  badge?: string;
  socialLinks: SocialLinks;
}

const TeamMember: FC<TeamMemberProps> = ({ name, role, image, badge, socialLinks }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-[350px] mx-auto">
      {/* Card Container */}
      <div className="relative w-full bg-white rounded-[30px] overflow-visible shadow-[0px_4px_20px_rgba(0,0,0,0.15)] hover:shadow-[0px_8px_30px_rgba(0,0,0,0.2)] transition-shadow duration-300">
        {/* Profile Image with Badge */}
        <div className="relative w-full h-[380px]">
          <img 
            src={image}
            alt={name}
            className="w-full h-full object-cover rounded-t-[30px]"
          />
          {/* Badge overlay */}
          {badge && (
            <div className="absolute top-4 right-4">
              <img 
                src={badge} 
                alt="Badge" 
                className="w-[60px] h-[60px] object-contain drop-shadow-lg"
              />
            </div>
          )}
        </div>
        
        {/* Info Card - Overlapping the image */}
        <div 
          className="relative -mt-[58px] mx-auto mb-0 w-[284px] h-[116px] bg-white rounded-[25px] z-10"
          style={{
            boxShadow: '0px 0px 23.6px 8px rgba(0, 0, 0, 0.25)'
          }}
        >
          {/* Name and Role */}
          <div className="text-center pt-[20px]">
            <h3 
              className="font-bold text-[24px] leading-[37px] tracking-[2px] text-black"
              style={{ fontFamily: "'Red Hat Display', sans-serif" }}
            >
              {name}
            </h3>
            <p 
              className="font-normal text-[16px] leading-[16px] tracking-[2px] text-black"
              style={{ fontFamily: "'Red Hat Display', sans-serif" }}
            >
              {role}
            </p>
          </div>

          {/* Social Links - Inside the card at bottom */}
          <div className="flex gap-[14px] items-center justify-center mt-[8px]">
          {socialLinks.linkedin && (
            <a 
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-[28px] h-[28px] rounded-full bg-[#0A66C2] flex items-center justify-center hover:scale-110 transition-transform duration-200"
              style={{
                boxShadow: '0px 1px 10.3px 1px rgba(152, 200, 90, 0.5)'
              }}
              aria-label="LinkedIn"
            >
              <Linkedin size={16} color="white" fill="white" />
            </a>
          )}
          {socialLinks.facebook && (
            <a 
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-[28px] h-[28px] rounded-full bg-[#1877F2] flex items-center justify-center hover:scale-110 transition-transform duration-200"
              style={{
                boxShadow: '0px 1px 10.3px 1px rgba(152, 200, 90, 0.5)'
              }}
              aria-label="Facebook"
            >
              <Facebook size={16} color="white" fill="white" />
            </a>
          )}
          {socialLinks.github && (
            <a 
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-[28px] h-[28px] rounded-full bg-[#181717] flex items-center justify-center hover:scale-110 transition-transform duration-200"
              style={{
                boxShadow: '0px 1px 10.3px 1px rgba(152, 200, 90, 0.5)'
              }}
              aria-label="GitHub"
            >
              <Github size={16} color="white" fill="white" />
            </a>
          )}
          {socialLinks.email && (
            <a 
              href={`mailto:${socialLinks.email}`}
              className="w-[28px] h-[28px] rounded-full bg-gradient-to-br from-[#EA4335] via-[#FBBC05] to-[#34A853] flex items-center justify-center hover:scale-110 transition-transform duration-200"
              style={{
                boxShadow: '0px 1px 10.3px 1px rgba(152, 200, 90, 0.5)'
              }}
              aria-label="Email"
            >
              <Mail size={16} color="white" />
            </a>
          )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamMember;