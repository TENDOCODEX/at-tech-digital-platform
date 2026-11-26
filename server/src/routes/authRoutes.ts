import { Router } from "express";
import {
    registerUser,
    loginUser
} from "../controllers/authController";

const router = Router();

// Registration endpoint
router.post("/register", registerUser);

// Login endpoint
router.post("/login", loginUser);

export default router;