import { assets } from '../assets/assets'

const ProductCTA = () => {
  return (
    <section className="relative -mt-20 mb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div 
          className="relative"
          style={{
            height: '320px'
          }}
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${assets.Group520})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in'
            }}
          />
          
          {/* Content */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
            <h2 
              className="text-white font-bold text-[28px] md:text-[36px] lg:text-[40px] leading-tight mb-6 max-w-[800px]"
              style={{
                fontFamily: "'Red Hat Display', sans-serif",
                letterSpacing: '1px'
              }}
            >
              Your Product, Effortlessly Usable From Insight to Interface in Weeks
            </h2>

            <button 
              className="bg-[#98C85A] text-white font-semibold text-[16px] px-8 py-3 rounded-full hover:opacity-90 transition-opacity shadow-lg"
              style={{
                fontFamily: "'Outfit', sans-serif"
              }}
            >
              See More Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductCTA