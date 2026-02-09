import { PaginationParams, PaginationResult } from '../../types';

export abstract class BaseRepository<T, ID = string> {
  protected items: Map<ID, T> = new Map();

  async findById(id: ID): Promise<T | undefined> {
    return this.items.get(id);
  }

  async findAll(): Promise<T[]> {
    return Array.from(this.items.values());
  }

  async findWithPagination(params: PaginationParams = {}): Promise<PaginationResult<T>> {
    const { page = 1, limit = 10 } = params;
    const allItems = Array.from(this.items.values());
    
    const total = allItems.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = allItems.slice(startIndex, endIndex);

    return {
      items,
      total,
      page,
      limit,
      totalPages,
    };
  }

  async create(item: T & { id: ID }): Promise<T> {
    this.items.set(item.id, item);
    return item;
  }

  async update(id: ID, updates: Partial<T>): Promise<T | undefined> {
    const existing = this.items.get(id);
    if (!existing) {
      return undefined;
    }

    const updated = { ...existing, ...updates };
    this.items.set(id, updated);
    return updated;
  }

  async delete(id: ID): Promise<boolean> {
    return this.items.delete(id);
  }

  async exists(id: ID): Promise<boolean> {
    return this.items.has(id);
  }

  async count(): Promise<number> {
    return this.items.size;
  }

  clear(): void {
    this.items.clear();
  }
}
