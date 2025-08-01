import os
import logging
from flask import render_template, request, flash, redirect, url_for, jsonify, send_from_directory
from werkzeug.utils import secure_filename
from app import app, db
from models import GemstoneAnalysis
from services.gemstone_analyzer import GemstoneAnalyzer
from utils.file_handler import allowed_file, save_uploaded_file
from datetime import datetime

# Initialize the gemstone analyzer
analyzer = GemstoneAnalyzer()

@app.route('/')
def index():
    """Main upload page"""
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_file():
    """Handle file upload and redirect to analysis"""
    if 'file' not in request.files:
        flash('No file selected', 'error')
        return redirect(url_for('index'))
    
    file = request.files['file']
    if file.filename == '':
        flash('No file selected', 'error')
        return redirect(url_for('index'))
    
    if file and allowed_file(file.filename):
        try:
            # Save the uploaded file
            filename, file_path = save_uploaded_file(file, app.config['UPLOAD_FOLDER'])
            
            # Create database record
            analysis = GemstoneAnalysis(
                filename=filename,
                original_filename=file.filename,
                file_path=file_path
            )
            db.session.add(analysis)
            db.session.commit()
            
            logging.info(f"File uploaded successfully: {filename}")
            return redirect(url_for('analyze_gemstone', analysis_id=analysis.id))
            
        except Exception as e:
            logging.error(f"Upload error: {str(e)}")
            flash(f'Upload failed: {str(e)}', 'error')
            return redirect(url_for('index'))
    else:
        flash('Invalid file type. Please upload a valid image file.', 'error')
        return redirect(url_for('index'))

@app.route('/analyze/<int:analysis_id>')
def analyze_gemstone(analysis_id):
    """Perform gemstone analysis and display results"""
    analysis = GemstoneAnalysis.query.get_or_404(analysis_id)
    
    # Check if analysis already performed
    if analysis.analysis_time is None:
        try:
            logging.info(f"Starting analysis for {analysis.filename}")
            
            # Perform the AI analysis
            results = analyzer.analyze_gemstone(analysis.file_path)
            
            # Update the analysis record with results
            analysis.analysis_time = datetime.utcnow()
            analysis.inclusions_detected = results.get('inclusions_count', 0)
            analysis.confidence_score = results.get('overall_confidence', 0.0)
            analysis.is_synthetic = results.get('is_synthetic', False)
            analysis.synthetic_confidence = results.get('synthetic_confidence', 0.0)
            analysis.treatment_detected = results.get('treatment_detected', False)
            analysis.treatment_confidence = results.get('treatment_confidence', 0.0)
            analysis.set_detection_results(results.get('detections', []))
            
            db.session.commit()
            logging.info(f"Analysis completed for {analysis.filename}")
            
        except Exception as e:
            logging.error(f"Analysis error: {str(e)}")
            flash(f'Analysis failed: {str(e)}', 'error')
            return redirect(url_for('index'))
    
    return render_template('analysis.html', analysis=analysis)

@app.route('/uploads/<filename>')
def uploaded_file(filename):
    """Serve uploaded files"""
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

@app.route('/api/analysis/<int:analysis_id>')
def get_analysis_data(analysis_id):
    """API endpoint to get analysis data for frontend processing"""
    analysis = GemstoneAnalysis.query.get_or_404(analysis_id)
    
    return jsonify({
        'id': analysis.id,
        'filename': analysis.filename,
        'inclusions_detected': analysis.inclusions_detected,
        'confidence_score': analysis.confidence_score,
        'is_synthetic': analysis.is_synthetic,
        'synthetic_confidence': analysis.synthetic_confidence,
        'treatment_detected': analysis.treatment_detected,
        'treatment_confidence': analysis.treatment_confidence,
        'detections': analysis.get_detection_results(),
        'image_url': url_for('uploaded_file', filename=analysis.filename)
    })

@app.route('/history')
def analysis_history():
    """Display analysis history"""
    analyses = GemstoneAnalysis.query.order_by(GemstoneAnalysis.upload_time.desc()).limit(20).all()
    return render_template('history.html', analyses=analyses)

@app.errorhandler(413)
def too_large(e):
    """Handle file too large error"""
    flash('File is too large. Maximum size is 16MB.', 'error')
    return redirect(url_for('index'))

@app.errorhandler(404)
def not_found(e):
    """Handle 404 errors"""
    return render_template('error.html', error="Page not found"), 404

@app.errorhandler(500)
def server_error(e):
    """Handle 500 errors"""
    return render_template('error.html', error="Internal server error"), 500
