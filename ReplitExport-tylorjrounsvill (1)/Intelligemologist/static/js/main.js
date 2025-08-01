// Main JavaScript for Gemstone Analysis Application

class GemstoneAnalyzer {
    constructor() {
        this.init();
    }

    init() {
        this.setupFileUpload();
        this.setupImageViewer();
        this.initializeAnalysisDisplay();
    }

    setupFileUpload() {
        const uploadArea = document.getElementById('upload-area');
        const fileInput = document.getElementById('file-input');
        
        if (!uploadArea || !fileInput) return;

        // Drag and drop functionality
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFileSelect(files[0]);
            }
        });

        // Click to upload
        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleFileSelect(e.target.files[0]);
            }
        });
    }

    handleFileSelect(file) {
        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/tiff', 'image/bmp'];
        if (!allowedTypes.includes(file.type)) {
            this.showAlert('Please select a valid image file (JPEG, PNG, TIFF, or BMP)', 'error');
            return;
        }

        // Validate file size (16MB limit)
        const maxSize = 16 * 1024 * 1024;
        if (file.size > maxSize) {
            this.showAlert('File size must be less than 16MB', 'error');
            return;
        }

        // Preview image
        this.previewImage(file);
        
        // Submit form
        this.submitFile(file);
    }

    previewImage(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const preview = document.getElementById('image-preview');
            if (preview) {
                preview.src = e.target.result;
                preview.style.display = 'block';
            }
        };
        reader.readAsDataURL(file);
    }

    submitFile(file) {
        const formData = new FormData();
        formData.append('file', file);

        this.showLoading('Uploading and analyzing your gemstone image...');

        fetch('/upload', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (response.redirected) {
                window.location.href = response.url;
            } else {
                throw new Error('Upload failed');
            }
        })
        .catch(error => {
            console.error('Upload error:', error);
            this.hideLoading();
            this.showAlert('Upload failed. Please try again.', 'error');
        });
    }

    setupImageViewer() {
        const imageContainer = document.getElementById('image-container');
        const analysisImage = document.getElementById('analysis-image');
        
        if (!imageContainer || !analysisImage) return;

        // Add zoom functionality
        let scale = 1;
        let isDragging = false;
        let startX, startY, translateX = 0, translateY = 0;

        analysisImage.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY > 0 ? 0.9 : 1.1;
            scale *= delta;
            scale = Math.max(0.5, Math.min(3, scale));
            this.updateImageTransform(analysisImage, scale, translateX, translateY);
        });

        analysisImage.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX - translateX;
            startY = e.clientY - translateY;
            analysisImage.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            translateX = e.clientX - startX;
            translateY = e.clientY - startY;
            this.updateImageTransform(analysisImage, scale, translateX, translateY);
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            analysisImage.style.cursor = 'grab';
        });

        // Reset zoom button
        const resetBtn = document.getElementById('reset-zoom');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                scale = 1;
                translateX = 0;
                translateY = 0;
                this.updateImageTransform(analysisImage, scale, translateX, translateY);
            });
        }
    }

    updateImageTransform(element, scale, translateX, translateY) {
        element.style.transform = `scale(${scale}) translate(${translateX}px, ${translateY}px)`;
    }

    initializeAnalysisDisplay() {
        const analysisId = document.getElementById('analysis-data')?.dataset.analysisId;
        if (!analysisId) return;

        // Load analysis data and display results
        this.loadAnalysisData(analysisId);
    }

    loadAnalysisData(analysisId) {
        fetch(`/api/analysis/${analysisId}`)
            .then(response => response.json())
            .then(data => {
                this.displayAnalysisResults(data);
                this.drawDetectionOverlays(data.detections);
            })
            .catch(error => {
                console.error('Failed to load analysis data:', error);
                this.showAlert('Failed to load analysis results', 'error');
            });
    }

    displayAnalysisResults(data) {
        // Update inclusion count
        const inclusionCount = document.getElementById('inclusion-count');
        if (inclusionCount) {
            inclusionCount.textContent = data.inclusions_detected;
        }

        // Update confidence bars
        this.updateConfidenceBar('overall-confidence', data.confidence_score);
        this.updateConfidenceBar('synthetic-confidence', data.synthetic_confidence);
        this.updateConfidenceBar('treatment-confidence', data.treatment_confidence);

        // Update classification results
        const syntheticResult = document.getElementById('synthetic-result');
        if (syntheticResult) {
            syntheticResult.textContent = data.is_synthetic ? 'Synthetic' : 'Natural';
            syntheticResult.className = `badge ${data.is_synthetic ? 'bg-warning' : 'bg-success'}`;
        }

        const treatmentResult = document.getElementById('treatment-result');
        if (treatmentResult) {
            treatmentResult.textContent = data.treatment_detected ? 'Treated' : 'Untreated';
            treatmentResult.className = `badge ${data.treatment_detected ? 'bg-warning' : 'bg-success'}`;
        }

        // Animate confidence bars
        setTimeout(() => {
            this.animateConfidenceBars();
        }, 500);
    }

    updateConfidenceBar(elementId, confidence) {
        const bar = document.getElementById(elementId);
        if (!bar) return;

        const percentage = Math.round(confidence * 100);
        const fill = bar.querySelector('.confidence-fill');
        
        if (fill) {
            fill.style.width = `${percentage}%`;
            
            // Update color based on confidence level
            fill.className = 'confidence-fill';
            if (percentage >= 70) {
                fill.classList.add('confidence-high');
            } else if (percentage >= 40) {
                fill.classList.add('confidence-medium');
            } else {
                fill.classList.add('confidence-low');
            }
        }

        // Update percentage text
        const percentageText = bar.querySelector('.confidence-percentage');
        if (percentageText) {
            percentageText.textContent = `${percentage}%`;
        }
    }

    animateConfidenceBars() {
        const bars = document.querySelectorAll('.confidence-fill');
        bars.forEach((bar, index) => {
            setTimeout(() => {
                bar.style.transition = 'width 1s ease-in-out';
            }, index * 200);
        });
    }

    drawDetectionOverlays(detections) {
        const imageContainer = document.getElementById('image-container');
        const analysisImage = document.getElementById('analysis-image');
        
        if (!imageContainer || !analysisImage || !detections) return;

        // Clear existing overlays
        const existingOverlays = imageContainer.querySelectorAll('.detection-overlay');
        existingOverlays.forEach(overlay => overlay.remove());

        // Wait for image to load
        if (analysisImage.complete) {
            this.createOverlays(imageContainer, analysisImage, detections);
        } else {
            analysisImage.addEventListener('load', () => {
                this.createOverlays(imageContainer, analysisImage, detections);
            });
        }
    }

    createOverlays(container, image, detections) {
        const imageRect = image.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        
        detections.forEach((detection, index) => {
            const overlay = document.createElement('div');
            overlay.className = `detection-overlay detection-${detection.class_name.split('_')[0]}`;
            
            // Calculate overlay position
            const [x1, y1, x2, y2] = detection.bbox;
            const scaleX = imageRect.width / image.naturalWidth;
            const scaleY = imageRect.height / image.naturalHeight;
            
            const left = x1 * scaleX;
            const top = y1 * scaleY;
            const width = (x2 - x1) * scaleX;
            const height = (y2 - y1) * scaleY;
            
            overlay.style.left = `${left}px`;
            overlay.style.top = `${top}px`;
            overlay.style.width = `${width}px`;
            overlay.style.height = `${height}px`;
            
            // Add label
            const label = document.createElement('div');
            label.className = 'detection-label';
            label.textContent = `${detection.class_name}: ${(detection.confidence * 100).toFixed(1)}%`;
            overlay.appendChild(label);
            
            // Add click handler for details
            overlay.addEventListener('click', () => {
                this.showDetectionDetails(detection);
            });
            
            container.appendChild(overlay);
            
            // Animate overlay appearance
            setTimeout(() => {
                overlay.style.opacity = '1';
                overlay.style.transform = 'scale(1)';
            }, index * 100);
        });
    }

    showDetectionDetails(detection) {
        const modal = document.getElementById('detection-modal');
        if (!modal) return;

        // Update modal content
        document.getElementById('detection-type').textContent = detection.class_name.replace('_', ' ');
        document.getElementById('detection-confidence').textContent = `${(detection.confidence * 100).toFixed(1)}%`;
        
        // Show modal (assuming Bootstrap modal)
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    }

    showLoading(message = 'Processing...') {
        let loadingOverlay = document.getElementById('loading-overlay');
        
        if (!loadingOverlay) {
            loadingOverlay = document.createElement('div');
            loadingOverlay.id = 'loading-overlay';
            loadingOverlay.className = 'loading-overlay';
            loadingOverlay.innerHTML = `
                <div class="loading-content">
                    <div class="loading-spinner"></div>
                    <h5 id="loading-message">${message}</h5>
                </div>
            `;
            document.body.appendChild(loadingOverlay);
        } else {
            document.getElementById('loading-message').textContent = message;
            loadingOverlay.style.display = 'flex';
        }
    }

    hideLoading() {
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = 'none';
        }
    }

    showAlert(message, type = 'info') {
        const alertContainer = document.getElementById('alert-container');
        if (!alertContainer) return;

        const alert = document.createElement('div');
        alert.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show`;
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        alertContainer.appendChild(alert);
        
        // Auto-dismiss after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new GemstoneAnalyzer();
});

// Utility functions
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function getInclusionTypeDescription(type) {
    const descriptions = {
        'crystal_inclusion': 'Solid mineral crystals trapped within the gemstone during formation',
        'fluid_inclusion': 'Liquid or gas bubbles trapped during crystallization',
        'needle_inclusion': 'Thin, needle-like inclusions often of rutile or other minerals',
        'cavity': 'Empty spaces or voids within the gemstone structure',
        'fracture': 'Cracks or breaks in the crystal structure',
        'surface_blemish': 'Surface imperfections or marks on the gemstone'
    };
    return descriptions[type] || 'Unknown inclusion type';
}
