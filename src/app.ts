import express, { type Application, type NextFunction, type Request, type Response } from "express"
import { userRoute } from "./modules/users/users.route"
import { profileRoute } from "./modules/profiles/profile.route"
import { authRouter } from "./modules/auth/auth.route"
import CookieParser from "cookie-parser"
import cors from "cors"
import { globalErrorHandler } from "./middleware/globalErrorHandler"


const app: Application = express()
app.use(cors({
  origin: "http://localhost:5000"
}))
app.use(CookieParser())
app.use(express.json())
app.use(express.text())
app.use(globalErrorHandler);
app.get('/', (req: Request, res: Response) => {
  res.status(200).json(
    {
      message: "This is home"
    }
  )
})

app.use('/api/users', userRoute)
app.use('/api/profile', profileRoute)
app.use('/api/auth', authRouter)


export default app
