from app import db
from datetime import datetime
import json

class GemstoneAnalysis(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    filename = db.Column(db.String(255), nullable=False)
    original_filename = db.Column(db.String(255), nullable=False)
    file_path = db.Column(db.String(500), nullable=False)
    upload_time = db.Column(db.DateTime, default=datetime.utcnow)
    analysis_time = db.Column(db.DateTime)
    
    # Analysis results
    inclusions_detected = db.Column(db.Integer, default=0)
    confidence_score = db.Column(db.Float)
    is_synthetic = db.Column(db.Boolean)
    synthetic_confidence = db.Column(db.Float)
    treatment_detected = db.Column(db.Boolean)
    treatment_confidence = db.Column(db.Float)
    
    # Store detection results as JSON
    detection_results = db.Column(db.Text)  # JSON string of bounding boxes and classifications
    
    def set_detection_results(self, results):
        """Store detection results as JSON string"""
        self.detection_results = json.dumps(results)
    
    def get_detection_results(self):
        """Retrieve detection results as Python object"""
        if self.detection_results:
            return json.loads(self.detection_results)
        return []
    
    def __repr__(self):
        return f'<GemstoneAnalysis {self.filename}>'
