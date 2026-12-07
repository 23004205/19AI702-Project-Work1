# 🌾 Smart Crop Advisory System for Small and Marginal Farmers (Kisan Sathi)
## Official Project Design, Implementation Report & Defense Guide

---

# PART 1: PROJECT OVERVIEW & EXECUTIVE ABSTRACT

### Abstract
Small and marginal farmers (holding $< 2$ hectares of land) constitute over 86% of agricultural operational holdings in developing agrarian economies. However, they face acute challenges including unpredictable climate patterns, soil nutrient imbalance, pest outbreaks, middleman market exploitation, and literacy/language barriers. 

The **Smart Crop Advisory System** (*Kisan Sathi*) is a full-stack, data-driven web application designed to bridge the digital divide for small landholders. It integrates **Machine Learning for personalized soil-to-crop recommendation**, **Computer Vision for leaf disease diagnosis**, **hyper-local weather forecasting with smart irrigation water loss (ET0) metrics**, **live APMC mandi market price tracking with MSP gap analysis**, and a **24/7 multilingual voice AI assistant** (*Kisan Bot*).

---

# PART 2: SYSTEM ARCHITECTURE & DESIGN IMPLEMENTATION

```mermaid
graph TD
    A["🌾 Farmer / User Interface (Responsive PWA / SPA)"] --> B["🌐 Flask REST API Router (app.py)"]
    
    subgraph "Backend Core & AI Engines"
        B --> C["🤖 Kisan Sathi Chatbot Engine (ai_chatbot.py)"]
        B --> D["🌾 ML Recommendation & Vision Engine (ml_engine.py)"]
        B --> E["🌦️ Open-Meteo Weather Service (weather_service.py)"]
        B --> F["📈 APMC Mandi Market Service (market_service.py)"]
    end
    
    subgraph "Persistence Layer"
        B --> G["🗄️ Database Abstraction Layer (database.py)"]
        G --> H["💾 SQLite / MySQL Engine (smart_crop.db)"]
    end

    subgraph "External Integrations & Hardware Speech"
        A --> I["🗣️ Web Speech API (STT Speech-to-Text & TTS Voice Output)"]
        A --> J["📷 Device Camera / Drag-and-Drop Image Scanner"]
    end
```

### 1. Technology Stack
* **Frontend Layer:** HTML5, Modern Vanilla CSS (Glassmorphism design system with custom CSS variables), Vanilla JavaScript (ES6+), Chart.js (for crop suitability & price trend charts), Web Speech API (`SpeechRecognition` & `speechSynthesis`).
* **Backend Layer:** Python 3.x, Flask (RESTful APIs, CORS support, Secure Session Management), Werkzeug (Password hashing with PBKDF2-SHA256).
* **Machine Learning & Vision:** Scikit-learn (Random Forest Classifier), NumPy, Pillow (PIL image pre-processing), OpenCV color space histogram feature extraction.
* **Database Layer:** SQLite3 / MySQL abstraction layer with parameterized SQL execution and automatic schema migration.
* **External APIs:** Open-Meteo / OpenWeatherMap REST API, Agmarknet Mandi Price Aggregators, OpenStreetMap Nominatim reverse geocoding.

---

# PART 3: MODULE IMPLEMENTATION DETAILS

### Module 1: ML Crop Recommendation Engine ([ml_engine.py](file:///c:/Users/admin/Downloads/Smart%20Crop%20Advisory%20System%20for%20Small%20and%20Marginal%20Farmers/ml_engine.py))
* **Inputs:** Nitrogen (N), Phosphorus (P), Potassium (K), Soil pH, Temperature (°C), Humidity (%), Rainfall (mm), Soil Type (Alluvial, Black, Red, Clay, Sandy), Season (Kharif, Rabi, Zaid), Land Area (Acres).
* **Algorithm:** **Random Forest Classifier** trained on soil-climate-crop matrix.
* **Mathematical Yield & Profit Estimation:**
  $$\text{Total Yield (Quintals)} = \text{Land Area (Acres)} \times \text{Base Yield Per Acre}$$
  $$\text{Gross Revenue (₹)} = \text{Total Yield} \times \text{Market Price Per Quintal}$$
  $$\text{Net Profit (₹)} = \text{Gross Revenue} - (\text{Land Area} \times \text{Cost Per Acre})$$

