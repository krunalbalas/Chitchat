import * as yup from 'yup';
import { createValidationMiddleware } from '../../utils/validation.js';


// Login validation schema
export const loginSchema = yup.object({
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address'),
  
  password: yup
    .string()
    .required('Password is required')
    .min(1, 'Password cannot be empty')
});


// Login validation middleware
export const validateLogin = createValidationMiddleware(loginSchema);
