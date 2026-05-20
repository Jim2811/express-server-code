import dotenv from "dotenv"
import path from "path"

dotenv.config({
    path: path.join(process.cwd(), ".env")
})

const config = {
    connectionString : process.env.connectionString as string,
    port : process.env.PORT,
    JWTSecret: process.env.JWTSecret,
    refreshSecret: process.env.refreshSecret
}

export default config