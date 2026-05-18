import type { Request, Response } from "express"
import { authService } from "./auth.service"

const loginUser = async (req: Request, res: Response) => {
    try {
        const result = await authService.loginUserIntoDB(req.body)

        res.status(201).json({
            success: true,
            message: "Logged In Successfully",
            data: result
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

export const authController = {
    loginUser
}