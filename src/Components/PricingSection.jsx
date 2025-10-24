const PricingSection = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <p 
            className="font-bold text-[20px] leading-[20px] mb-4"
            style={{
              fontFamily: "'Red Hat Display', sans-serif",
              letterSpacing: '0.1px',
              background: 'linear-gradient(90deg, #98C85A 0%, #000000 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            CHOOSE YOUR PLAN
          </p>
          
          <h2 
            className="font-bold text-[32px] leading-[37px] text-center text-black mb-6 w-full max-w-[1203px]"
            style={{
              fontFamily: "'Red Hat Display', sans-serif",
              letterSpacing: '2px'
            }}
          >
            Flexible UI/UX Pricing
          </h2>
          
          <p 
            className="text-[20px] leading-[28px] text-center text-black w-full max-w-[913px]"
            style={{
              fontFamily: "'Red Hat Display', sans-serif",
              letterSpacing: '2px'
            }}
          >
            Trusted by startups and enterprises—tailored engagement models that fit scope, speed, and budget.
          </p>
        </div>
      </div>
    </section>
  )
}

export default PricingSection