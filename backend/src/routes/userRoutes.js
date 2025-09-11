import express from 'express';
import { getProfileInfo, updateProfileInfo } from '../controllers/userController.js';
import { validateJWT } from '../middleware/auth/authMiddleware.js'; 
import { updateUserValidation } from '../middleware/validation/updateUserValidation.js';
import { deleteProfile } from '../controllers/userController.js';

const router = express.Router();

// Profile routes with JWT validation - no need for username parameter since we get user from JWT
router.get('/profile', validateJWT, getProfileInfo);
router.put('/profile', validateJWT, updateUserValidation, updateProfileInfo);
router.delete('/profile', validateJWT , deleteProfile);

export default router;

