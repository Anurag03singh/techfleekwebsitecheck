const TestimonialCard = ({ name, role, testimonial, image, size = 'small', backgroundImage }) => {
  const isLarge = size === 'large';
  
  // Dimensions for text container
  const textBoxWidth = isLarge ? 'w-[346px]' : 'w-[230px]';
  const textBoxHeight = isLarge ? 'h-[171px]' : size === 'small-right' ? 'h-[92px]' : 'h-[84px]';
  const fontSize = isLarge ? 'text-[18px]' : 'text-[12px]';
  const lineHeight = isLarge ? 'leading-[28px]' : 'leading-[18px]';
  
  return (
    <div className={`relative ${isLarge ? 'w-[434px] h-[466px]' : 'w-[343px] h-[377px]'}`} style={{ zIndex: isLarge ? 20 : 10 }}>
      {/* Single background image */}
      <img 
        src={backgroundImage} 
        alt="testimonial background" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Profile Image */}
      <div className={`absolute ${isLarge ? '-top-8' : '-top-6'} left-1/2 -translate-x-1/2 z-30`}>
        <img 
          src={image} 
          alt={name} 
          className={`${isLarge ? 'w-28 h-28' : 'w-24 h-24'} rounded-full border-4 border-white shadow-lg`}
        />
      </div>
      
      {/* Content Container - centered text */}
      <div className={`absolute ${isLarge ? 'top-24' : 'top-20'} left-1/2 -translate-x-1/2 flex flex-col items-center text-center`}>
        {/* Name */}
        <h3 className={`${isLarge ? 'text-xl' : 'text-lg'} font-semibold text-gray-800 mb-1`} style={{ fontFamily: 'Lato, sans-serif' }}>
          {name}
        </h3>
        
        {/* Role */}
        <p className={`text-[#98C85A] ${isLarge ? 'text-base' : 'text-sm'} mb-2`} style={{ fontFamily: 'Lato, sans-serif' }}>
          {role}
        </p>
        
        {/* Quotation Mark Icon */}
        <div className={isLarge ? "-mb-5" : "mb-0"}>
          <svg width={isLarge ? "32" : "24"} height={isLarge ? "32" : "24"} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 8C10 6.89543 9.10457 6 8 6H6C4.89543 6 4 6.89543 4 8V12C4 13.1046 4.89543 14 6 14H8C9.10457 14 10 13.1046 10 12V10C10 9.44772 9.55228 9 9 9H7C6.44772 9 6 8.55228 6 8C6 7.44772 6.44772 7 7 7H8C8.55228 7 9 7.44772 9 8H10Z" fill="#98C85A"/>
            <path d="M20 8C20 6.89543 19.1046 6 18 6H16C14.8954 6 14 6.89543 14 8V12C14 13.1046 14.8954 14 16 14H18C19.1046 14 20 13.1046 20 12V10C20 9.44772 19.5523 9 19 9H17C16.4477 9 16 8.55228 16 8C16 7.44772 16.4477 7 17 7H18C18.5523 7 19 7.44772 19 8H20Z" fill="#98C85A"/>
          </svg>
        </div>
        
        {/* Testimonial content with exact dimensions */}
        <div className={`${textBoxWidth} ${textBoxHeight} flex items-center justify-center`}>
          <p className={`${fontSize} ${lineHeight} text-gray-600 italic text-center`} style={{ fontFamily: 'Lato, sans-serif' }}>
            {testimonial}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;