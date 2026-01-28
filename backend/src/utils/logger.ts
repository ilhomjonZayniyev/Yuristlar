export class Logger {
  private isDevelopment = process.env.NODE_ENV !== "production";

  info(message: string, data?: any) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ℹ️  INFO: ${message}`, data || "");
  }

  error(message: string, error?: any) {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] ❌ ERROR: ${message}`, error || "");
  }

  warn(message: string, data?: any) {
    const timestamp = new Date().toISOString();
    console.warn(`[${timestamp}] ⚠️  WARN: ${message}`, data || "");
  }

  debug(message: string, data?: any) {
    if (this.isDevelopment) {
      const timestamp = new Date().toISOString();
      console.log(`[${timestamp}] 🔍 DEBUG: ${message}`, data || "");
    }
  }

  success(message: string, data?: any) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ✅ SUCCESS: ${message}`, data || "");
  }

  http(method: string, path: string, status: number) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] 🌐 ${method} ${path} → ${status}`);
  }
}

export const logger = new Logger();
