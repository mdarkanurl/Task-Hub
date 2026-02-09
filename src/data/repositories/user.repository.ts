import { BaseRepository } from './base.repository';
import { User, CreateUserRequest, UpdateUserRequest } from '../../types';

export class UserRepository extends BaseRepository<User> {
  async findByEmail(email: string): Promise<User | undefined> {
    const allUsers = await this.findAll();
    return allUsers.find(user => user.email === email);
  }

  override async create(userData: CreateUserRequest): Promise<User> {
    const now = new Date();
    const user: User = {
      id: this.generateId(),
      email: userData.email,
      name: userData.name,
      createdAt: now,
      updatedAt: now,
    };

    return super.create(user);
  }

  override async update(id: string, updates: UpdateUserRequest): Promise<User | undefined> {
    const userUpdates = {
      ...updates,
      updatedAt: new Date(),
    };

    return super.update(id, userUpdates);
  }

  async emailExists(email: string): Promise<boolean> {
    const user = await this.findByEmail(email);
    return user !== undefined;
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }
}
