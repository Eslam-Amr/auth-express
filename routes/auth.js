import express from 'express';
import { 
  AuthController, 
  authenticate, 
  validateRegistration, 
  validateLogin 
} from '../app/index.js';

const router = express.Router();

// Public routes
router.post('/register', validateRegistration, AuthController.register);
router.post('/login', validateLogin, AuthController.login);

// Protected routes
router.get('/profile', authenticate, AuthController.profile);
router.post('/logout', authenticate, AuthController.logout);

export default router;
