import { Request, Response, NextFunction } from 'express';

interface ValidationRule {
  field: string;
  type: 'email' | 'phone' | 'number' | 'string' | 'min' | 'max' | 'required';
  value?: any;
}

export const validateInput = (rules: ValidationRule[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const errors: { [key: string]: string } = {};

    for (const rule of rules) {
      const fieldValue = req.body[rule.field];

      if (rule.type === 'required' && !fieldValue) {
        errors[rule.field] = `${rule.field} majburiy`;
        continue;
      }

      if (fieldValue) {
        switch (rule.type) {
          case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(fieldValue)) {
              errors[rule.field] = 'Noto\'g\'ri email';
            }
            break;
          case 'phone':
            const phoneRegex = /^\+?[0-9]{10,}$/;
            if (!phoneRegex.test(fieldValue)) {
              errors[rule.field] = 'Noto\'g\'ri telefon raqami';
            }
            break;
          case 'number':
            if (isNaN(fieldValue)) {
              errors[rule.field] = `${rule.field} raqam bo'lishi kerak`;
            }
            break;
          case 'min':
            if (fieldValue.length < rule.value) {
              errors[rule.field] = `${rule.field} kamida ${rule.value} belgidan iborat bo'lishi kerak`;
            }
            break;
          case 'max':
            if (fieldValue.length > rule.value) {
              errors[rule.field] = `${rule.field} ${rule.value} belgidan ko'p bo'lmasligi kerak`;
            }
            break;
        }
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ errors });
    }

    next();
  };
};

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);

  if (err.message.includes('duplicate key')) {
    return res.status(400).json({ error: 'Bu ma\'lumot allaqachon mavjud' });
  }

  res.status(500).json({
    error: 'Serverni xatosi',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
