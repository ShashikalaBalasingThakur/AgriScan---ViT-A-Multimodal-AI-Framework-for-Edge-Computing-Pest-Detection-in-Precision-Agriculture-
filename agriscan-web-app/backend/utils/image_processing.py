import cv2
import numpy as np
from PIL import Image
import matplotlib.pyplot as plt

def preprocess_image(image, target_size=(224, 224)):
    """Preprocess image for model prediction"""
    if len(image.shape) == 2:
        image = cv2.cvtColor(image, cv2.COLOR_GRAY2RGB)
    elif image.shape[2] == 4:
        image = cv2.cvtColor(image, cv2.COLOR_RGBA2RGB)
    
    image = cv2.resize(image, target_size)
    image = image.astype('float32') / 255.0
    
    return np.expand_dims(image, axis=0)

def generate_grad_cam(image):
    """Generate a synthetic heatmap for visualization"""
    height, width = image.shape[:2]
    
    # Convert to grayscale for edge detection
    gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
    
    # Detect edges and features
    edges = cv2.Canny(gray, 100, 200)
    contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    heatmap = np.zeros((height, width))
    
    # Create heat spots around detected features
    for contour in contours:
        if cv2.contourArea(contour) > 50:
            mask = np.zeros((height, width), np.uint8)
            cv2.drawContours(mask, [contour], -1, 255, -1)
            
            # Get bounding rectangle
            x, y, w, h = cv2.boundingRect(contour)
            center_x, center_y = x + w//2, y + h//2
            
            # Create Gaussian spot
            y_grid, x_grid = np.ogrid[:height, :width]
            distance = np.sqrt((x_grid - center_x)**2 + (y_grid - center_y)**2)
            spot = np.exp(-(distance**2) / (2 * (min(w, h)/2)**2))
            
            heatmap = np.maximum(heatmap, spot)
    
    # Normalize
    if heatmap.max() > 0:
        heatmap = heatmap / heatmap.max()
    
    # Apply color map
    heatmap_colored = plt.cm.viridis(heatmap)[:, :, :3]
    heatmap_colored = (heatmap_colored * 255).astype(np.uint8)
    
    return Image.fromarray(heatmap_colored)