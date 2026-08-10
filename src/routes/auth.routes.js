import express from "express";
import { login, logout } from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { loginSchema } from "../validations/auth.validation.js";
import { validate } from "../middleware/validate.middleware.js";

const router = express.Router();

router.post("/login", validate(loginSchema), login);

router.post("/logout", authenticate, logout);

export default router;
