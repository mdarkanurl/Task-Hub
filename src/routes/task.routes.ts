import { Router } from 'express';
import { taskController } from '../controllers';
import { validateCreateTask, validateUpdateTask } from '../middleware/validation';

const router = Router();

router.post('/', validateCreateTask, taskController.createTask.bind(taskController));
router.get('/', taskController.getAllTasks.bind(taskController));
router.get('/completed', taskController.getTasksByCompletionStatus.bind(taskController));
router.get('/:id', taskController.getTaskById.bind(taskController));
router.put('/:id', validateUpdateTask, taskController.updateTask.bind(taskController));
router.delete('/:id', taskController.deleteTask.bind(taskController));

export { router as taskRoutes };
