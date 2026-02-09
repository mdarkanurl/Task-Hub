import { Request, Response, NextFunction } from 'express';
import { userService } from '../services';
import { CreateUserRequest, UpdateUserRequest, PaginationParams, ApiResponse } from '../types';

export class UserController {
  async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userData: CreateUserRequest = req.body;
      const user = await userService.createUser(userData);
      
      const response: ApiResponse = {
        success: true,
        data: user,
      };
      
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(id);
      
      const response: ApiResponse = {
        success: true,
        data: user,
      };
      
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  async getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const params: PaginationParams = {};
      if (req.query.page) {
        params.page = parseInt(req.query.page as string, 10);
      }
      if (req.query.limit) {
        params.limit = parseInt(req.query.limit as string, 10);
      }
      
      const result = await userService.getAllUsers(params);
      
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

  async updateUser(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const updates: UpdateUserRequest = req.body;
      const user = await userService.updateUser(id, updates);
      
      const response: ApiResponse = {
        success: true,
        data: user,
      };
      
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  async deleteUser(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      await userService.deleteUser(id);
      
      const response: ApiResponse = {
        success: true,
      };
      
      res.status(204).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const userController = new UserController();
