import express from 'express';
import dotenv from 'dotenv';
import routes from './src/routes/routes.js';
import { notFound, errorHandler } from './src/middleware/error/errorHandler.js';
import { initializeCollections } from './src/setup/createCollection.js';

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use('/', routes);

// Middleware for handling 404 errors and other errors
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Initialize collections and start server
async function startServer() {
  try {
    await initializeCollections();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
