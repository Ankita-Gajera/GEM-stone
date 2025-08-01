/**
 * Color validation and security utilities for the advanced color picker
 */

export interface ColorValue {
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
}

// Validate hex color input
export function validateHexColor(hex: string): boolean {
  const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  return hexRegex.test(hex);
}

// Validate RGB values
export function validateRGBValues(r: number, g: number, b: number): boolean {
  return (
    Number.isInteger(r) && r >= 0 && r <= 255 &&
    Number.isInteger(g) && g >= 0 && g <= 255 &&
    Number.isInteger(b) && b >= 0 && b <= 255
  );
}

// Validate HSL values
export function validateHSLValues(h: number, s: number, l: number): boolean {
  return (
    !isNaN(h) && h >= 0 && h <= 360 &&
    !isNaN(s) && s >= 0 && s <= 100 &&
    !isNaN(l) && l >= 0 && l <= 100
  );
}

// Sanitize and validate color input from user
export function sanitizeColorInput(input: string): string {
  return input.replace(/[^#a-fA-F0-9]/g, '').substring(0, 7);
}

// Safe hex to RGB conversion with validation
export function safeHexToRgb(hex: string): { r: number; g: number; b: number } | null {
  if (!validateHexColor(hex)) {
    return null;
  }

  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) {
    return null;
  }

  const r = parseInt(result[1], 16);
  const g = parseInt(result[2], 16);
  const b = parseInt(result[3], 16);

  if (!validateRGBValues(r, g, b)) {
    return null;
  }

  return { r, g, b };
}

// Safe RGB to hex conversion
export function safeRgbToHex(r: number, g: number, b: number): string | null {
  if (!validateRGBValues(r, g, b)) {
    return null;
  }
  
  const toHex = (value: number) => {
    const hex = Math.round(value).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// Validate color picker state
export function validateColorPickerState(
  primaryColor: ColorValue,
  secondaryColor: ColorValue,
  blendRatio: number
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Validate primary color
  if (!validateHexColor(primaryColor.hex)) {
    errors.push('Primary color hex value is invalid');
  }
  if (!validateRGBValues(primaryColor.rgb.r, primaryColor.rgb.g, primaryColor.rgb.b)) {
    errors.push('Primary color RGB values are invalid');
  }
  if (!validateHSLValues(primaryColor.hsl.h, primaryColor.hsl.s, primaryColor.hsl.l)) {
    errors.push('Primary color HSL values are invalid');
  }

  // Validate secondary color
  if (!validateHexColor(secondaryColor.hex)) {
    errors.push('Secondary color hex value is invalid');
  }
  if (!validateRGBValues(secondaryColor.rgb.r, secondaryColor.rgb.g, secondaryColor.rgb.b)) {
    errors.push('Secondary color RGB values are invalid');
  }
  if (!validateHSLValues(secondaryColor.hsl.h, secondaryColor.hsl.s, secondaryColor.hsl.l)) {
    errors.push('Secondary color HSL values are invalid');
  }

  // Validate blend ratio
  if (isNaN(blendRatio) || blendRatio < 0 || blendRatio > 100) {
    errors.push('Blend ratio must be between 0 and 100');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

// Safe color blending with validation
export function safeBlendColors(
  color1: ColorValue, 
  color2: ColorValue, 
  mode: string, 
  ratio: number
): ColorValue | null {
  const validation = validateColorPickerState(color1, color2, ratio);
  if (!validation.valid) {
    return null;
  }

  const { r: r1, g: g1, b: b1 } = color1.rgb;
  const { r: r2, g: g2, b: b2 } = color2.rgb;
  const normalizedRatio = Math.max(0, Math.min(100, ratio)) / 100;

  let r: number, g: number, b: number;

  try {
    switch (mode) {
      case 'linear':
        r = Math.round(r1 * (1 - normalizedRatio) + r2 * normalizedRatio);
        g = Math.round(g1 * (1 - normalizedRatio) + g2 * normalizedRatio);
        b = Math.round(b1 * (1 - normalizedRatio) + b2 * normalizedRatio);
        break;
      case 'multiply':
        r = Math.round((r1 * r2) / 255);
        g = Math.round((g1 * g2) / 255);
        b = Math.round((b1 * b2) / 255);
        break;
      case 'screen':
        r = Math.round(255 - ((255 - r1) * (255 - r2)) / 255);
        g = Math.round(255 - ((255 - g1) * (255 - g2)) / 255);
        b = Math.round(255 - ((255 - b1) * (255 - b2)) / 255);
        break;
      case 'overlay':
        r = r1 < 128 ? Math.round((2 * r1 * r2) / 255) : Math.round(255 - (2 * (255 - r1) * (255 - r2)) / 255);
        g = g1 < 128 ? Math.round((2 * g1 * g2) / 255) : Math.round(255 - (2 * (255 - g1) * (255 - g2)) / 255);
        b = b1 < 128 ? Math.round((2 * b1 * b2) / 255) : Math.round(255 - (2 * (255 - b1) * (255 - b2)) / 255);
        break;
      default:
        // Default to linear blend for safety
        r = Math.round(r1 * (1 - normalizedRatio) + r2 * normalizedRatio);
        g = Math.round(g1 * (1 - normalizedRatio) + g2 * normalizedRatio);
        b = Math.round(b1 * (1 - normalizedRatio) + b2 * normalizedRatio);
    }

    // Ensure values are within valid range
    r = Math.max(0, Math.min(255, r));
    g = Math.max(0, Math.min(255, g));
    b = Math.max(0, Math.min(255, b));

    const hex = safeRgbToHex(r, g, b);
    if (!hex) return null;

    const hsl = rgbToHsl(r, g, b);
    if (!validateHSLValues(hsl.h, hsl.s, hsl.l)) return null;

    return { hex, rgb: { r, g, b }, hsl };
  } catch (error) {
    // Safely handle errors without exposing internal details
    if (import.meta.env.MODE === 'development') {
      console.error('Error in color blending:', error);
    }
    return null;
  }
}

// Safe RGB to HSL conversion
function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

// Rate limiting for color picker updates to prevent excessive computations
export class ColorPickerRateLimiter {
  private lastUpdate = 0;
  private readonly minInterval = 50; // 50ms minimum between updates

  canUpdate(): boolean {
    const now = Date.now();
    if (now - this.lastUpdate < this.minInterval) {
      return false;
    }
    this.lastUpdate = now;
    return true;
  }
}

export const colorPickerRateLimiter = new ColorPickerRateLimiter();