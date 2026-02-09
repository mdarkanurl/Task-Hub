import { Router } from 'express';
import { userController } from '../controllers';
import { validateCreateUser, validateUpdateUser } from '../middleware/validation';

const router = Router();

router.post('/', validateCreateUser, userController.createUser.bind(userController));
router.get('/', userController.getAllUsers.bind(userController));
router.get('/:id', userController.getUserById.bind(userController));
router.put('/:id', validateUpdateUser, userController.updateUser.bind(userController));
router.delete('/:id', userController.deleteUser.bind(userController));

export { router as userRoutes };
