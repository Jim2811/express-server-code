import { Pool } from "pg"
import config from "../config"
export const pool = new Pool({
  connectionString: config.connectionString
})

export const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(35),
        email VARCHAR(35) UNIQUE NOT NULL,
        password VARCHAR(20) NOT NULL,
        isActive BOOLEAN DEFAULT true,
        age INT,
        createdAT TIMESTAMP DEFAULT NOW(),
        update TIMESTAMP DEFAULT NOW()
      )
      `)
    console.log("DB created successfully")
  }
  catch (error) {
    console.log(error)
  }
}

