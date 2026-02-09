import { BaseRepository } from './base.repository';
import { Task, CreateTaskRequest, UpdateTaskRequest } from '../../types';

export class TaskRepository extends BaseRepository<Task> {
  async findByUserId(userId: string): Promise<Task[]> {
    const allTasks = await this.findAll();
    return allTasks.filter(task => task.userId === userId);
  }

  async findByUserIdWithPagination(userId: string, params: { page?: number; limit?: number } = {}): Promise<{
    items: Task[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 10 } = params;
    const userTasks = await this.findByUserId(userId);
    
    const total = userTasks.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = userTasks.slice(startIndex, endIndex);

    return {
      items,
      total,
      page,
      limit,
      totalPages,
    };
  }

  async findByUserIdAndId(userId: string, taskId: string): Promise<Task | undefined> {
    const task = await this.findById(taskId);
    return task && task.userId === userId ? task : undefined;
  }

  override async create(taskData: CreateTaskRequest): Promise<Task> {
    const now = new Date();
    const task: Task = {
      id: this.generateId(),
      title: taskData.title,
      completed: false,
      userId: taskData.userId,
      createdAt: now,
      updatedAt: now,
      ...(taskData.description && { description: taskData.description }),
    };

    return super.create(task);
  }

  override async update(id: string, updates: UpdateTaskRequest): Promise<Task | undefined> {
    const taskUpdates = {
      ...updates,
      updatedAt: new Date(),
    };

    return super.update(id, taskUpdates);
  }

  async deleteByUserId(userId: string, taskId: string): Promise<boolean> {
    const task = await this.findByUserIdAndId(userId, taskId);
    if (!task) {
      return false;
    }

    return this.delete(taskId);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }
}