### Module 2: AI Leaf Disease Scanner ([ml_engine.py](file:///c:/Users/admin/Downloads/Smart%20Crop%20Advisory%20System%20for%20Small%20and%20Marginal%20Farmers/ml_engine.py))
* **Mechanism:** Accepts leaf photos via camera scan or drag-and-drop file upload. Pre-processes images using RGB-to-HSV color space transformations, greenness excess ratio ($G_{excess} = G - \frac{R+B}{2}$), and variance of red channel ($Var(R)$) to detect leaf spot lesions and rust pustules.
* **Output:** Disease Name, Crop Type, Confidence Rating (%), Infection Severity (Low/Moderate/High), Organic Remedy (low-cost), Chemical Dosage Per Acre, and Preventive Tips.

### Module 3: Hyper-Local Weather & Irrigation Advisor ([weather_service.py](file:///c:/Users/admin/Downloads/Smart%20Crop%20Advisory%20System%20for%20Small%20and%20Marginal%20Farmers/weather_service.py))
* **Evapotranspiration (ET0) Water Loss Model:**
  $$\text{Water Deficit (mm)} = \max(0, \text{ET0} - (\text{Rainfall} \times 0.7))$$
  $$\text{Water Requirement (Liters/Acre)} = \text{Water Deficit (mm)} \times 4047.0$$
* **Advisories:** Automated warnings for rain holds, frost alerts, and pesticide spray timing based on wind speed.

### Module 4: Live Mandi Prices & N-P-K Fertilizer Calculator ([market_service.py](file:///c:/Users/admin/Downloads/Smart%20Crop%20Advisory%20System%20for%20Small%20and%20Marginal%20Farmers/market_service.py), [app.py](file:///c:/Users/admin/Downloads/Smart%20Crop%20Advisory%20System%20for%20Small%20and%20Marginal%20Farmers/app.py))
* Tracks Min, Max, Modal Mandi prices, MSP comparisons, and price trend directions (Bullish/Bearish).
* N-P-K Calculator converts crop acreage into exact commercial fertilizer bags:
  $$\text{Urea Bags (45kg)} = \lceil \frac{\text{Urea Dosage (kg)}}{45} \rceil, \quad \text{DAP Bags (50kg)} = \lceil \frac{\text{DAP Dosage (kg)}}{50} \rceil$$

### Module 5: Multilingual Kisan Bot & Voice Assistant ([ai_chatbot.py](file:///c:/Users/admin/Downloads/Smart%20Crop%20Advisory%20System%20for%20Small%20and%20Marginal%20Farmers/ai_chatbot.py), [i18n.js](file:///c:/Users/admin/Downloads/Smart%20Crop%20Advisory%20System%20for%20Small%20and%20Marginal%20Farmers/static/js/i18n.js))
* Native translation support for **Telugu (తెలుగు)**, **Tamil (தமிழ்)**, **Hindi (हिंदी)**, **Kannada (ಕನ್ನಡ)**, and **English**.
* Integrated Text-to-Speech (TTS) for illiterate/semi-literate farmers.

---

# PART 4: HOW TO ACCURATELY EXPLAIN THE PROJECT TO YOUR MENTOR / PANEL

When presenting to your mentor or external project examiner, structure your presentation into **5 key steps**:

### Step 1: State the Real-World Problem Statement (1 Minute)
> *"Good morning respected Mentor and Panel Members. Today, small and marginal farmers make up over 86% of India's agricultural workforce. However, they suffer losses due to 4 major problems:*
> 1. *Lack of scientific soil testing and crop choice knowledge.*
> 2. *Delayed diagnosis of plant diseases resulting in crop failure.*
> 3. *Exploitation by middlemen due to lack of real-time Mandi price visibility.*
> 4. *Language and literacy barriers when accessing digital agricultural portals.*
> *Our project, **Smart Crop Advisory System (Kisan Sathi)**, solves these problems in a single, unified AI-powered platform."*

