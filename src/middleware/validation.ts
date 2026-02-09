import { Request, Response, NextFunction } from 'express';
import { AppError, ErrorCode } from '../types';

interface ValidationRule {
  field: string;
  required?: boolean;
  type?: 'string' | 'number' | 'boolean' | 'email';
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
}

export const validateBody = (rules: ValidationRule[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const errors: string[] = [];

    for (const rule of rules) {
      const value = req.body[rule.field];

      if (rule.required && (value === undefined || value === null || value === '')) {
        errors.push(`${rule.field} is required`);
        continue;
      }

      if (value !== undefined && value !== null && value !== '') {
        if (rule.type && !isValidType(value, rule.type)) {
          errors.push(`${rule.field} must be of type ${rule.type}`);
        }

        if (rule.type === 'string' && typeof value === 'string') {
          if (rule.minLength && value.length < rule.minLength) {
            errors.push(`${rule.field} must be at least ${rule.minLength} characters long`);
          }
          if (rule.maxLength && value.length > rule.maxLength) {
            errors.push(`${rule.field} must be no more than ${rule.maxLength} characters long`);
          }
          if (rule.pattern && !rule.pattern.test(value)) {
            errors.push(`${rule.field} format is invalid`);
          }
        }
      }
    }

    if (errors.length > 0) {
      throw new AppError('Validation failed', 400, ErrorCode.VALIDATION_ERROR, errors);
    }

    next();
  };
};

const isValidType = (value: unknown, type: string): boolean => {
  switch (type) {
    case 'string':
      return typeof value === 'string';
    case 'number':
      return typeof value === 'number' && !isNaN(value);
    case 'boolean':
      return typeof value === 'boolean';
    case 'email':
      return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    default:
      return true;
  }
};

export const validateCreateUser = validateBody([
  { field: 'email', required: true, type: 'email' },
  { field: 'name', required: true, type: 'string', minLength: 1, maxLength: 100 },
]);

export const validateUpdateUser = validateBody([
  { field: 'email', type: 'email' },
  { field: 'name', type: 'string', minLength: 1, maxLength: 100 },
]);

export const validateCreateTask = validateBody([
  { field: 'title', required: true, type: 'string', minLength: 1, maxLength: 200 },
  { field: 'description', type: 'string', maxLength: 1000 },
  { field: 'userId', required: true, type: 'string', minLength: 1 },
]);

export const validateUpdateTask = validateBody([
  { field: 'title', type: 'string', minLength: 1, maxLength: 200 },
  { field: 'description', type: 'string', maxLength: 1000 },
  { field: 'completed', type: 'boolean' },
]);
