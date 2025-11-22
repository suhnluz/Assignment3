import { getQuickStats } from '@/lib/db'

export default async function QuickStats() {
    const stats = await getQuickStats()

    return (
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-earth-100 p-6 rounded-lg shadow-md text-center">
                <h3 className="text-2xl font-bold text-earth-800">{stats.totalHotspots}</h3>
                <p className="text-earth-600 mt-2">Active Hotspots</p>
            </div>
            <div className="bg-earth-100 p-6 rounded-lg shadow-md text-center">
                <h3 className="text-2xl font-bold text-risk-high">{stats.highRiskAreas}</h3>
                <p className="text-earth-600 mt-2">High Risk Areas</p>
            </div>
            <div className="bg-earth-100 p-6 rounded-lg shadow-md text-center">
                <h3 className="text-2xl font-bold text-earth-700">{stats.forecastDays}</h3>
                <p className="text-earth-600 mt-2">Forecast Period (Days)</p>
            </div>
            <div className="bg-earth-100 p-6 rounded-lg shadow-md text-center">
                <h3 className="text-2xl font-bold text-earth-700">{stats.diseasesTracked}</h3>
                <p className="text-earth-600 mt-2">Diseases Tracked</p>
            </div>
        </section>
    )
}

