export default function About() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold text-earth-800 mb-8 text-center">
        About the Platform
      </h1>

      {/* Technical Overview */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-earth-700 mb-4">Technical Overview</h2>
        <div className="bg-earth-50 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-earth-800 mb-3">System Architecture</h3>
          <p className="text-earth-700 mb-4">
            The platform is built using Next.js with a modern front-end stack including 
            React, TypeScript, and Tailwind CSS. The system integrates climate data, 
            satellite imagery, and population mobility patterns to generate predictive forecasts.
          </p>
          
          <h3 className="text-xl font-semibold text-earth-800 mb-3 mt-6">AI Model Description</h3>
          <p className="text-earth-700 mb-4">
            Our AI-based hotspot prediction engine uses machine learning models trained on 
            historical climate and disease transmission data. The models analyze patterns 
            in temperature, humidity, rainfall, and other environmental factors to predict 
            disease spread risk.
          </p>

          <h3 className="text-xl font-semibold text-earth-800 mb-3 mt-6">Data Sources</h3>
          <ul className="list-disc list-inside text-earth-700 space-y-2">
            <li>Climate monitoring stations (temperature, humidity, rainfall)</li>
            <li>Satellite imagery for environmental monitoring</li>
            <li>Population mobility data from anonymized sources</li>
            <li>Historical disease transmission records</li>
          </ul>
        </div>
      </section>

      {/* Model Inputs */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-earth-700 mb-4">Model Inputs</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-earth-50 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-earth-800 mb-3">Climate Variables</h3>
            <ul className="text-earth-700 space-y-2">
              <li>• Temperature (°C)</li>
              <li>• Humidity (%)</li>
              <li>• Rainfall (mm)</li>
              <li>• Wind patterns</li>
            </ul>
          </div>
          
          <div className="bg-earth-50 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-earth-800 mb-3">Satellite Imagery</h3>
            <ul className="text-earth-700 space-y-2">
              <li>• Land use patterns</li>
              <li>• Vegetation indices</li>
              <li>• Water body detection</li>
              <li>• Urban density mapping</li>
            </ul>
          </div>
          
          <div className="bg-earth-50 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-earth-800 mb-3">Population Mobility</h3>
            <ul className="text-earth-700 space-y-2">
              <li>• Movement patterns</li>
              <li>• Population density</li>
              <li>• Migration flows</li>
              <li>• Travel networks</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Prediction Methodology */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-earth-700 mb-4">Prediction Methodology</h2>
        <div className="bg-earth-50 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-earth-800 mb-3">How Predictions Work</h3>
          <p className="text-earth-700 mb-4">
            The system processes real-time and historical data through machine learning algorithms 
            that identify patterns associated with disease outbreaks. These patterns are then 
            used to forecast risk levels for specific geographic regions.
          </p>

          <h3 className="text-xl font-semibold text-earth-800 mb-3 mt-6">Risk Score Calculation</h3>
          <p className="text-earth-700 mb-4">
            Risk scores are calculated on a scale from 0-100, combining multiple factors:
          </p>
          <ul className="list-disc list-inside text-earth-700 space-y-2 mb-4">
            <li>Climate suitability for vector breeding (40%)</li>
            <li>Historical transmission patterns (30%)</li>
            <li>Population mobility and density (20%)</li>
            <li>Environmental conditions (10%)</li>
          </ul>

          <h3 className="text-xl font-semibold text-earth-800 mb-3 mt-6">Forecast Timeline</h3>
          <p className="text-earth-700">
            The platform provides predictions for 1-2 weeks in advance, allowing health 
            authorities sufficient time to prepare and implement preventive measures.
          </p>
        </div>
      </section>

      {/* Use Cases */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-earth-700 mb-4">Use Cases</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-earth-50 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-earth-800 mb-3">Public Health Agencies</h3>
            <p className="text-earth-700">
              Plan resource allocation, vector control programs, and community alerts 
              based on predicted risk levels.
            </p>
          </div>
          
          <div className="bg-earth-50 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-earth-800 mb-3">Epidemiologists</h3>
            <p className="text-earth-700">
              Research climate-disease relationships and validate prediction models 
              using historical data.
            </p>
          </div>
          
          <div className="bg-earth-50 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-earth-800 mb-3">NGOs</h3>
            <p className="text-earth-700">
              Identify high-risk areas for targeted interventions and community 
              health programs.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}


