import { Router } from 'express';
import {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUserController,
  deleteUserController,
  getProfile,
  updatePassword,
} from '../controllers/userController';
import validate from '../middlewares/validation';
import {
  registerSchema,
  loginSchema,
  userUpdateSchema,
  passwordUpdateSchema,
} from '../validators/userValidator';
import authenticate from '../middlewares/auth';
import { authLimiter } from '../config/rateLimiter';

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), registerUser);
router.post('/login', authLimiter, validate(loginSchema), loginUser);

router.get('/profile', authenticate(['Admin', 'User']), getProfile);
router.put(
  '/profile/password',
  authenticate(['Admin', 'User']),
  validate(passwordUpdateSchema),
  updatePassword,
);

router.get('/', authenticate(['Admin']), getAllUsers);
router.get('/:id', authenticate(['Admin', 'User']), getUserById);
router.put('/:id', authenticate(['Admin']), validate(userUpdateSchema), updateUserController);
router.delete('/:id', authenticate(['Admin']), deleteUserController);

export default router;
