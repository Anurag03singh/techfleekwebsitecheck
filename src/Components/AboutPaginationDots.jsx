const AboutPaginationDots = ({ total, current, onChange }) => {
  return (
    <div className="flex justify-center items-center gap-[7px]">
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={() => onChange(index)}
          className={`rounded-full transition-all duration-300 ${
            current === index 
              ? 'w-[18px] h-[18px] bg-[#98C85A]' 
              : index === 0 || index === total - 1
              ? 'w-[13px] h-[13px] bg-black/25'
              : 'w-[15px] h-[15px] bg-black/25'
          }`}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default AboutPaginationDots;