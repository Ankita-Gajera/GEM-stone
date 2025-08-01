/**
 * Security utilities and validation functions
 */

// Input sanitization
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
}

// Email validation with stricter regex
export function validateEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return emailRegex.test(email) && email.length <= 254;
}

// Password strength validation
export function validatePassword(password: string): { valid: boolean; issues: string[] } {
  const issues: string[] = [];
  
  if (password.length < 8) {
    issues.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    issues.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    issues.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    issues.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    issues.push('Password must contain at least one special character');
  }
  
  // Check for common weak passwords
  const commonPasswords = ['password', '123456', 'qwerty', 'admin', 'letmein'];
  if (commonPasswords.includes(password.toLowerCase())) {
    issues.push('Password is too common and easily guessable');
  }
  
  return {
    valid: issues.length === 0,
    issues
  };
}

// XSS prevention for user-generated content
export function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Validate numeric inputs with bounds
export function validateNumericInput(
  value: string | number, 
  min?: number, 
  max?: number
): { valid: boolean; value?: number; error?: string } {
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    return { valid: false, error: 'Must be a valid number' };
  }
  
  if (min !== undefined && numValue < min) {
    return { valid: false, error: `Must be at least ${min}` };
  }
  
  if (max !== undefined && numValue > max) {
    return { valid: false, error: `Must be no more than ${max}` };
  }
  
  return { valid: true, value: numValue };
}

// Validate gemstone input parameters
export function validateGemstoneInput(data: {
  caratWeight?: string | number;
  price?: string | number;
  name?: string;
  certification?: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  
  // Validate carat weight
  if (data.caratWeight !== undefined) {
    const caratValidation = validateNumericInput(data.caratWeight, 0.01, 1000);
    if (!caratValidation.valid) {
      errors.caratWeight = caratValidation.error || 'Invalid carat weight';
    }
  }
  
  // Validate price
  if (data.price !== undefined) {
    const priceValidation = validateNumericInput(data.price, 0, 10000000);
    if (!priceValidation.valid) {
      errors.price = priceValidation.error || 'Invalid price';
    }
  }
  
  // Validate name
  if (data.name !== undefined) {
    const sanitizedName = sanitizeInput(data.name);
    if (sanitizedName.length < 2 || sanitizedName.length > 100) {
      errors.name = 'Name must be between 2 and 100 characters';
    }
  }
  
  // Validate certification ID
  if (data.certification !== undefined) {
    const sanitizedCert = sanitizeInput(data.certification);
    if (sanitizedCert.length > 50) {
      errors.certification = 'Certification ID must be less than 50 characters';
    }
    
    // Check for valid certification format (alphanumeric with dashes/spaces)
    if (!/^[a-zA-Z0-9\s\-_]+$/.test(sanitizedCert)) {
      errors.certification = 'Certification ID contains invalid characters';
    }
  }
  
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

// Rate limiting helper (client-side tracking)
class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  
  isAllowed(key: string, maxRequests: number, windowMs: number): boolean {
    const now = Date.now();
    const requests = this.requests.get(key) || [];
    
    // Remove old requests outside the window
    const validRequests = requests.filter(time => now - time < windowMs);
    
    if (validRequests.length >= maxRequests) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(key, validRequests);
    return true;
  }
}

export const rateLimiter = new RateLimiter();

// Content Security Policy helpers
export function createCSPNonce(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

// Wallet address validation
export function validateWalletAddress(address: string): boolean {
  // Ethereum address validation
  const ethRegex = /^0x[a-fA-F0-9]{40}$/;
  return ethRegex.test(address);
}

// URL validation for external links
export function validateURL(url: string): boolean {
  try {
    const parsed = new URL(url);
    // Only allow https and http protocols
    return ['https:', 'http:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

// Color value validation for the color picker
export function validateColorValue(color: string): boolean {
  // Hex color validation
  const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  if (hexRegex.test(color)) return true;
  
  // RGB validation
  const rgbRegex = /^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/;
  const rgbMatch = color.match(rgbRegex);
  if (rgbMatch) {
    const [, r, g, b] = rgbMatch.map(Number);
    return r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255;
  }
  
  return false;
}

// Session timeout warning
export function shouldWarnSessionTimeout(lastActivity: number, warningThresholdMs: number): boolean {
  return Date.now() - lastActivity > warningThresholdMs;
}