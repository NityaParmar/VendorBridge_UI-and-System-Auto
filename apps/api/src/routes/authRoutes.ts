import { Router } from 'express';
import { signup, login, oauthLogin } from '../controller/authController';

const router: Router = Router();

router.post('/signup', signup);
router.post('/signin', login);
router.post('/oauth', oauthLogin);

export default router;