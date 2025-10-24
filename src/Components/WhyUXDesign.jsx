import { assets } from '../assets/assets'

const WhyUXDesign = () => {
  return (
    <section 
      className="py-16 px-4 w-full"
      style={{
        background: 'linear-gradient(180deg, rgba(229, 231, 235, 0.73) 0%, rgba(229, 231, 235, 0.73) 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Content - Image with heading */}
        <div className="flex justify-center">
          <img 
            src={assets.Group73} 
            alt="UI/UX Design Services Overview"
            className="w-full max-w-[1186.88px] h-[606px] object-contain"
          />
        </div>
      </div>
    </section>
  )
}

export default WhyUXDesign