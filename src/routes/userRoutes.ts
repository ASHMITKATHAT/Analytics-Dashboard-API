import { Router } from 'express';
import { registerUser, loginUser, getAllUsers, getUserById, updateUserController, deleteUserController } from '../controllers/userController';
import validate from '../middlewares/validation';
import { registerSchema, loginSchema, userUpdateSchema } from '../validators/userValidator';
import authenticate from '../middlewares/auth';

const router = Router();

router.post('/register', validate(registerSchema), registerUser);
router.post('/login', validate(loginSchema), loginUser);

// Routes requiring authentication
router.get('/', authenticate(['Admin']), getAllUsers);
router.get('/:id', authenticate(['Admin', 'User']), getUserById);
router.put('/:id', authenticate(['Admin']), validate(userUpdateSchema), updateUserController);
router.delete('/:id', authenticate(['Admin']), deleteUserController);

export default router;
