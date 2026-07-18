import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { register, login, refresh, logout, logoutAll } from '../service/authService.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.post('/logout-all', authenticate, logoutAll);
export default router;