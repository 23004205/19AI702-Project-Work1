# 19AI702-Project-Work
# 🌱 Smart Crop Advisory System for Small and Marginal Farmers

## 📌 Project Overview

The **Smart Crop Advisory System for Small and Marginal Farmers** is an AI-powered agricultural support platform designed to help farmers make better farming decisions using data-driven recommendations. The system provides crop recommendations, plant disease detection, weather-based advisories, market price trends, crop rotation suggestions, and information about government agricultural schemes.

The main objective is to support small and marginal farmers by providing accessible, intelligent, and practical agricultural guidance through a user-friendly web application.

## 🎯 Objectives

- Recommend suitable crops based on soil nutrient values.
- Detect plant diseases through uploaded leaf images.
- Provide weather-based agricultural advisories.
- Display agricultural market price trends.
- Suggest suitable crop rotation practices.
- Help farmers identify relevant government schemes.
- Provide multilingual support for better accessibility.
- Offer an AI-powered chatbot for agricultural queries.

## ✨ Key Features

### 1. 🌾 AI-Based Crop Recommendation
- Uses soil nutrient information such as Nitrogen (N), Phosphorus (P), and Potassium (K).
- Analyses soil parameters to recommend suitable crops.
- Helps farmers select crops based on available soil conditions.

### 2. 🍃 Plant Disease Detection
- Allows farmers to upload plant leaf images.
- Analyses uploaded images to identify potential plant diseases.
- Provides disease-related information and recommendations.

### 3. 🌦️ Weather Advisory
- Provides weather-related agricultural guidance.
- Helps farmers make informed decisions regarding irrigation and farming activities.

### 4. 📊 Market Price Trends
- Displays agricultural market price information.
- Allows users to explore trends based on crop and state.
- Supports better selling and marketing decisions.

### 5. 🔄 Crop Rotation Planner
- Provides crop rotation suggestions based on soil nutrient values.
- Considers land area and the selected primary crop.
- Encourages sustainable soil management.

### 6. 🏛️ Government Scheme Recommendations
- Matches farmers with potentially relevant agricultural schemes.
- Considers landholding details and state information.

### 7. 🤖 AI Agricultural Chatbot
- Provides an interactive interface for agricultural queries.
- Helps farmers access agricultural guidance.

### 8. 🌐 Multilingual Support
- Supports multiple languages through an integrated language interface.
- Improves accessibility for farmers from different linguistic backgrounds.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Backend | Flask |
| Frontend | HTML, CSS, JavaScript |
| Database | As configured in the project |
| Machine Learning | Python ML libraries |
| Image Processing | Image-based disease detection |
| API Development | Flask REST APIs |
| Version Control | Git and GitHub |

## 📂 Project Structure

```text
Smart-Crop-Advisory-System/
│
├── app.py
├── database.py
├── ml_engine.py
├── market_service.py
├── scheme_service.py
├── weather_service.py
├── requirements.txt
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── main.js
│   │   ├── i18n.js
│   │   ├── chatbot.js
│   │   ├── crop_planner.js
│   │   ├── disease_scanner.js
│   │   ├── market_trends.js
│   │   ├── weather.js
│   │   └── advanced_modules.js
│   │
│   └── uploads/
│
└── README.md
```

## ⚙️ Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/KUSHALI104/19AI702-Project-Work.git
```

### Step 2: Navigate to the Project Directory

```bash
cd 19AI702-Project-Work
```

### Step 3: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 4: Activate the Virtual Environment

For Windows:

```powershell
venv\Scripts\activate
```

### Step 5: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 6: Run the Application

```bash
python app.py
```

### Step 7: Open in Browser

```text
http://127.0.0.1:5000
```

## 💻 Application Modules

The application integrates multiple agricultural support modules into a single platform:

- Crop Recommendation
- Disease Detection
- Weather Advisory
- Market Trends
- Crop Rotation
- Government Scheme Matching
- AI Chatbot
- Farmer Profile Management

## 🌍 Expected Impact

- Supports informed agricultural decision-making.
- Reduces uncertainty in crop selection.
- Helps farmers identify potential plant diseases.
- Encourages efficient soil and crop management.
- Improves access to agricultural information.
- Supports small and marginal farmers through technology.

## 🔮 Future Enhancements

- Integration with real-time agricultural data sources.
- Improved machine learning models for crop and disease prediction.
- Voice-based agricultural assistance.
- Expanded regional language support.
- Mobile application development.
- Integration with additional government agricultural services.

## 👩‍💻 Project Information

**Project Title:** Smart Crop Advisory System for Small and Marginal Farmers

**Domain:** Artificial Intelligence and Data Science

**Application Type:** AI-Based Web Application

**Developers:** Kushali P G, Singamala Venkata Sai Kumar Reddy, Timmapuram Yogeeswar

**Institution:** Saveetha Engineering College

## 📜 License

This project is developed for academic and educational purposes.
