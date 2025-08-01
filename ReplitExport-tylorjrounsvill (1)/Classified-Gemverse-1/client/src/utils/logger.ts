/**
 * Safe logging utility that prevents information disclosure in production
 */

const isDevelopment = import.meta.env.MODE === 'development';

export const logger = {
  error: (message: string, data?: any) => {
    if (isDevelopment) {
      console.error(`[ERROR] ${message}`, data);
    }
    // In production, you would send this to a logging service
  },
  
  warn: (message: string, data?: any) => {
    if (isDevelopment) {
      console.warn(`[WARN] ${message}`, data);
    }
  },
  
  info: (message: string, data?: any) => {
    if (isDevelopment) {
      console.info(`[INFO] ${message}`, data);
    }
  },
  
  debug: (message: string, data?: any) => {
    if (isDevelopment) {
      console.debug(`[DEBUG] ${message}`, data);
    }
  },
  
  // Security-safe logging for production
  audit: (event: string, userId?: string, details?: any) => {
    const auditLog = {
      timestamp: new Date().toISOString(),
      event,
      userId: userId || 'anonymous',
      details: isDevelopment ? details : '[REDACTED]'
    };
    
    if (isDevelopment) {
      console.log('[AUDIT]', auditLog);
    }
    // In production, send to secure audit logging service
  }
};