import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { getAllUsers, getMyUser } from '../service/userService.js';

const router = express.Router();

router.get('/all', authenticate, getAllUsers); // this should be eventaully admin only
router.get('/me', authenticate, getMyUser);

export default router;