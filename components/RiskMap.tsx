import { getRiskPredictions } from '@/lib/db'

export default async function RiskMap() {
  const predictions = await getRiskPredictions()

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel.toLowerCase()) {
      case 'low':
        return 'bg-risk-low'
      case 'medium':
        return 'bg-risk-medium'
      case 'high':
        return 'bg-risk-high'
      case 'critical':
        return 'bg-risk-critical'
      default:
        return 'bg-earth-300'
    }
  }

  const getRiskTextColor = (riskLevel: string) => {
    switch (riskLevel.toLowerCase()) {
      case 'low':
        return 'text-green-800'
      case 'medium':
        return 'text-yellow-800'
      case 'high':
        return 'text-red-800'
      case 'critical':
        return 'text-red-900'
      default:
        return 'text-earth-800'
    }
  }

  return (
    <div className="bg-earth-50 p-6 rounded-lg shadow-lg">
      <div className="mb-4">
        <p className="text-earth-700 mb-4">
          Color-coded risk predictions for the next 1-2 weeks. Click on any region to view detailed information.
        </p>
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-risk-low rounded"></div>
            <span className="text-sm text-earth-700">Low Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-risk-medium rounded"></div>
            <span className="text-sm text-earth-700">Medium Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-risk-high rounded"></div>
            <span className="text-sm text-earth-700">High Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-risk-critical rounded"></div>
            <span className="text-sm text-earth-700">Critical Risk</span>
          </div>
        </div>
      </div>

      {/* Map Visualization - Using a grid layout to represent regions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {predictions.map((prediction) => (
          <div
            key={prediction.id}
            className={`${getRiskColor(prediction.risk_level)} p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer border-2 border-earth-800`}
          >
            <h3 className="font-bold text-lg mb-2 text-white">
              {prediction.region}
            </h3>
            <div className="space-y-1 text-white text-sm">
              <p>
                <span className="font-semibold">Disease:</span> {prediction.disease_type}
              </p>
              <p>
                <span className="font-semibold">Risk Level:</span>{' '}
                <span className={`font-bold ${getRiskTextColor(prediction.risk_level)} bg-white px-2 py-1 rounded`}>
                  {prediction.risk_level.toUpperCase()}
                </span>
              </p>
              <p>
                <span className="font-semibold">Risk Score:</span> {prediction.risk_score}/100
              </p>
              <p>
                <span className="font-semibold">Forecast Date:</span>{' '}
                {new Date(prediction.forecast_date).toLocaleDateString()}
              </p>
              <p>
                <span className="font-semibold">Temperature:</span> {prediction.temperature}°C
              </p>
              <p>
                <span className="font-semibold">Humidity:</span> {prediction.humidity}%
              </p>
            </div>
          </div>
        ))}
      </div>

      {predictions.length === 0 && (
        <div className="text-center py-8 text-earth-600">
          <p>No risk predictions available at this time.</p>
        </div>
      )}
    </div>
  )
}


