// Global variables
let currentLanguage = 'english';
let stream = null;

// DOM Elements
const fileInput = document.getElementById('fileInput');
const uploadBox = document.getElementById('uploadBox');
const resultsSection = document.getElementById('resultsSection');
const loadingElement = document.getElementById('loading');
const englishBtn = document.getElementById('englishBtn');
const kannadaBtn = document.getElementById('kannadaBtn');
const cameraBtn = document.getElementById('cameraBtn');
const cameraContainer = document.getElementById('cameraContainer');
const video = document.getElementById('video');
const captureBtn = document.getElementById('captureBtn');
const newScanBtn = document.getElementById('newScanBtn');
const saveReportBtn = document.getElementById('saveReportBtn');
const modelStatus = document.getElementById('modelStatus');
const confidenceFill = document.getElementById('confidenceFill');

// Language texts - Complete translation
const languageTexts = {
    english: {
        uploadText: "Upload plant image or capture from camera",
        uploadSubtext: "Supports JPG, PNG formats - Rice, Ragi, Sugarcane",
        resultsTitle: "Detection Results",
        originalLabel: "Original Image",
        heatmapLabel: "AI Heatmap Analysis",
        detectionLabel: "Pest Detected",
        recommendationsLabel: "Expert Recommendations",
        loadingText: "Analyzing image with AI...",
        noPrediction: "No prediction yet",
        confidence: "Confidence: ",
        newScanBtn: "New Scan",
        cameraText: "Open Camera",
        captureText: "Capture Image",
        realModelText: "Using AI model for predictions",
        mockModelText: "Using enhanced analysis for predictions",
        title: "AgriScan-ViT",
        subtitle: "Multimodal AI Framework for Pest Detection in Precision Agriculture",
        footer: "Developed by AgriScan-ViT Research Team | Dayananda Sagar Academy of Technology and Management"
    },
    kannada: {
        uploadText: "ಸಸ್ಯದ ಚಿತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಕ್ಯಾಮೆರಾದಿಂದ ಚಿತ್ರ ತೆಗೆಯಿರಿ",
        uploadSubtext: "JPG, PNG ಫಾರ್ಮಾಟ್ಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ - ಭತ್ತ, ರಾಗಿ, ಕಬ್ಬು",
        resultsTitle: "ಕಂಡುಹಿಡಿಯುವ ಫಲಿತಾಂಶಗಳು",
        originalLabel: "ಮೂಲ ಚಿತ್ರ",
        heatmapLabel: "AI ಹೀಟ್‌ಮ್ಯಾಪ್ ವಿಶ್ಲೇಷಣೆ",
        detectionLabel: "ಕೀಟ ಕಂಡುಬಂದಿದೆ",
        recommendationsLabel: "ತಜ್ಞರ ಶಿಫಾರಸುಗಳು",
        loadingText: "AI ಜೊತೆಗೆ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
        noPrediction: "ಇನ್ನೂ ಊಹಿಸಲಾಗಿಲ್ಲ",
        confidence: "ನಂಬಿಕೆ: ",
        newScanBtn: "ಹೊಸ ಸ್ಕ್ಯಾನ್",
        cameraText: "ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ",
        captureText: "ಚಿತ್ರ ತೆಗೆಯಿರಿ",
        realModelText: "ಪ್ರಿಡಿಕ್ಷನ್ಗಳಿಗೆ AI ಮಾದರಿಯನ್ನು ಬಳಸುವುದು",
        mockModelText: "ಪ್ರಿಡಿಕ್ಷನ್ಗಳಿಗೆ ವರ್ಧಿತ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಬಳಸುವುದು",
        title: "AgriScan-ViT",
        subtitle: "ಪ್ರಿಸಿಷನ್ ಕೃಷಿಯಲ್ಲಿ ಕೀಟ ಪತ್ತೆಹಚ್ಚಲು ಬಹುಮಾಧ್ಯಮ AI ಚೌಕಟ್ಟು",
        footer: "AgriScan-ViT ಸಂಶೋಧನಾ ತಂಡದಿಂದ ಅಭಿವೃದ್ಧಿಪಡಿಸಲಾಗಿದೆ | ದಯಾನಂದ ಸಾಗರ್ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ನಿರ್ವಹಣಾ ಅಕಾಡೆಮಿ"
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set up event listeners
    fileInput.addEventListener('change', handleFileUpload);
    englishBtn.addEventListener('click', () => switchLanguage('english'));
    kannadaBtn.addEventListener('click', () => switchLanguage('kannada'));
    cameraBtn.addEventListener('click', openCamera);
    captureBtn.addEventListener('click', captureImage);
    newScanBtn.addEventListener('click', resetScanner);
    saveReportBtn.addEventListener('click', saveReport);
    
    // Set up drag and drop
    setupDragAndDrop();
    
    // Set initial language
    switchLanguage('english');
    
    // Check API status
    checkApiStatus();
    
    // Add animation classes
    setTimeout(() => {
        document.querySelectorAll('.upload-box, .camera-btn').forEach(el => {
            el.classList.add('fade-in');
        });
    }, 100);
});

// Check if API is running
async function checkApiStatus() {
    try {
        const response = await fetch('http://localhost:5000/api/status');
        const data = await response.json();
        
        if (data.model_loaded) {
            updateElementText('modelStatus', languageTexts[currentLanguage].realModelText);
        } else if (data.fallback_model_loaded) {
            updateElementText('modelStatus', languageTexts[currentLanguage].mockModelText);
        }
    } catch (error) {
        console.log('API status check failed, but continuing anyway');
    }
}

