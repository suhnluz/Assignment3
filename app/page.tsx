import RiskMap from '@/components/RiskMap'
import KeyFeatures from '@/components/KeyFeatures'
import QuickStats from '@/components/QuickStats'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-earth-800 mb-4">
          Climate-Driven Infectious Disease Prediction Platform
        </h1>
        <p className="text-xl text-earth-600 max-w-3xl mx-auto mb-6">
          AI-powered forecasting system designed to predict the spread of climate-sensitive 
          infectious diseases—such as malaria and dengue—1 to 2 weeks in advance.
        </p>
        <p className="text-lg text-earth-700 max-w-2xl mx-auto">
          Empowering public health agencies with actionable, early-warning intelligence 
          to support timely interventions and preventive actions.
        </p>
      </section>

      {/* Quick Stats */}
      <QuickStats />

      {/* Interactive Risk Map Dashboard */}
      <section className="my-12">
        <h2 className="text-3xl font-bold text-earth-800 mb-6 text-center">
          Interactive Risk Map Dashboard
        </h2>
        <RiskMap />
      </section>

      {/* Key Features */}
      <KeyFeatures />
    </div>
  )
}


