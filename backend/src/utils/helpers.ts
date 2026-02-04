import { Response } from "express";
import { HTTP_STATUS } from "../config/constants";

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  timestamp: string;
}

export const sendSuccess = <T>(
  res: Response,
  message: string,
  data?: T,
  status = HTTP_STATUS.OK,
) => {
  res.status(status).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
  } as ApiResponse<T>);
};

export const sendError = (
  res: Response,
  message: string,
  status: number = HTTP_STATUS.INTERNAL_SERVER_ERROR,
  error?: string,
) => {
  res.status(status).json({
    success: false,
    message,
    error,
    timestamp: new Date().toISOString(),
  } as ApiResponse);
};

export const asyncHandler = (
  fn: (req: any, res: Response, next: any) => Promise<void>,
) => {
  return (req: any, res: Response, next: any) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 8;
};

export const validatePhone = (phone: string): boolean => {
  return /^\+?[1-9]\d{1,14}$/.test(phone);
};

export const generateToken = (length = 32): string => {
  return Math.random()
    .toString(36)
    .substring(2, 2 + length);
};

export const calculateRating = (ratings: number[]): number => {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((a, b) => a + b, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
};

export const formatCurrency = (amount: number): string => {
  return `${amount.toLocaleString("uz-UZ", {
    style: "currency",
    currency: "UZS",
  })}`;
};

export const getPaginationParams = (page?: string, limit?: string) => {
  const pageNum = Math.max(1, parseInt(page || "1", 10));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit || "10", 10)));
  const offset = (pageNum - 1) * limitNum;
  return { pageNum, limitNum, offset };
};

export const sanitizeObject = <T extends Record<string, any>>(
  obj: T,
  keysToRemove: string[] = ["password", "token"],
): Partial<T> => {
  const result = { ...obj };
  keysToRemove.forEach((key) => {
    delete result[key];
  });
  return result;
};

export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const retryAsync = async <T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  delay = 1000,
): Promise<T> => {
  let lastError: Error | null = null;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (i < maxRetries - 1) {
        await sleep(delay * Math.pow(2, i));
      }
    }
  }
  throw lastError;
};
