import * as yup from 'yup';

// General validation helper function
export const createValidationMiddleware = (schema) => {
  return async (req, res, next) => {
    try {
      // Validate the request body against the schema
      const validatedData = await schema.validate(req.body, {
        abortEarly: false, // Get all validation errors
        stripUnknown: true // Remove unknown fields
      });
      
      // Replace req.body with validated and sanitized data
      req.body = validatedData;
      next();
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        // Format validation errors
        const errors = error.inner.reduce((acc, err) => {
          acc[err.path] = err.message;
          return acc;
        }, {});

        return res.status(400).json({
          error: 'Validation failed',
          details: errors,
          message: 'Please check your input data'
        });
      }
      
      // Handle other errors
      console.error('Validation middleware error:', error);
      return res.status(500).json({
        error: 'Internal server error',
        message: 'Something went wrong during validation'
      });
    }
  };
};
