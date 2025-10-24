import { ArrowRight, Bookmark } from 'lucide-react';

const PortfolioCard = ({ 
  image, 
  imageAlt,
  title, 
  description, 
  category, 
  featured = false 
}) => {
  return (
    <div 
      className="w-[389px] h-[472px] bg-white rounded-[16px] overflow-hidden hover:shadow-xl transition-shadow duration-300"
      style={{
        boxShadow: featured 
          ? '0px 4px 24.8px 4px #98C85A, 0px 10px 15px rgba(0, 0, 0, 0.1)'
          : '0px 10px 15px rgba(0, 0, 0, 0.1)'
      }}
    >
      {/* Image */}
      <div className="w-full h-[256px] bg-black overflow-hidden">
        <img 
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover"
          style={{ width: '389px', height: '256px' }}
        />
      </div>

      {/* Category Badge */}
      <div className="px-[23px] mt-[15px] flex items-center gap-2">
        <Bookmark size={16} color="#374151" />
        <span 
          className="text-[14px] leading-[20px] text-[#374151]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="px-[23px] mt-[24px]">
        <h3 
          className="text-[20px] leading-[28px] text-[#111827] mb-[9px]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {title}
        </h3>
        <p 
          className="text-[16px] leading-[24px] text-[#4B5563]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {description}
        </p>
      </div>

      {/* Read More Link */}
      <div className="px-[23px] mt-[23px]">
        <a 
          href="#"
          className="inline-flex items-center gap-2 text-[16px] leading-[18px] hover:underline transition-all"
          style={{ 
            fontFamily: "'Outfit', sans-serif",
            color: featured ? '#374151' : '#000000'
          }}
        >
          Read More
          <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
};

export default PortfolioCard;