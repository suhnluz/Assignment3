export default function KeyFeatures() {
  const features = [
    {
      title: '1-2 Week Forecast',
      description: 'Predictive forecasts of malaria and dengue transmission risk using climate-driven machine learning models.',
      icon: '📅',
    },
    {
      title: 'Climate Data Integration',
      description: 'Real-time integration of temperature, humidity, and rainfall data to identify potential outbreak conditions.',
      icon: '🌡️',
    },
    {
      title: 'AI-Powered Predictions',
      description: 'Advanced machine learning models analyze climate data, satellite imagery, and mobility patterns.',
      icon: '🤖',
    },
    {
      title: 'Actionable Insights',
      description: 'Tailored insights for decision-makers to support resource allocation and intervention planning.',
      icon: '💡',
    },
  ]

  return (
    <section className="my-12">
      <h2 className="text-3xl font-bold text-earth-800 mb-8 text-center">
        Key Features
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-earth-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-earth-800 mb-3">
              {feature.title}
            </h3>
            <p className="text-earth-700">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}


