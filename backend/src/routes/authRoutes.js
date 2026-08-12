import express from "express";

import {
  signup,
  signin,
  refresh,
  logout,
  me,
} from "../controllers/authController.js";

import { validate } from "../middleware/validate.js";

import { requireAuth } from "../middleware/auth.js";

import rateLimit from "express-rate-limit";

const router = express.Router();

// const loginLimiter = rateLimit({
//   windowMs: 10 * 60 * 1000, // 10 minutes

//   limit: 3, // Maximum 3 requests

//   standardHeaders: true,

//   legacyHeaders: false,

//   message: {
//     message: "Too many login attempts. Please try again later.",
//   },
// });

const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 100,
  message: {
    message: "Too many login attempts. Please try again later.",
  },
});

router.post("/signup", validate, signup);

router.post("/signin", loginLimiter, validate, signin);

router.post("/refresh", requireAuth, refresh);

router.post("/logout", requireAuth, logout);

router.get("/me", requireAuth, me);

export default router;
