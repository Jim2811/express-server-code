import { response, type Request, type Response } from "express"
import { authService } from "./auth.service"
import sendResponse from "../../utility/sendResponse"

const loginUser = async (req: Request, res: Response) => {
    try {
        const result = await authService.loginUserIntoDB(req.body)
        const {refreshToken} = result
        res.cookie("refreshToken", refreshToken,{
            secure:false,
            httpOnly: true,
            sameSite: 'lax'
        })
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
const refreshToken = async (req: Request, res: Response)=>{
    
    try {
        const result = await authService.generateRefreshToken(req.cookies.refreshToken)
        sendResponse(res, {
            statusCode:201,
            success: true,
            message: "Access Token Generated",
            data: result
        })
    }
    catch (error: any) {
        console.log(error.message)
        sendResponse(res, {
            statusCode:500,
            success: false,
            message: "Access Token Generated",
            data: error.message
        })
    }
}

export const authController = {
    loginUser,
    refreshToken
}