import { userRepository } from '../data';
import { User, CreateUserRequest, UpdateUserRequest, PaginationParams, PaginationResult, AppError, ErrorCode } from '../types';

export class UserService {
  async createUser(userData: CreateUserRequest): Promise<User> {
    if (!userData.email || !userData.name) {
      throw new AppError('Email and name are required', 400, ErrorCode.VALIDATION_ERROR);
    }

    if (!this.isValidEmail(userData.email)) {
      throw new AppError('Invalid email format', 400, ErrorCode.VALIDATION_ERROR);
    }

    const existingUser = await userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new AppError('User with this email already exists', 409, ErrorCode.DUPLICATE_RESOURCE);
    }

    return userRepository.create(userData);
  }

  async getUserById(id: string): Promise<User> {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);
    }
    return user;
  }

  async getAllUsers(params: PaginationParams = {}): Promise<PaginationResult<User>> {
    return userRepository.findWithPagination(params);
  }

  async updateUser(id: string, updates: UpdateUserRequest): Promise<User> {
    if (updates.email && !this.isValidEmail(updates.email)) {
      throw new AppError('Invalid email format', 400, ErrorCode.VALIDATION_ERROR);
    }

    if (updates.email) {
      const existingUser = await userRepository.findByEmail(updates.email);
      if (existingUser && existingUser.id !== id) {
        throw new AppError('User with this email already exists', 409, ErrorCode.DUPLICATE_RESOURCE);
      }
    }

    const user = await userRepository.update(id, updates);
    if (!user) {
      throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);
    }

    return user;
  }

  async deleteUser(id: string): Promise<void> {
    const exists = await userRepository.exists(id);
    if (!exists) {
      throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);
    }

    const deleted = await userRepository.delete(id);
    if (!deleted) {
      throw new AppError('Failed to delete user', 500, ErrorCode.INTERNAL_ERROR);
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

export const userService = new UserService();
