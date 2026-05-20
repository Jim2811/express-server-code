import { Pool } from "pg"
import config from "../config/config"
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
        password TEXT NOT NULL,
        role VARCHAR(10) DEFAULT 'user',
        isActive BOOLEAN DEFAULT true,
        age INT,
        createdAT TIMESTAMP DEFAULT NOW(),
        update TIMESTAMP DEFAULT NOW()
      )
      `)
    console.log("DB created successfully")

     await pool.query(`
      CREATE TABLE IF NOT EXISTS profiles(
        id SERIAL PRIMARY KEY,
        user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
        bio TEXT,
        address TEXT,
        gender VARCHAR(15),
        phone VARCHAR(15),
        createdAT TIMESTAMP DEFAULT NOW(),
        update TIMESTAMP DEFAULT NOW()
      )
      `)
  }
  catch (error) {
    console.log(error)
  }
}

