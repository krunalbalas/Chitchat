import * as yup from 'yup';
import { createValidationMiddleware } from '../../utils/validation.js';


// Registration validation schema
export const updateUserValidationSchema = yup.object({
  username: yup
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must not exceed 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  
  phone_number: yup
    .string()
    .min(10, 'Phone number must be at least 10 characters')
    .max(10, 'Phone number must not exceed 10 characters')
    .matches(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number'),
  
  email: yup
    .string()
    .email('Please enter a valid email address')
    .max(100, 'Email must not exceed 100 characters'),
  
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
  
});

// Signup/Register validation middleware
export const updateUserValidation = createValidationMiddleware(updateUserValidationSchema);
