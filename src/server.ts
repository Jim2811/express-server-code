import express, { type Application, type Request, type Response } from "express"
import { Pool } from "pg"
import config from "./config"
const app: Application = express()
const port = config.port
const pool = new Pool({
  connectionString: config.connectionString
})


app.use(express.json())
app.use(express.text())

const initDB = async () => {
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
initDB()
app.get('/', (req: Request, res: Response) => {
  res.status(200).json(
    {
      message: "This is home"
    }
  )
})
app.post('/api/users', async (req: Request, res: Response) => {
  try {
    const { name, email, password, age } = req.body

    const result = await pool.query(
      `
      INSERT INTO users(name, email, password, age)
      VALUES($1, $2, $3, $4)
      RETURNING *
      `,
      [name, email, password, age]
    )

    res.status(201).json({
      message: "Created successfully",
      data: result.rows[0]
    })

  } catch (error: any) {
    console.log(error.message)
    res.status(500).json({
      message: error.message,
      error: error
    })
  }
})

app.get('/api/users', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `
      SELECT * FROM users
      `
    )
    res.status(200).json({
      success: true,
      message: "found all users successfully",
      data: result.rows
    })
  }
  catch (error: any) {
    console.log(error.message)
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})
app.get('/api/users/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const result = await pool.query(`
      SELECT * FROM users WHERE id=$1
    `, [id])
    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User NOT found"
      })
    }
    res.status(200).json({
      success: true,
      message: "User found",
      data: result.rows[0]
    })
  }
  catch (error: any) {
    console.log(error.message)
    res.status(404).json({
      success: false,
      message: error.message
    })
  }
})
app.put('/api/users/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const {name, email, password, age} = req.body
    const result = await pool.query(`
      UPDATE users SET 
        name=COALESCE($1, name),
        email=COALESCE($2, email),
        password=COALESCE($3, password),
        age=COALESCE($4, age)
        WHERE id=$5
        RETURNING *
    `, [name, email, password, age, id])

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User NOT found"
      })
    }
    res.status(200).json({
      success: true,
      message: "Updated successfully",
      data: result.rows[0]
    })
  }
  catch (error: any) {
    console.log(error.message)
    res.status(404).json({
      success: false,
      message: error.message
    })
  }
})

app.delete('/api/users/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const result = await pool.query(`
      DELETE FROM users WHERE id=$1
    `, [id])

    if (result.rowCount=== 0) {
      res.status(404).json({
        success: false,
        message: "User NOT found"
      })
    }
    res.status(200).json({
      success: true,
      message: "User Deleted successfully",
    })
  }
  catch (error: any) {
    console.log(error.message)
    res.status(404).json({
      success: false,
      message: error.message
    })
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
