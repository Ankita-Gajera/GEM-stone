import cv2
import numpy as np
import logging
from PIL import Image
import os

class GemstoneAnalyzer:
    """AI-powered gemstone inclusion analysis using OpenCV computer vision"""
    
    def __init__(self):
        # Classification thresholds
        self.inclusion_threshold = 0.5
        self.synthetic_threshold = 0.6
        self.treatment_threshold = 0.55
        
        # Initialize cascade classifiers for detection
        self.load_detectors()
        
        logging.info("GemstoneAnalyzer initialized with OpenCV-based detection")
    
    def load_detectors(self):
        """Initialize OpenCV-based detectors"""
        try:
            # We'll use traditional computer vision techniques instead of deep learning
            # This includes edge detection, contour analysis, and color analysis
            self.edge_detector = cv2.Canny
            self.contour_detector = cv2.findContours
            logging.info("OpenCV detectors initialized successfully")
                
        except Exception as e:
            logging.error(f"Failed to initialize detectors: {str(e)}")
            raise Exception(f"Detector initialization failed: {str(e)}")
    
    def preprocess_image(self, image_path):
        """Preprocess image for optimal gemstone analysis"""
        try:
            # Load image
            image = cv2.imread(image_path)
            if image is None:
                raise ValueError("Could not load image")
            
            # Convert to RGB
            image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
            
            # Enhance contrast and brightness for better inclusion detection
            lab = cv2.cvtColor(image_rgb, cv2.COLOR_RGB2LAB)
            l, a, b = cv2.split(lab)
            
            # Apply CLAHE (Contrast Limited Adaptive Histogram Equalization)
            clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8,8))
            l = clahe.apply(l)
            
            # Merge channels and convert back to RGB
            enhanced = cv2.merge([l, a, b])
            enhanced_rgb = cv2.cvtColor(enhanced, cv2.COLOR_LAB2RGB)
            
            # Noise reduction
            denoised = cv2.bilateralFilter(enhanced_rgb, 9, 75, 75)
            
            return denoised, image_rgb
            
        except Exception as e:
            logging.error(f"Image preprocessing failed: {str(e)}")
            raise Exception(f"Image preprocessing failed: {str(e)}")
    
    def detect_inclusions(self, image):
        """Detect inclusions using OpenCV computer vision techniques"""
        try:
            # Convert to grayscale for analysis
            gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
            
            # Apply Gaussian blur to reduce noise
            blurred = cv2.GaussianBlur(gray, (5, 5), 0)
            
            # Edge detection
            edges = cv2.Canny(blurred, 50, 150)
            
            # Find contours
            contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            
            detections = []
            height, width = image.shape[:2]
            
            for i, contour in enumerate(contours):
                # Filter contours by area
                area = cv2.contourArea(contour)
                if area < 50 or area > width * height * 0.1:  # Filter very small or very large areas
                    continue
                
                # Get bounding rectangle
                x, y, w, h = cv2.boundingRect(contour)
                
                # Calculate aspect ratio to filter obvious non-inclusions
                aspect_ratio = float(w) / h
                if aspect_ratio < 0.1 or aspect_ratio > 10:  # Filter very elongated shapes
                    continue
                
                # Calculate confidence based on contour properties
                perimeter = cv2.arcLength(contour, True)
                circularity = 4 * np.pi * area / (perimeter * perimeter) if perimeter > 0 else 0
                confidence = min(0.9, max(0.3, float(circularity) + 0.2))  # Basic confidence scoring
                
                if confidence > self.inclusion_threshold:
                    # Classify inclusion type based on shape and size
                    class_id = self.classify_inclusion_type(contour, area, aspect_ratio)
                    
                    detection = {
                        'bbox': [float(x), float(y), float(x + w), float(y + h)],
                        'confidence': float(confidence),
                        'class_id': class_id,
                        'class_name': self.get_class_name(class_id),
                        'type': 'inclusion'
                    }
                    detections.append(detection)
            
            return detections
            
        except Exception as e:
            logging.error(f"Inclusion detection failed: {str(e)}")
            return []
    
    def classify_inclusion_type(self, contour, area, aspect_ratio):
        """Classify inclusion type based on geometric properties"""
        try:
            # Simple heuristic classification based on shape properties
            perimeter = cv2.arcLength(contour, True)
            circularity = 4 * np.pi * area / (perimeter * perimeter) if perimeter > 0 else 0
            
            if circularity > 0.7:
                return 1 if area < 200 else 0  # Small circular = fluid, large = crystal
            elif aspect_ratio > 3:
                return 2  # Elongated = needle inclusion
            elif circularity < 0.3:
                return 4  # Irregular = fracture
            else:
                return 0  # Default to crystal inclusion
                
        except Exception as e:
            logging.error(f"Classification failed: {str(e)}")
            return 0
    
    def classify_synthetic_natural(self, image):
        """Classify if gemstone is synthetic or natural"""
        try:
            # This is a simplified approach - in practice, you would use
            # a specialized model trained on synthetic vs natural gemstones
            
            # Analyze image characteristics that might indicate synthetic origin
            gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
            
            # Check for regular patterns that might indicate synthetic growth
            # Use Fourier transform to detect periodic patterns
            f_transform = np.fft.fft2(gray)
            f_shift = np.fft.fftshift(f_transform)
            magnitude_spectrum = np.log(np.abs(f_shift) + 1)
            
            # Calculate variance in frequency domain
            freq_variance = np.var(magnitude_spectrum)
            
            # Heuristic: synthetic gems often have more regular patterns
            # This is a simplified approach - real implementation would use ML
            synthetic_score = min(1.0, float(freq_variance) / 10000.0)
            
            is_synthetic = synthetic_score > self.synthetic_threshold
            
            return is_synthetic, synthetic_score
            
        except Exception as e:
            logging.error(f"Synthetic classification failed: {str(e)}")
            return False, 0.0
    
    def detect_treatment(self, image):
        """Detect if gemstone has been treated"""
        try:
            # Simplified treatment detection based on color distribution analysis
            # Real implementation would use specialized ML models
            
            # Convert to HSV for better color analysis
            hsv = cv2.cvtColor(image, cv2.COLOR_RGB2HSV)
            
            # Analyze color distribution
            hist_h = cv2.calcHist([hsv], [0], None, [180], [0, 180])
            hist_s = cv2.calcHist([hsv], [1], None, [256], [0, 256])
            
            # Look for unnatural color concentrations that might indicate treatment
            h_mean = np.average(hist_h)
            s_mean = np.average(hist_s)
            h_peaks = np.sum(hist_h > h_mean * 3)
            s_peaks = np.sum(hist_s > s_mean * 3)
            
            # Heuristic: treated gems might show concentrated color peaks
            treatment_score = min(1.0, (h_peaks + s_peaks) / 50.0)
            
            treatment_detected = treatment_score > self.treatment_threshold
            
            return treatment_detected, treatment_score
            
        except Exception as e:
            logging.error(f"Treatment detection failed: {str(e)}")
            return False, 0.0
    
    def get_class_name(self, class_id):
        """Get class name for detected objects"""
        # Define common inclusion types
        inclusion_classes = {
            0: 'crystal_inclusion',
            1: 'fluid_inclusion',
            2: 'needle_inclusion',
            3: 'cavity',
            4: 'fracture',
            5: 'surface_blemish'
        }
        return inclusion_classes.get(class_id, f'unknown_class_{class_id}')
    
    def analyze_gemstone(self, image_path):
        """Complete gemstone analysis pipeline"""
        try:
            logging.info(f"Starting gemstone analysis for {image_path}")
            
            # Preprocess image
            processed_image, original_image = self.preprocess_image(image_path)
            
            # Detect inclusions
            detections = self.detect_inclusions(processed_image)
            
            # Classify synthetic vs natural
            is_synthetic, synthetic_confidence = self.classify_synthetic_natural(processed_image)
            
            # Detect treatment
            treatment_detected, treatment_confidence = self.detect_treatment(processed_image)
            
            # Calculate overall confidence
            if detections:
                overall_confidence = np.mean([d['confidence'] for d in detections])
            else:
                overall_confidence = 0.0
            
            results = {
                'inclusions_count': len(detections),
                'detections': detections,
                'overall_confidence': overall_confidence,
                'is_synthetic': is_synthetic,
                'synthetic_confidence': synthetic_confidence,
                'treatment_detected': treatment_detected,
                'treatment_confidence': treatment_confidence,
                'image_shape': original_image.shape
            }
            
            logging.info(f"Analysis complete: {len(detections)} inclusions detected")
            return results
            
        except Exception as e:
            logging.error(f"Gemstone analysis failed: {str(e)}")
            raise Exception(f"Analysis failed: {str(e)}")
