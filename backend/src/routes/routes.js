import express from 'express';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';

const router = express.Router();

// Health check route for the API
router.get('/', (req, res) => {
  res.json({
    message: 'Chitchat API v1.0',
    status: 'running',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: '/auth',
      // Add other endpoints here as you create them
      // users: '/api/users',
      // chats: '/api/chats',
      // messages: '/api/messages',
    }
  });
});

// Mount route modules
router.use('/auth', authRoutes);
router.use('/user', userRoutes);

// Future routes can be added here:
// router.use('/users', userRoutes);
// router.use('/chats', chatRoutes);
// router.use('/messages', messageRoutes);
// router.use('/contacts', contactRoutes);
// router.use('/calls', callRoutes);
// router.use('/notifications', notificationRoutes);

export default router;
