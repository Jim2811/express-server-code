import { pool } from "../../db/db"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import config from "../../config"
const loginUserIntoDB = async (payload: { email: string, password: string }) => {
    const { email, password } = payload
    const userData = await pool.query(`
            SELECT * FROM users WHERE email=$1
        `, [email])

    const user = userData.rows[0]

    const matchPassword = await bcrypt.compare(password, user.password)
    if (userData.rows.length === 0 || !matchPassword) {
        throw new Error("Invalid Credentials")
    }
    const jwtPayload = {
        id: user.id,
        name:user.name,
        email:user.email,
        isActive: user.isActive
    }
    const accessToken = jwt.sign(jwtPayload, config.JWTSecret as string, {
        expiresIn:"1D"
    })
    return {accessToken}
}
export const authService = {
    loginUserIntoDB
}