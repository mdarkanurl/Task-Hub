import { Request, Response, NextFunction } from 'express';
import { taskService } from '../services';
import { CreateTaskRequest, UpdateTaskRequest, PaginationParams, ApiResponse } from '../types';

export class TaskController {
  async createTask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const taskData: CreateTaskRequest = req.body;
      const task = await taskService.createTask(taskData);
      
      const response: ApiResponse = {
        success: true,
        data: task,
      };
      
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getTaskById(req: Request<{ id: string }, any, any, { userId?: string }>, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { userId } = req.query;
      const task = await taskService.getTaskById(id, userId);
      
      const response: ApiResponse = {
        success: true,
        data: task,
      };
      
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getAllTasks(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const params: PaginationParams = {};
      if (req.query.page) {
        params.page = parseInt(req.query.page as string, 10);
      }
      if (req.query.limit) {
        params.limit = parseInt(req.query.limit as string, 10);
      }
      
      const result = await taskService.getAllTasks(params);
      
      const response: ApiResponse = {
        success: true,
        data: result.items,
        meta: {
          total: result.total,
          page: result.page,
          limit: result.limit,
        },
      };
      
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getTasksByUserId(req: Request<{ userId: string }>, res: Response, next: NextFunction): Promise<void> {
    try {
      const { userId } = req.params;
      const params: PaginationParams = {};
      if (req.query.page) {
        params.page = parseInt(req.query.page as string, 10);
      }
      if (req.query.limit) {
        params.limit = parseInt(req.query.limit as string, 10);
      }
      
      const result = await taskService.getTasksByUserId(userId, params);
      
      const response: ApiResponse = {
        success: true,
        data: result.items,
        meta: {
          total: result.total,
          page: result.page,
          limit: result.limit,
        },
      };
      
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  async updateTask(req: Request<{ id: string }, any, any, { userId?: string }>, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const updates: UpdateTaskRequest = req.body;
      const { userId } = req.query;
      const task = await taskService.updateTask(id, updates, userId);
      
      const response: ApiResponse = {
        success: true,
        data: task,
      };
      
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  async deleteTask(req: Request<{ id: string }, any, any, { userId?: string }>, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { userId } = req.query;
      await taskService.deleteTask(id, userId);
      
      const response: ApiResponse = {
        success: true,
      };
      
      res.status(204).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getTasksByCompletionStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { completed } = req.query;
      const isCompleted = completed === 'true';
      
      const params: PaginationParams = {};
      if (req.query.page) {
        params.page = parseInt(req.query.page as string, 10);
      }
      if (req.query.limit) {
        params.limit = parseInt(req.query.limit as string, 10);
      }
      
      const result = await taskService.getTasksByCompletionStatus(isCompleted, params);
      
      const response: ApiResponse = {
        success: true,
        data: result.items,
        meta: {
          total: result.total,
          page: result.page,
          limit: result.limit,
        },
      };
      
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const taskController = new TaskController();