### Step 2: Explain the Technical Architecture (1.5 Minutes)
> *"Architecturally, the project follows a clean decoupled REST pattern:*
> * **Backend:** Built with Python Flask (`app.py`), orchestrating modular services for ML prediction (`ml_engine.py`), database persistence (`database.py`), weather integration (`weather_service.py`), and market analytics (`market_service.py`).*
> * **Machine Learning:** We implemented a Random Forest Classifier for soil-to-crop matching and color space histogram feature extraction for plant leaf disease recognition.*
> * **Frontend:** Single Page Application (SPA) built with modern Glassmorphic HTML5, CSS3, JavaScript, and Web Speech API for voice interactions in 5 Indian languages."*

### Step 3: Live Demonstration of Key Modules (3 Minutes)
Show the running app (`http://127.0.0.1:5000`):
1. **Crop Planning:** Enter Soil N=90, P=45, K=45, pH=6.5, Land=3.5 Acres. Click **Generate AI Crop Plan** to show suitability charts and net profit metrics.
2. **Disease Scanner:** Drag and drop a leaf image or click a sample scan like *Tomato Late Blight*. Click **Read Advisory Aloud** to showcase voice output.
3. **Weather & Irrigation:** Show the 7-day weather forecast, soil moisture index, and ET0 irrigation hold advisories.
4. **Fertilizer Calculator:** Select **Cotton**, enter **8 Acres**, click **Calculate Fertilizer Bags** to display exact bags of Urea (22 Bags), DAP (8 Bags), MOP (6 Bags), and Zinc.
5. **Google Sign-In:** Click **Continue with Google** to show device account detection.

### Step 4: Highlight Social Impact for Small Farmers (1 Minute)
> *"Unlike commercial farming apps, our system specifically targets resource-constrained marginal farmers by:*
> * *Providing low-cost organic remedies alongside chemical dosages.*
> * *Calculating exact fertilizer bag purchases to prevent overspending.*
> * *Providing zero-touch voice assistance for illiterate farmers.*
> * *Offering offline local caching for weak rural networks."*

---

# PART 5: MENTOR & VIVA QUESTIONS & WINNING ANSWERS

### Q1: Why did you select Random Forest over Logistic Regression or Deep Neural Networks?
> **Answer:** *"Random Forest is an ensemble technique that handles multi-class tabular agronomic data exceptionally well without overfitting. Logistic Regression assumes linear decision boundaries, whereas soil-climate interactions are non-linear. Deep Neural Networks require massive compute resources, making Random Forest lightweight, fast, and highly accurate for tabular soil parameters."*

### Q2: How does the system work if internet connectivity drops in rural fields?
> **Answer:** *"We implemented a PWA client-side caching strategy using `localStorage` and `IndexedDB` sync in `main.js`. Previously generated crop advisories, soil calculations, and weather guidelines remain accessible offline."*

### Q3: How is user data protected against security vulnerabilities?
> **Answer:** *"Passwords are hashed using PBKDF2-SHA256 via Werkzeug security. Database queries use parameterized SQL execution in `database.py` to prevent SQL Injection attacks. Session IDs are signed with cryptographic secret keys."*

### Q4: How is Evapotranspiration (ET0) calculated in the Weather Module?
> **Answer:** *"We utilize the FAO-56 Penman-Monteith equation provided by Open-Meteo, which computes daily water loss based on solar radiation, air temperature, relative humidity, and wind speed at 2m height."*

---

## 📄 Exporting this Document to PDF
To generate an official PDF file for your project submission:
1. Open this application in your browser (`http://127.0.0.1:5000`).
2. Click the **Export PDF / Print Advisory** button in the dashboard, or press `Ctrl + P` in your browser.
3. Select **"Save as PDF"** as the destination.
