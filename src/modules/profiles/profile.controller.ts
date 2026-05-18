import type { Request, Response } from "express"
import { profileService } from "./profile.service"

const createProfile = async (req: Request, res: Response) => {
    try {
        const result = await profileService.createProfileIntoDB(req.body)
        res.status(201).json({
            success: true,
            message: "Profile created successfully",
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

export const profileController = {
    createProfile
}