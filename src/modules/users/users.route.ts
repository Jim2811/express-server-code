import { Router, type Request, type Response } from "express";
import app from "../../app";
import { pool } from "../../db/db";
import { userController } from "./users.controller";

const router = Router();

router.post('/', userController.createUser)
router.get('/', userController.getAllUser)
router.get('/:id', userController.getSingleUser)
router.put('/:id', userController.updateSingleUser)
router.delete('/:id', userController.deleteUser)

export const userRoute = router