// Set up drag and drop functionality
function setupDragAndDrop() {
    const uploadBox = document.getElementById('uploadBox');
    
    uploadBox.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadBox.classList.add('drag-over');
    });

    uploadBox.addEventListener('dragleave', () => {
        uploadBox.classList.remove('drag-over');
    });

    uploadBox.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadBox.classList.remove('drag-over');
        
        if (e.dataTransfer.files.length) {
            fileInput.files = e.dataTransfer.files;
            handleFileUpload({ target: fileInput });
        }
    });
}

// Handle file upload
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (file && isImageFile(file)) {
        processImage(file);
    } else {
        alert(currentLanguage === 'english' 
            ? 'Please select a valid image file (JPG, PNG)' 
            : 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಚಿತ್ರ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ (JPG, PNG)');
    }
}

// Check if file is an image
function isImageFile(file) {
    return file.type.match('image.*');
}

// Process the image through the API
async function processImage(file) {
    showLoading();
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('language', currentLanguage);
    
    try {
        const response = await fetch('http://localhost:5000/api/predict', {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error(`Server error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }
        
        displayResults(data);
    } catch (error) {
        console.error('Error:', error);
        alert(currentLanguage === 'english' 
            ? 'Error processing image. Please try again.' 
            : 'ಚಿತ್ರವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುವಲ್ಲಿ ದೋಷ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.');
    } finally {
        hideLoading();
    }
}

// Display results
function displayResults(data) {
    // Update UI with results
    updateElementText('predictionResult', data.prediction);
    
    // Update confidence meter
    const confidencePercent = (data.confidence * 100).toFixed(2);
    updateElementText('confidenceResult', 
        currentLanguage === 'english' ? 
        `Confidence: ${confidencePercent}%` : 
        `ನಂಬಿಕೆ: ${confidencePercent}%`);
    
    // Animate confidence fill
    confidenceFill.style.width = `${data.confidence * 100}%`;
    
    // Display images
    document.getElementById('originalImage').src = data.original_image;
    document.getElementById('heatmapImage').src = data.heatmap;
    
    // Display recommendations
    const recommendationsList = document.getElementById('recommendationsList');
    recommendationsList.innerHTML = '';
    
    data.recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recommendationsList.appendChild(li);
    });
    
    // Show model status
    if (data.model_type === 'custom') {
        updateElementText('modelStatus', languageTexts[currentLanguage].realModelText);
    } else {
        updateElementText('modelStatus', languageTexts[currentLanguage].mockModelText);
    }
    
    // Show results section with animation
    resultsSection.classList.remove('hidden');
    uploadBox.classList.add('hidden');
    resultsSection.classList.add('fade-in');
}

// Switch language
function switchLanguage(lang) {
    currentLanguage = lang;
    
    // Update button states
    englishBtn.classList.toggle('active', lang === 'english');
    kannadaBtn.classList.toggle('active', lang === 'kannada');
    
    // Update all text elements
    updateAllTextElements();
}

// Update all text elements based on current language
function updateAllTextElements() {
    Object.keys(languageTexts[currentLanguage]).forEach(key => {
        updateElementText(key, languageTexts[currentLanguage][key]);
    });
}

// Helper function to update element text
function updateElementText(elementId, text) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = text;
    }
}

// Open camera
async function openCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'environment',
                width: { ideal: 1280 },
                height: { ideal: 720 }
            } 
        });
        video.srcObject = stream;
        cameraContainer.classList.remove('hidden');
        cameraBtn.classList.add('hidden');
    } catch (error) {
        console.error('Error accessing camera:', error);
        alert(currentLanguage === 'english' 
            ? 'Cannot access camera. Please check permissions.' 
            : 'ಕ್ಯಾಮೆರಾಕ್ಕೆ ಪ್ರವೇಶಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.');
    }
}

// Capture image from camera
function captureImage() {
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    canvas.toBlob(blob => {
        const file = new File([blob], 'capture.jpg', { type: 'image/jpeg' });
        processImage(file);
        closeCamera();
    }, 'image/jpeg', 0.8);
}

// Close camera
function closeCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
    cameraContainer.classList.add('hidden');
    cameraBtn.classList.remove('hidden');
}

// Reset scanner for new scan
function resetScanner() {
    resultsSection.classList.add('hidden');
    uploadBox.classList.remove('hidden');
    fileInput.value = '';
    closeCamera();
    
    // Reset confidence meter
    confidenceFill.style.width = '0%';
}

// Save report
function saveReport() {
    const resultSection = document.getElementById('resultsSection');
    
    html2canvas(resultSection).then(canvas => {
        const link = document.createElement('a');
        link.download = 'agriscan-report.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
}

// Show loading indicator
function showLoading() {
    loadingElement.classList.remove('hidden');
    updateElementText('loadingText', languageTexts[currentLanguage].loadingText);
}

// Hide loading indicator
function hideLoading() {
    loadingElement.classList.add('hidden');
}

// Add html2canvas for report saving
document.head.innerHTML += '<script src="https://html2canvas.hertzen.com/dist/html2canvas.min.js"></script>';