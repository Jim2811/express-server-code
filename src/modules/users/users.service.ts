import { pool } from "../../db"
import type IUser from "./users.interface"
import bcrypt from "bcrypt";

const createUserIntoDB = async (payload: IUser)=>{
    const { name, email, password, age, role } = payload
    const hashPass = await bcrypt.hashSync(password, 10);
    const result = await pool.query(
      `
      INSERT INTO users(name, email, password, age, role)
      VALUES($1, $2, $3, $4, COALESCE($5, 'user'))
      RETURNING *
      `,
      [name, email, hashPass, age, role]
    )
    delete result.rows[0].password
    return result
}

const getAllUsersFromDB = async () =>{
    const result = await pool.query(
      `
      SELECT * FROM users
      `
    )
    return result
}

const getSingleUserFromDB = async (id:string) =>{
    
    const result = await pool.query(`
      SELECT * FROM users WHERE id=$1
    `, [id])
    return result
}

const updateSingleUserFromDB = async ( payload: IUser, id:string,) =>{
    const {name, email, password, age} = payload
    const result = await pool.query(`
      UPDATE users SET 
        name=COALESCE($1, name),
        email=COALESCE($2, email),
        password=COALESCE($3, password),
        age=COALESCE($4, age)
        WHERE id=$5
        RETURNING *
    `, [name, email, password, age, id])
    return result
}

const deleteUserFromDB = async (id: string) =>{
    const result = await pool.query(`
      DELETE FROM users WHERE id=$1
    `, [id])

    return result
}

export const userService = {
    createUserIntoDB,
    getAllUsersFromDB,
    getSingleUserFromDB,
    updateSingleUserFromDB,
    deleteUserFromDB
}