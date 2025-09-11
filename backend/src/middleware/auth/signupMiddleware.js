import * as yup from 'yup';
import { createValidationMiddleware } from '../../utils/validation.js';


// Registration validation schema
export const registerSchema = yup.object({
  username: yup
    .string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must not exceed 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  
  phone_number: yup
    .string()
    .required('Phone number is required')
    .min(10, 'Phone number must be at least 10 characters')
    .max(10, 'Phone number must not exceed 10 characters')
    .matches(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number'),
  
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address')
    .max(100, 'Email must not exceed 100 characters'),
  
  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must not exceed 128 characters'),
  
  first_name: yup
    .string()
    .optional()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters')
    .matches(/^[a-zA-Z\s]+$/, 'First name can only contain letters and spaces'),
  
  last_name: yup
    .string()
    .optional()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must not exceed 50 characters')
    .matches(/^[a-zA-Z\s]+$/, 'Last name can only contain letters and spaces'),
  
  display_name: yup
    .string()
    .optional()
    .min(2, 'Display name must be at least 2 characters')
    .max(50, 'Display name must not exceed 50 characters'),

  // OTP flow fields
  step: yup
    .string()
    .optional()
    .oneOf(['initiate', 'verify', 'resend'], 'Step must be one of: initiate, verify, resend'),
  
  otp: yup
    .string()
    .optional()
    .when('step', {
      is: 'verify',
      then: (schema) => schema
        .required('OTP is required for verification step')
        .matches(/^\d{6}$/, 'OTP must be exactly 6 digits'),
      otherwise: (schema) => schema.optional()
    })
});

// Signup/Register validation middleware
export const validateSignup = createValidationMiddleware(registerSchema);
