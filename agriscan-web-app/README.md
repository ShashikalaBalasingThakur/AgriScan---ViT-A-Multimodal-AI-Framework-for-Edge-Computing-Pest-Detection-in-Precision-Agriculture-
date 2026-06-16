# AgriScan-ViT: A Multimodal AI Framework for Edge Computing Pest Detection in Precision Agriculture

## Overview

AgriScan-ViT is an AI-powered pest detection framework designed to support precision agriculture through accurate and efficient pest identification. The system leverages a hybrid Vision Transformer (ViT) architecture combined with multimodal image analysis to detect pests affecting major crops such as Rice, Ragi, and Sugarcane.

The framework is optimized for edge computing environments, enabling farmers and agricultural stakeholders to perform real-time pest detection using resource-constrained devices.

## Features

* Vision Transformer (ViT)-based pest detection
* Multimodal image processing using RGB and NIR imagery
* Real-time pest classification
* Edge-device deployment support
* Explainable AI using Grad-CAM visualization
* Farmer-friendly interface
* High-accuracy crop pest identification
* Lightweight and scalable architecture

## Target Crops

### Rice

* Brown Plant Hopper
* Blast Disease

### Ragi

* Stem Borer
* Leaf Blight

### Sugarcane

* Red Rot
* Early Shoot Borer

## System Architecture

1. Image Acquisition
2. Image Preprocessing
3. RGB + NIR Feature Extraction
4. Vision Transformer-Based Classification
5. Pest Prediction
6. Explainable AI Visualization
7. Recommendation Generation

## Technologies Used

### Programming Languages

* Python

### Libraries & Frameworks

* PyTorch
* OpenCV
* NumPy
* Pandas
* Matplotlib
* Scikit-learn
* Torchvision

### AI/ML Techniques

* Vision Transformers (ViT)
* Deep Learning
* Transfer Learning
* Image Classification
* Explainable AI (Grad-CAM)

## Project Structure

```text
AgriScan-Final/
│
├── dataset/
├── models/
├── notebooks/
├── src/
├── outputs/
├── requirements.txt
├── train.py
├── predict.py
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/ShashikalaBalasingThakur/AgriScan---ViT-A-Multimodal-AI-Framework-for-Edge-Computing-Pest-Detection-in-Precision-Agriculture-.git
```

### Navigate to Project Directory

```bash
cd AgriScan-Final
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

## Usage

### Train the Model

```bash
python train.py
```

### Run Prediction

```bash
python predict.py
```

## Applications

* Precision Agriculture
* Smart Farming
* Crop Health Monitoring
* Early Pest Detection
* Agricultural Decision Support Systems

## Future Enhancements

* Mobile Application Integration
* IoT Sensor Integration
* Multilingual Farmer Support
* Cloud-Based Monitoring Dashboard
* Additional Crop and Pest Coverage

## Results

The proposed framework demonstrates effective pest detection using Vision Transformer-based deep learning models and multimodal image analysis, providing a scalable solution for modern precision agriculture.

## Authors

**Shashikala B. Thakur**

Bachelor of Engineering (Computer Science)

Dayananda Sagar Academy of Technology and Management (DSATM), Bangalore

## License

This project is intended for academic and research purposes.
