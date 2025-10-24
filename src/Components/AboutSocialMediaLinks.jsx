import { Linkedin, Facebook, Github, Mail } from 'lucide-react';

const AboutSocialMediaLinks = ({ socialLinks }) => {
  return (
    <div className="flex gap-[11px] items-center">
      {socialLinks.linkedin && (
        <a 
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="w-[27px] h-[28px] rounded-full bg-[#0A66C2] flex items-center justify-center hover:scale-110 transition-transform duration-200"
          style={{ boxShadow: '0px 1px 10.3px 1px #98C85A' }}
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
          style={{ boxShadow: '0px 1px 10.3px 1px #98C85A' }}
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
          style={{ boxShadow: '0px 1px 10.3px 1px #98C85A' }}
          aria-label="GitHub"
        >
          <Github size={16} color="white" fill="white" />
        </a>
      )}
      {socialLinks.email && (
        <a 
          href={`mailto:${socialLinks.email}`}
          className="w-[28px] h-[28px] rounded-full bg-gradient-to-br from-[#EA4335] via-[#FBBC05] to-[#34A853] flex items-center justify-center hover:scale-110 transition-transform duration-200"
          style={{ boxShadow: '0px 1px 10.3px 1px #98C85A' }}
          aria-label="Email"
        >
          <Mail size={16} color="white" />
        </a>
      )}
    </div>
  );
};

export default AboutSocialMediaLinks;