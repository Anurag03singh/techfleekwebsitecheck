import { assets } from '../assets/assets'

const PricingCards = () => {
  const pricingData = [
    {
      id: 1,
      cardImage: assets.Group82
    },
    {
      id: 2,
      cardImage: assets.Group83
    },
    {
      id: 3,
      cardImage: assets.Group84
    }
  ]

  return (
    <section className="py-8 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Pricing Cards Grid */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8">
          {pricingData.map((plan) => (
            <div 
              key={plan.id}
              className="w-full max-w-[356px]"
            >
              <img 
                src={plan.cardImage} 
                alt={`Pricing Card ${plan.id}`}
                className="w-full h-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingCards