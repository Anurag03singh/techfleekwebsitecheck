import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TestimonialCard from './TestimonialCard';
import { assets } from '../assets/assets';

const TestimonialsCarousel = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHoveringLeft, setIsHoveringLeft] = useState(false);
  const [isHoveringRight, setIsHoveringRight] = useState(false);
  const hoverTimeoutRef = useRef(null);

  // Background images for the cards
  const backgroundImages = [assets.Group513, assets.Group512, assets.Group511];
  
  // Card sizes pattern: small, large, small-right
  const cardSizes = ['small', 'large', 'small-right'];

  const cardsPerView = 3;
  const totalSlides = Math.ceil(testimonials.length / cardsPerView);

  const nextSlide = () => {
    if (!isTransitioning && currentIndex < totalSlides - 1) {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev + 1);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  const prevSlide = () => {
    if (!isTransitioning && currentIndex > 0) {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev - 1);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  const goToSlide = (index) => {
    if (!isTransitioning && index !== currentIndex) {
      setIsTransitioning(true);
      setCurrentIndex(index);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  // Handle hover on left side
  const handleLeftHover = (isHovering) => {
    setIsHoveringLeft(isHovering);
    if (isHovering && currentIndex > 0) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      hoverTimeoutRef.current = setTimeout(() => {
        prevSlide();
      }, 300);
    } else {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    }
  };

  // Handle hover on right side
  const handleRightHover = (isHovering) => {
    setIsHoveringRight(isHovering);
    if (isHovering && currentIndex < totalSlides - 1) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      hoverTimeoutRef.current = setTimeout(() => {
        nextSlide();
      }, 300);
    } else {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    }
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header with gradient text */}
        <div className="text-center mb-4">
          <p className="testimonials-gradient-text">
            See What Our Clients Say About Us
          </p>
        </div>

        {/* Main heading with navigation arrows */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={`w-10 h-8 flex items-center justify-center rounded-md bg-white shadow-md hover:bg-gray-50 transition-all ${
              currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg'
            }`}
            aria-label="Previous testimonials"
          >
            <ChevronLeft size={20} color="#525252" />
          </button>

          <h2 className="testimonials-heading text-center">
            What Our Clients Say About Us
          </h2>

          <button
            onClick={nextSlide}
            disabled={currentIndex === totalSlides - 1}
            className={`w-10 h-8 flex items-center justify-center rounded-md bg-white shadow-md hover:bg-gray-50 transition-all ${
              currentIndex === totalSlides - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg'
            }`}
            aria-label="Next testimonials"
          >
            <ChevronRight size={20} color="#525252" />
          </button>
        </div>

        {/* Testimonial cards carousel */}
        <div className="relative w-full flex justify-center items-center min-h-[600px] pt-20 pb-8">
          {/* Left hover zone */}
          <div
            className="absolute left-0 top-0 bottom-0 w-1/5 z-10 cursor-pointer"
            onMouseEnter={() => handleLeftHover(true)}
            onMouseLeave={() => handleLeftHover(false)}
          />
          
          {/* Right hover zone */}
          <div
            className="absolute right-0 top-0 bottom-0 w-1/5 z-10 cursor-pointer"
            onMouseEnter={() => handleRightHover(true)}
            onMouseLeave={() => handleRightHover(false)}
          />

          <div className="w-full max-w-[1400px] relative" style={{ overflow: 'visible' }}>
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(calc(-${currentIndex * 100}% + ${isHoveringRight && currentIndex < totalSlides - 1 ? '50px' : isHoveringLeft && currentIndex > 0 ? '-50px' : '0px'}))`,
              }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div
                  key={slideIndex}
                  className="min-w-full flex justify-center items-center gap-4 px-4"
                >
                  {testimonials
                    .slice(slideIndex * cardsPerView, (slideIndex + 1) * cardsPerView)
                    .map((testimonial, idx) => (
                      <TestimonialCard
                        key={testimonial.id}
                        name={testimonial.name}
                        role={testimonial.role}
                        testimonial={testimonial.feedback}
                        image={testimonial.image}
                        size={cardSizes[idx % 3]}
                        backgroundImage={backgroundImages[idx % 3]}
                      />
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? 'bg-[#98C85A] w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;