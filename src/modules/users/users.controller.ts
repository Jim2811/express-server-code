import type { Request, Response } from "express"
import { userService } from "./users.service"

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body)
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
}

const getAllUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUsersFromDB()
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
}

const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const result = await userService.getSingleUserFromDB(id as string)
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
}

const updateSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const result = await userService.updateSingleUserFromDB( req.body,id as string)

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
}

const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const result = await userService.deleteUserFromDB(id as string)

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
}

export const userController = {
    createUser,
    getAllUser,
    getSingleUser,
    updateSingleUser,
    deleteUser
}