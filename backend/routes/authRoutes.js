import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { register, loginMobile, refreshMobile, logoutMobile, logoutAll, webRefresh, webLogout, webLogin } from '../service/authService.js';

const router = express.Router();

router.post('/register', register);
router.post('/mobile/login', loginMobile);
router.post('/mobile/refresh', refreshMobile);
router.post('/mobile/logout', logoutMobile);
router.post('/logout-all', authenticate, logoutAll);
router.post('/web/refresh', webRefresh);
router.post('/web/logout', webLogout);
router.post('/web/login', webLogin);
export default router;