import nodemailer from 'nodemailer';
import crypto from 'crypto';

// Create transporter for Gmail
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD // Gmail App Password
    }
  });
};

// Generate 6-digit OTP
export const generateOTP = () => {
  return crypto.randomInt(100000, 999999).toString();
};

// Send OTP email
export const sendOTPEmail = async (email, otp, username) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: {
        name: 'Chitchat',
        address: process.env.SMTP_EMAIL
      },
      to: email,
      subject: 'Verify Your Email - Chitchat',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #4CAF50; margin: 0;">Chitchat</h1>
              <p style="color: #666; margin: 5px 0;">Welcome to our chat platform!</p>
            </div>
            
            <h2 style="color: #333; margin-bottom: 20px;">Hi ${username}!</h2>
            <p style="color: #555; line-height: 1.6; margin-bottom: 20px;">
              Thank you for registering with Chitchat. To complete your registration, please verify your email address using the OTP below:
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <div style="background-color: #f0f8ff; padding: 20px; border-radius: 8px; border-left: 4px solid #4CAF50;">
                <h3 style="color: #333; margin: 0 0 10px 0;">Your Verification Code</h3>
                <div style="font-size: 32px; font-weight: bold; color: #4CAF50; letter-spacing: 5px; margin: 10px 0;">
                  ${otp}
                </div>
                <p style="color: #666; margin: 10px 0 0 0; font-size: 14px;">This code expires in 10 minutes</p>
              </div>
            </div>
            
            <p style="color: #555; line-height: 1.6; margin-bottom: 20px;">
              If you didn't create an account with Chitchat, please ignore this email.
            </p>
            
            <div style="border-top: 1px solid #eee; padding-top: 20px; margin-top: 30px; text-align: center;">
              <p style="color: #999; font-size: 12px; margin: 0;">
                This is an automated email, please do not reply to this message.
              </p>
            </div>
          </div>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('OTP email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending OTP email:', error);
    return { success: false, error: error.message };
  }
};
