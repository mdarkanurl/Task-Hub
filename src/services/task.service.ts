import { taskRepository, userRepository } from '../data';
import { Task, CreateTaskRequest, UpdateTaskRequest, PaginationParams, PaginationResult, AppError, ErrorCode } from '../types';

export class TaskService {
  async createTask(taskData: CreateTaskRequest): Promise<Task> {
    if (!taskData.title || !taskData.userId) {
      throw new AppError('Title and userId are required', 400, ErrorCode.VALIDATION_ERROR);
    }

    const userExists = await userRepository.exists(taskData.userId);
    if (!userExists) {
      throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);
    }

    return taskRepository.create(taskData);
  }

  async getTaskById(id: string, userId?: string): Promise<Task> {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw new AppError('Task not found', 404, ErrorCode.NOT_FOUND);
    }

    if (userId && task.userId !== userId) {
      throw new AppError('Task not found', 404, ErrorCode.NOT_FOUND);
    }

    return task;
  }

  async getTasksByUserId(userId: string, params: PaginationParams = {}): Promise<PaginationResult<Task>> {
    const userExists = await userRepository.exists(userId);
    if (!userExists) {
      throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);
    }

    return taskRepository.findByUserIdWithPagination(userId, params);
  }

  async getAllTasks(params: PaginationParams = {}): Promise<PaginationResult<Task>> {
    return taskRepository.findWithPagination(params);
  }

  async updateTask(id: string, updates: UpdateTaskRequest, userId?: string): Promise<Task> {
    const existingTask = await taskRepository.findById(id);
    if (!existingTask) {
      throw new AppError('Task not found', 404, ErrorCode.NOT_FOUND);
    }

    if (userId && existingTask.userId !== userId) {
      throw new AppError('Task not found', 404, ErrorCode.NOT_FOUND);
    }

    const task = await taskRepository.update(id, updates);
    if (!task) {
      throw new AppError('Failed to update task', 500, ErrorCode.INTERNAL_ERROR);
    }

    return task;
  }

  async deleteTask(id: string, userId?: string): Promise<void> {
    const existingTask = await taskRepository.findById(id);
    if (!existingTask) {
      throw new AppError('Task not found', 404, ErrorCode.NOT_FOUND);
    }

    if (userId && existingTask.userId !== userId) {
      throw new AppError('Task not found', 404, ErrorCode.NOT_FOUND);
    }

    let deleted: boolean;
    if (userId) {
      deleted = await taskRepository.deleteByUserId(userId, id);
    } else {
      deleted = await taskRepository.delete(id);
    }

    if (!deleted) {
      throw new AppError('Failed to delete task', 500, ErrorCode.INTERNAL_ERROR);
    }
  }

  async getTasksByCompletionStatus(completed: boolean, params: PaginationParams = {}): Promise<PaginationResult<Task>> {
    const allTasks = await taskRepository.findAll();
    const filteredTasks = allTasks.filter(task => task.completed === completed);
    
    const { page = 1, limit = 10 } = params;
    const total = filteredTasks.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = filteredTasks.slice(startIndex, endIndex);

    return {
      items,
      total,
      page,
      limit,
      totalPages,
    };
  }
}

export const taskService = new TaskService();
