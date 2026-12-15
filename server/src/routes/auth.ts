import express from "express";
import asyncHandler from "../middlewares/async";
import { login, register } from "../controllers/auth";

const router = express.Router();

//login
router.post(`/login`, asyncHandler(login));

//register
router.post(`/register`, asyncHandler(register));

export default router;
