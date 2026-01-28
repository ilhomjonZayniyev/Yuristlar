// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
} as const;

// User Roles
export const USER_ROLES = {
  CLIENT: "client",
  LAWYER: "lawyer",
  ADMIN: "admin",
} as const;

// Order Status
export const ORDER_STATUS = {
  PENDING: "pending",
  ACCEPTED: "accepted",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
} as const;

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  FAILED: "failed",
  REFUNDED: "refunded",
} as const;

// Service Categories
export const SERVICE_CATEGORIES = [
  "Corporate Law",
  "Family Law",
  "Criminal Law",
  "Tax Law",
  "Real Estate Law",
  "Labor Law",
  "Intellectual Property",
  "Contract Law",
  "Immigration Law",
  "Other",
] as const;

// Error Messages
export const ERROR_MESSAGES = {
  INVALID_EMAIL: "Email formati noto'g'ri",
  WEAK_PASSWORD: "Parol kamida 8 ta belgidan iborat bo'lishi kerak",
  USER_EXISTS: "Bu email allaqachon ro'yxatdan o'tgan",
  USER_NOT_FOUND: "Foydalanuvchi topilmadi",
  INVALID_CREDENTIALS: "Email yoki parol noto'g'ri",
  UNAUTHORIZED: "Avtentifikatsiya talab qilinadi",
  FORBIDDEN: "Ruxsat yo'q",
  SERVICE_NOT_FOUND: "Xizmat topilmadi",
  ORDER_NOT_FOUND: "Buyurtma topilmadi",
  INVALID_STATUS: "Noto'g'ri status",
  DATABASE_ERROR: "Database xatosi",
  INVALID_TOKEN: "Token noto'g'ri yoki amal qilish muddati tugagan",
  TOKEN_EXPIRED: "Tokenning amal qilish muddati tugagan",
  MISSING_FIELDS: "Majburiy maydonlar yo'q",
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  REGISTERED: "Ro'yxatdan o'tish muvaffaqiyatli",
  LOGGED_IN: "Kirish muvaffaqiyatli",
  UPDATED: "Ma'lumotlar yangilandi",
  CREATED: "Yaratildi",
  DELETED: "O'chirildi",
  ORDER_ACCEPTED: "Buyurtma qabul qilindi",
  ORDER_COMPLETED: "Buyurtma tugallandi",
  PAYMENT_CONFIRMED: "To'lov tasdiqlandi",
} as const;

// JWT
export const JWT_CONFIG = {
  EXPIRY: "7d",
  ALGORITHM: "HS256",
} as const;

// Database
export const DB_CONFIG = {
  CONNECTION_TIMEOUT: 10000,
  QUERY_TIMEOUT: 30000,
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

// File Upload
export const UPLOAD_CONFIG = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ["image/jpeg", "image/png", "image/webp"],
} as const;
