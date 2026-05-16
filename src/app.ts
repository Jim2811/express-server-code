import express, { type Application, type Request, type Response } from "express"
import { pool } from "./db"
import { userRoute } from "./modules/users/users.route"
const app: Application = express()

app.use(express.json())
app.use(express.text())

app.get('/', (req: Request, res: Response) => {
  res.status(200).json(
    {
      message: "This is home"
    }
  )
})

app.use('/api/users', userRoute)


export default app
