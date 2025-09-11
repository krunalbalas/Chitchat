import connectDB from "../config/db.js";
import { hashPassword, comparePassword } from "../utils/password.js";
import { generateToken } from "../utils/jwt.js";
import { generateOTP, sendOTPEmail } from "../utils/email.js";
import { createTransport } from "nodemailer";

// Register a new user (with optional OTP verification)
export const register = async (req, res) => {
  try {
    const db = await connectDB();
    const Users = db.collection("users");

    const {
      username,
      phone_number,
      email,
      password,
      first_name,
      last_name,
      display_name,
      otp, // For OTP verification step
      step, // 'initiate' or 'verify'
    } = req.body;

    if (!username || !phone_number || !email || !password) {
      return res
        .status(400)
        .json({
          error: "Username, phone number, email and password are required",
        });
    }

    // Convert phone_number to string if it's a number
    const phoneNumberStr = String(phone_number);

    // Check existing user
    const existing = await Users.findOne({
      $or: [{ email }, { phone_number: phoneNumberStr }],
    });
    if (existing) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Hash password
    const password_hash = await hashPassword(password);

    // Prepare user document with optional fields
    const userDocument = {
      username,
      phone_number: phoneNumberStr,
      email,
      password_hash,
      created_at: new Date(),
      updated_at: new Date(),
      is_online: false,
      last_seen: new Date(),
    };

    // Add optional fields if provided
    if (first_name) userDocument.first_name = first_name;
    if (last_name) userDocument.last_name = last_name;
    if (display_name) userDocument.display_name = display_name;

    let smtpVerification = process.env.SMTP_VERIFICATION === 'true';

    if (smtpVerification) {
      // SMTP verification is enabled - handle OTP flow
      const PendingUsers = db.collection("pending_users");

      if (!step || step === 'initiate') {
        // Step 1: Initiate registration - send OTP
        const generatedOTP = generateOTP();

        // Remove any existing pending registration for this email
        await PendingUsers.deleteMany({ email });

        // Store user data temporarily with OTP
        const pendingUser = {
          email,
          otp: generatedOTP,
          userData: userDocument,
          createdAt: new Date(),
          expiresAt: new Date(Date.now() + 10 * 60 * 1000), // Expires in 10 minutes
        };

        await PendingUsers.insertOne(pendingUser);

        // Send OTP email
        const emailResult = await sendOTPEmail(email, generatedOTP, username);

        if (emailResult.success) {
          return res.status(200).json({
            message: "OTP sent to your email. Please verify to complete registration.",
            email: email,
            nextStep: "verify",
            instruction: "Send the same request with 'step': 'verify' and 'otp': 'your-6-digit-code'"
          });
        } else {
          // If email fails, remove the pending user
          await PendingUsers.deleteOne({ email });
          return res.status(500).json({
            error: "Failed to send verification email. Please try again.",
          });
        }

      } else if (step === 'verify') {
        // Step 2: Verify OTP and complete registration
        if (!otp) {
          return res.status(400).json({ 
            error: "OTP is required for verification step" 
          });
        }

        // Find pending user
        const pendingUser = await PendingUsers.findOne({ email });
        
        if (!pendingUser) {
          return res.status(404).json({ 
            error: "No pending registration found. Please start registration again." 
          });
        }

        // Check if OTP is expired
        if (new Date() > pendingUser.expiresAt) {
          await PendingUsers.deleteOne({ email });
          return res.status(400).json({ 
            error: "OTP has expired. Please start registration again." 
          });
        }

        // Verify OTP
        if (pendingUser.otp !== otp) {
          return res.status(400).json({ error: "Invalid OTP" });
        }

        // OTP is valid, create the user
        const result = await Users.insertOne(pendingUser.userData);
        
        // Remove from pending users
        await PendingUsers.deleteOne({ email });
        
        // Generate token
        const token = generateToken({ _id: result.insertedId, email });

        return res.status(201).json({
          message: "Email verified successfully! Registration completed.",
          token,
          user: {
            id: result.insertedId,
            email: pendingUser.userData.email,
            username: pendingUser.userData.username
          }
        });

      } else if (step === 'resend') {
        // Step 3: Resend OTP
        const pendingUser = await PendingUsers.findOne({ email });
        
        if (!pendingUser) {
          return res.status(404).json({ 
            error: "No pending registration found. Please start registration again." 
          });
        }

        // Generate new OTP
        const newOTP = generateOTP();
        const newExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

        // Update pending user with new OTP
        await PendingUsers.updateOne(
          { email },
          { 
            $set: { 
              otp: newOTP, 
              expiresAt: newExpiresAt,
              createdAt: new Date()
            } 
          }
        );

        // Send new OTP email
        const emailResult = await sendOTPEmail(email, newOTP, pendingUser.userData.username);
        
        if (emailResult.success) {
          return res.status(200).json({
            message: "New OTP sent successfully. Please check your email.",
            email: email,
            nextStep: "verify"
          });
        } else {
          return res.status(500).json({
            error: "Failed to resend OTP. Please try again."
          });
        }
      } else {
        return res.status(400).json({
          error: "Invalid step. Use 'initiate', 'verify', or 'resend'"
        });
      }

    } else {
      // SMTP verification is disabled - direct registration
      const result = await Users.insertOne(userDocument);
      const token = generateToken({ _id: result.insertedId, email });
      return res.status(201).json({
        message: "User registered successfully",
        token,
        user: {
          id: result.insertedId,
          email: userDocument.email,
          username: userDocument.username
        }
      });
    }
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      error: "Internal server error",
      details:
        process.env.NODE_ENV === "development"
          ? error.message
          : "Something went wrong",
    });
  }
};

// User login
export const login = async (req, res) => {
  try {
    const db = await connectDB();
    const Users = db.collection("users");

    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await Users.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const match = await comparePassword(password, user.password_hash);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const token = generateToken(user);

    return res.json({ message: "Login successful", token });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      error: "Internal server error",
      details:
        process.env.NODE_ENV === "development"
          ? error.message
          : "Something went wrong",
    });
  }
};
