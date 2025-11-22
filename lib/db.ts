import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

const dbPath = path.join(process.cwd(), 'database', 'predictions.db')
const dbDir = path.dirname(dbPath)

// Ensure database directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true })
}

let db: Database.Database | null = null

function getDb(): Database.Database {
  if (!db) {
    db = new Database(dbPath)
    initializeDb(db)
  }
  return db
}

function initializeDb(database: Database.Database) {
  // Create predictions table
  database.exec(`
    CREATE TABLE IF NOT EXISTS risk_predictions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      region TEXT NOT NULL,
      disease_type TEXT NOT NULL,
      risk_level TEXT NOT NULL,
      risk_score INTEGER NOT NULL,
      forecast_date TEXT NOT NULL,
      temperature REAL,
      humidity REAL,
      rainfall REAL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS quick_stats (
      id INTEGER PRIMARY KEY,
      total_hotspots INTEGER DEFAULT 0,
      high_risk_areas INTEGER DEFAULT 0,
      forecast_days INTEGER DEFAULT 14,
      diseases_tracked INTEGER DEFAULT 2
    );
  `)

  // Check if data already exists
  const count = database.prepare('SELECT COUNT(*) as count FROM risk_predictions').get() as { count: number }
  
  if (count.count === 0) {
    // Insert sample data
    const insert = database.prepare(`
      INSERT INTO risk_predictions 
      (region, disease_type, risk_level, risk_score, forecast_date, temperature, humidity, rainfall)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)

    const sampleData = [
      ['Southeast Asia', 'Malaria', 'High', 78, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), 28.5, 85, 120],
      ['Sub-Saharan Africa', 'Malaria', 'Critical', 92, new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), 30.2, 88, 150],
      ['South America', 'Dengue', 'High', 75, new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString(), 27.8, 82, 95],
      ['Central America', 'Dengue', 'Medium', 55, new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString(), 26.3, 75, 60],
      ['South Asia', 'Malaria', 'High', 80, new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(), 29.1, 86, 110],
      ['Caribbean', 'Dengue', 'Medium', 62, new Date(Date.now() + 11 * 24 * 60 * 60 * 1000).toISOString(), 28.7, 78, 85],
      ['West Africa', 'Malaria', 'Critical', 88, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), 31.5, 90, 140],
      ['Southeast Asia', 'Dengue', 'High', 72, new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), 29.3, 84, 105],
      ['East Africa', 'Malaria', 'Medium', 58, new Date(Date.now() + 13 * 24 * 60 * 60 * 1000).toISOString(), 27.2, 80, 70],
      ['Pacific Islands', 'Dengue', 'Low', 35, new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), 25.8, 72, 45],
    ]

    const insertMany = database.transaction((data) => {
      for (const row of data) {
        insert.run(...row)
      }
    })

    insertMany(sampleData)

    // Insert default stats
    database.exec(`
      INSERT OR REPLACE INTO quick_stats (id, total_hotspots, high_risk_areas, forecast_days, diseases_tracked)
      VALUES (1, 10, 4, 14, 2)
    `)
  }
}

export interface RiskPrediction {
  id: number
  region: string
  disease_type: string
  risk_level: string
  risk_score: number
  forecast_date: string
  temperature: number
  humidity: number
  rainfall: number
  created_at: string
}

export interface QuickStats {
  totalHotspots: number
  highRiskAreas: number
  forecastDays: number
  diseasesTracked: number
}

export function getRiskPredictions(): RiskPrediction[] {
  const database = getDb()
  return database.prepare('SELECT * FROM risk_predictions ORDER BY risk_score DESC').all() as RiskPrediction[]
}

export function getQuickStats(): QuickStats {
  const database = getDb()
  const stats = database.prepare('SELECT * FROM quick_stats WHERE id = 1').get() as {
    total_hotspots: number
    high_risk_areas: number
    forecast_days: number
    diseases_tracked: number
  }

  return {
    totalHotspots: stats?.total_hotspots || 0,
    highRiskAreas: stats?.high_risk_areas || 0,
    forecastDays: stats?.forecast_days || 14,
    diseasesTracked: stats?.diseases_tracked || 2,
  }
}


