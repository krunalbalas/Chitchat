import express from "express";
import { register, login } from "../controllers/authController.js";
import { validateSignup, validateLogin } from "../middleware/auth/authMiddleware.js";

const router = express.Router();

// Auth module health check
router.get('/', (req, res) => {
  res.json({
    message: 'Authentication API is running',
    endpoints: {
      register: 'POST /auth/register - Use step parameter for OTP flow',
      login: 'POST /auth/login'
    },
    otpFlow: {
      step1: 'POST /auth/register with step: "initiate" - Send OTP',
      step2: 'POST /auth/register with step: "verify" + otp - Verify and complete',
      step3: 'POST /auth/register with step: "resend" - Resend OTP'
    },
    validation: {
      register: {
        required: ['username', 'phone_number', 'email', 'password'],
        optional: ['first_name', 'last_name', 'display_name', 'step', 'otp'],
        password_rules: 'Min 8 chars, must contain uppercase, lowercase, number, and special character',
        phone_format: 'International format with country code'
      },
      login: {
        required: ['email', 'password']
      }
    }
  });
});

// Apply validation middleware to routes
router.post("/register", validateSignup, register);
router.post("/login", validateLogin, login);

export default router;
