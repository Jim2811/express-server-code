import type { Request, Response } from "express"
import { profileService } from "./profile.service"
import sendResponse from "../../utility/sendResponse"

const createProfile = async (req: Request, res: Response) => {
    try {
        const result = await profileService.createProfileIntoDB(req.body)
        sendResponse(res, {
            statusCode:201,
            success: true,
            message: "Profile created successfully",
            data: result
        })
    }
    catch (error: any) {
        console.log(error.message)
        sendResponse(res, {
            statusCode:500,
            success: true,
            message: error.message
        })
    }
}

export const profileController = {
    createProfile
}