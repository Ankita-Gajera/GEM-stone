import cv2
import numpy as np
from PIL import Image
import logging

class ImageProcessor:
    """Image processing utilities for gemstone analysis"""
    
    @staticmethod
    def validate_image(image_path):
        """Validate if image is suitable for analysis"""
        try:
            image = cv2.imread(image_path)
            if image is None:
                return False, "Could not read image file"
            
            height, width = image.shape[:2]
            
            # Check minimum resolution
            if width < 800 or height < 600:
                return False, "Image resolution too low (minimum 800x600)"
            
            # Check if image is too dark or bright
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            mean_brightness = np.mean(gray)
            
            if mean_brightness < 30:
                return False, "Image is too dark"
            elif mean_brightness > 220:
                return False, "Image is too bright"
            
            return True, "Image is valid"
            
        except Exception as e:
            return False, f"Image validation failed: {str(e)}"
    
    @staticmethod
    def enhance_for_inclusion_detection(image):
        """Enhance image specifically for inclusion detection"""
        try:
            # Convert to LAB color space
            lab = cv2.cvtColor(image, cv2.COLOR_RGB2LAB)
            l, a, b = cv2.split(lab)
            
            # Apply CLAHE to L channel
            clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8,8))
            l = clahe.apply(l)
            
            # Merge and convert back
            enhanced = cv2.merge([l, a, b])
            enhanced_rgb = cv2.cvtColor(enhanced, cv2.COLOR_LAB2RGB)
            
            # Apply unsharp masking for edge enhancement
            gaussian = cv2.GaussianBlur(enhanced_rgb, (0, 0), 2.0)
            unsharp_mask = cv2.addWeighted(enhanced_rgb, 1.5, gaussian, -0.5, 0)
            
            return unsharp_mask
            
        except Exception as e:
            logging.error(f"Image enhancement failed: {str(e)}")
            return image
    
    @staticmethod
    def create_inclusion_overlay(image_shape, detections):
        """Create overlay image with inclusion markers"""
        try:
            height, width = image_shape[:2]
            overlay = np.zeros((height, width, 4), dtype=np.uint8)
            
            for detection in detections:
                bbox = detection['bbox']
                confidence = detection['confidence']
                class_name = detection['class_name']
                
                x1, y1, x2, y2 = map(int, bbox)
                
                # Color based on inclusion type
                colors = {
                    'crystal_inclusion': (255, 0, 0, 150),     # Red
                    'fluid_inclusion': (0, 0, 255, 150),      # Blue
                    'needle_inclusion': (255, 255, 0, 150),   # Yellow
                    'cavity': (255, 0, 255, 150),             # Magenta
                    'fracture': (255, 165, 0, 150),           # Orange
                    'surface_blemish': (0, 255, 0, 150)       # Green
                }
                
                color = colors.get(class_name, (128, 128, 128, 150))
                
                # Draw bounding box
                cv2.rectangle(overlay, (x1, y1), (x2, y2), color, 2)
                
                # Add label
                label = f"{class_name}: {confidence:.2f}"
                label_size = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)[0]
                
                # Background for text
                cv2.rectangle(overlay, (x1, y1 - label_size[1] - 10), 
                            (x1 + label_size[0], y1), color, -1)
                
                # Text
                cv2.putText(overlay, label, (x1, y1 - 5), 
                          cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255, 255), 1)
            
            return overlay
            
        except Exception as e:
            logging.error(f"Overlay creation failed: {str(e)}")
            return np.zeros((image_shape[0], image_shape[1], 4), dtype=np.uint8)
    
    @staticmethod
    def resize_for_display(image, max_width=800, max_height=600):
        """Resize image for web display while maintaining aspect ratio"""
        try:
            height, width = image.shape[:2]
            
            # Calculate scaling factor
            scale_w = max_width / width
            scale_h = max_height / height
            scale = min(scale_w, scale_h, 1.0)  # Don't upscale
            
            if scale < 1.0:
                new_width = int(width * scale)
                new_height = int(height * scale)
                resized = cv2.resize(image, (new_width, new_height), interpolation=cv2.INTER_LANCZOS4)
                return resized, scale
            
            return image, 1.0
            
        except Exception as e:
            logging.error(f"Image resize failed: {str(e)}")
            return image, 1.0
    
    @staticmethod
    def convert_to_web_format(image, quality=85):
        """Convert image to web-friendly format"""
        try:
            # Convert to PIL Image
            pil_image = Image.fromarray(cv2.cvtColor(image, cv2.COLOR_RGB2BGR))
            
            # Convert to RGB if not already
            if pil_image.mode != 'RGB':
                pil_image = pil_image.convert('RGB')
            
            return pil_image
            
        except Exception as e:
            logging.error(f"Web format conversion failed: {str(e)}")
            return None
