import express from "express";
import { register, login, logout } from "../controllers/auth/auth.controller";
import { googleStart, googleCallback } from "../controllers/auth/authGoogle.controller";
import { verifyEmailLink } from "../controllers/email/verifyEmail.controller";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

router.get("/verify-email", verifyEmailLink);

// Google OAuth
router.get('/google/start', googleStart);
router.get('/google/callback', googleCallback);

//get,post, put, delete
export default router;
