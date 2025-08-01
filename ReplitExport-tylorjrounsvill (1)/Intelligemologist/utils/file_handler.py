import os
import uuid
from werkzeug.utils import secure_filename
import logging
from services.image_processor import ImageProcessor

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'tiff', 'tif', 'bmp'}

def allowed_file(filename):
    """Check if file has allowed extension"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def save_uploaded_file(file, upload_folder):
    """Save uploaded file with unique filename"""
    try:
        # Generate unique filename
        file_extension = file.filename.rsplit('.', 1)[1].lower()
        unique_filename = f"{uuid.uuid4().hex}.{file_extension}"
        
        # Create full file path
        file_path = os.path.join(upload_folder, unique_filename)
        
        # Save file
        file.save(file_path)
        
        # Validate the saved image
        is_valid, message = ImageProcessor.validate_image(file_path)
        if not is_valid:
            # Remove invalid file
            os.remove(file_path)
            raise ValueError(message)
        
        logging.info(f"File saved successfully: {unique_filename}")
        return unique_filename, file_path
        
    except Exception as e:
        logging.error(f"File save failed: {str(e)}")
        raise Exception(f"File save failed: {str(e)}")

def cleanup_old_files(upload_folder, max_age_hours=24):
    """Clean up old uploaded files"""
    try:
        import time
        current_time = time.time()
        max_age_seconds = max_age_hours * 3600
        
        for filename in os.listdir(upload_folder):
            if filename == '.gitkeep':
                continue
                
            file_path = os.path.join(upload_folder, filename)
            file_age = current_time - os.path.getctime(file_path)
            
            if file_age > max_age_seconds:
                os.remove(file_path)
                logging.info(f"Cleaned up old file: {filename}")
                
    except Exception as e:
        logging.error(f"File cleanup failed: {str(e)}")

def get_file_info(file_path):
    """Get information about uploaded file"""
    try:
        stat = os.stat(file_path)
        return {
            'size': stat.st_size,
            'size_mb': round(stat.st_size / (1024 * 1024), 2),
            'created': stat.st_ctime,
            'modified': stat.st_mtime
        }
    except Exception as e:
        logging.error(f"Failed to get file info: {str(e)}")
        return {}
