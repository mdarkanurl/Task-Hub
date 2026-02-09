import { UserRepository } from './repositories/user.repository';
import { TaskRepository } from './repositories/task.repository';

export const userRepository = new UserRepository();
export const taskRepository = new TaskRepository();

export { UserRepository, TaskRepository };
