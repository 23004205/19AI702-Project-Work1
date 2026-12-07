/**
 * 🌐 i18n Internationalization Dictionary
 * Complete localization support for English, Telugu (తెలుగు), Tamil (தமிழ்), Hindi (हिंदी), and Kannada (ಕನ್ನಡ).
 */

const translations = {
    en: {
        app_title: "Smart Crop Advisory & Kisan Sathi AI System",
        subtitle: "Farming Voice AI Assistant in Telugu, Tamil, Hindi & English. Real-time crop advice, leaf disease scanner, mandi market prices & soil planning.",
        nav_crop_plan: "🌾 Crop Planning",
        nav_disease: "🔍 Disease Scanner",
        nav_market: "📈 Market Trends",
        nav_weather: "🌤️ Weather & Irrigation",
        nav_ai_chat: "🤖 Kisan Sathi AI Chat",
        nav_schemes: "🏛️ Govt Schemes & Calculator",

        // Hero
        soil_status: "Soil Health Index",
        active_weather: "Weather Status",
        mandi_sentiment: "Mandi Trend",
        soil_good: "Optimal N-P-K Balance",
        weather_rain: "Rain expected tomorrow (80%)",
        mandi_bullish: "Wheat & Rice Bullish (+2.4%)",

        // Crop Planner
        crop_plan_title: "Data-Driven Crop Planning & Soil Advisor",
        crop_plan_desc: "Enter your soil test values and land area to get AI-ranked crop recommendations, projected yield, and expected net profit.",
        nitrogen_label: "Nitrogen (N) kg/ha",
        phosphorus_label: "Phosphorus (P) kg/ha",
        potassium_label: "Potassium (K) kg/ha",
        ph_label: "Soil pH Level",
        soil_type_label: "Soil Type",
        season_label: "Sowing Season",
        land_area_label: "Land Area (Acres)",
        temp_label: "Avg Temperature (°C)",
        rainfall_label: "Annual Rainfall (mm)",
        btn_recommend: "⚡ Generate AI Crop Plan",

        // Disease Scanner
        disease_title: "Instant AI Crop Disease Diagnosis",
        disease_desc: "Upload a photo or capture a leaf with your camera to detect plant diseases, organic remedies, and precise chemical dosage.",
        dropzone_text: "Drag & Drop leaf photo here or click to browse",
        btn_camera: "📷 Open Camera Scan",
        btn_analyze: "🔍 Analyze Leaf Health",
        treatment_heading: "Recommended Treatment Plan",
        organic_tab: "🌿 Organic Remedy",
        chemical_tab: "🧪 Chemical Spray & Dosage",
        dosage_calc_title: "Acres Pesticide Dosage Calculator",
        btn_read_aloud: "🔊 Read Advisory Aloud",

        // Market Trends
        market_title: "Live APMC Mandi Market Trends & Prices",
        market_desc: "Track real-time commodity prices across Indian mandis and get AI 'Sell vs Hold' advisories.",
        search_crop: "Search Crop / Commodity...",
        filter_state: "All States",
        trend_chart_heading: "7-Day Price Trend (₹ / Quintal)",
        set_alert_title: "🔔 Set Price Target Alert",
        target_price_label: "Target Price (₹/Qtl)",
        btn_set_alert: "Save Price Alert",

        // Weather & Irrigation
        weather_title: "Real-Time Weather & Smart Irrigation Advisor",
        weather_desc: "Localized weather forecast, soil moisture status, and Evapotranspiration (ET0) smart watering advice.",
        humidity: "Humidity",
        wind: "Wind Speed",
        rain_prob: "Rain Chance",
        uv: "UV Index",
        soil_moisture: "Soil Moisture",
        et0: "Water Loss (ET0)",
        irrigation_advice_heading: "Smart Irrigation Guidance",

        // Kisan Sathi Chat
        chat_title: "Kisan Sathi Voice AI Assistant",
        chat_desc: "Ask any farming question in Telugu, Tamil, Hindi or English via voice or text. Get instant agronomic guidance 24/7.",
        chat_placeholder: "Ask your farming question in Telugu, Tamil, Hindi or English...",
        mic_listening: "Listening... speak now!",

        // Govt Schemes
        schemes_title: "Government Schemes & Subsidy Explorer",
        calc_title: "Fertilizer Dosage Calculator",
        btn_calculate: "Compute Fertilizer Bags",

        // Footer
        footer_text: "Empowering small & marginal farmers with MySQL, Flask & Multilingual Kisan Sathi AI."
    },
    te: {
        app_title: "స్మార్ట్ పంట సలహా & కిసాన్ సాథీ AI వ్యవస్థ",
        subtitle: "తెలుగు, తమిళం, హిందీ మరియు ఇంగ్లీషులో AI వ్యవసాయ సహాయకుడు. పంట సలహాలు, తెగుళ్ల గుర్తింపు, మార్కెట్ ధరలు & నేల సారం.",
        nav_crop_plan: "🌾 పంట ప్రణాళిక",
        nav_disease: "🔍 వ్యాధి గుర్తింపు",
        nav_market: "📈 మార్కెట్ ధరలు",
        nav_weather: "🌤️ వాతావరణం & నీటిపారుదల",
        nav_ai_chat: "🤖 కిసాన్ సాథీ AI చాట్",
        nav_schemes: "🏛️ ప్రభుత్వ పథకాలు & క్యాలిక్యులేటర్",

        soil_status: "నేల ఆరోగ్య సూచిక",
        active_weather: "వాతావరణ సమాచారం",
        mandi_sentiment: "మార్కెట్ ట్రెండ్",
        soil_good: "ఉత్తమ N-P-K సమతుల్యత",
        weather_rain: "రేపు వర్ష సూచన (80%)",
        mandi_bullish: "గోధుమ & వరి ధరలు పెరుగుదల (+2.4%)",

        crop_plan_title: "నేల ఆధారిత పంట ప్రణాళిక సలహాదారు",
        crop_plan_desc: "అధిక దిగుబడి మరియు నికర లాభం పొందడానికి మీ నేల పరీక్ష విలువలను నమోదు చేయండి.",
        nitrogen_label: "నైట్రోజన్ (N) కేజీ/హెక్టార్",
        phosphorus_label: "భాస్వరం (P) కేజీ/హెక్టార్",
        potassium_label: "పొటాషియం (K) కేజీ/హెక్టార్",
        ph_label: "నేల pH స్థాయి",
        soil_type_label: "నేల రకం",
        season_label: "విత్తే కాలం",
        land_area_label: "పొలం విస్తీర్ణం (ఎకరాలు)",
        temp_label: "సగటు ఉష్ణోగ్రత (°C)",
        rainfall_label: "వార్షిక వర్షపాతం (మిమీ)",
        btn_recommend: "⚡ AI పంట ప్రణాళిక సృష్టించు",

        disease_title: "క్షణాల్లో AI పంట వ్యాధి నిర్ధారణ",
        disease_desc: "ఆకు ఫోటోను అప్‌లోడ్ చేయండి లేదా కెమెరాతో స్కాన్ చేసి వ్యాధి నివారణ చర్యలు పొందండి.",
        dropzone_text: "ఆకు ఫోటోను ఇక్కడ అప్‌లోడ్ చేయండి లేదా ఎంచుకోండి",
        btn_camera: "📷 కెమెరా స్కాన్ తెరవండి",
        btn_analyze: "🔍 ఆకు ఆరోగ్యాన్ని పరీక్షించండి",
        treatment_heading: "సిఫార్సు చేసిన చికిత్స ప్రణాళిక",
        organic_tab: "🌿 సేంద్రీయ నివారణ",
        chemical_tab: "🧪 రసాయన మందులు & మోతాదు",
        dosage_calc_title: "ఎకరాల వారీ పురుగుమందుల క్యాలిక్యులేటర్",
        btn_read_aloud: "🔊 సలహా వినండి (వాయిస్)",

        market_title: "ప్రత్యక్ష APMC మార్కెట్ ధరలు & ట్రెండ్స్",
        market_desc: "వివిధ మార్కెట్లలో ప్రత్యక్ష ధరలను సరిచూసుకోండి మరియు AI సలహాలు పొందండి.",
        search_crop: "పంట / సరుకు శోధించండి...",
        filter_state: "అన్ని రాష్ట్రాలు",
        trend_chart_heading: "7 రోజుల ధరల ట్రెండ్ (₹ / క్వింటాల్)",
        set_alert_title: "🔔 టార్గెట్ ధర అలర్ట్ సెట్ చేయండి",
        target_price_label: "లక్ష్య ధర (₹/క్వింటాల్)",
        btn_set_alert: "ధర అలర్ట్ సేవ్ చేయి",

        weather_title: "వాతావరణం & స్మార్ట్ నీటిపారుదల సలహాదారు",
        weather_desc: "ఖచ్చితమైన వాతావరణ ముందస్తు సమాచారం మరియు నేల తేమ నమోదు.",
        humidity: "గాలిలో తేమ",
        wind: "గాలి వేగం",
        rain_prob: "వర్షపాతం సంభావ్యత",
        uv: "UV ఇండెక్స్",
        soil_moisture: "నేల తేమ",
        et0: "నీటి భాష్పీభవనం (ET0)",
        irrigation_advice_heading: "స్మార్ట్ నీటిపారుదల సలహా",

        chat_title: "కిసాన్ సాథీ (Kisan Sathi) వాయిస్ AI సహాయకుడు",
        chat_desc: "తెలుగులో మాట్లాడి లేదా టైప్ చేసి మీ వ్యవసాయ సందేహాలు అడగండి. 24/7 సమాధానాలు పొందండి.",
        chat_placeholder: "తెలుగులో మీ వ్యవసాయ సందేహాన్ని ఇక్కడ టైప్ చేయండి లేదా మాట్లాడండి...",
        mic_listening: "వింటున్నాము... ఇప్పుడు మాట్లాడండి!",

        schemes_title: "ప్రభుత్వ పథకాలు & సబ్సిడీ గైడ్",
        calc_title: "ఎరువుల మోతాదు క్యాలిక్యులేటర్",
        btn_calculate: "ఎరువుల బస్తాల లెక్కింపు",
        footer_text: "AI సాంకేతికతతో సన్నకారు మరియు చిన్నకారు రైతులకు సాధికారత."
    },
    ta: {
        app_title: "ஸ்மார்ட் பயிர் ஆலோசனை & கிசான் சாதி AI",
        subtitle: "தமிழ், தெலுங்கு, இந்தி மற்றும் ஆங்கிலத்தில் AI வேளாண் வழிகாட்டி. பயிர் ஆலோசனை, நோய் கண்டறிதல் & சந்தை விலை.",
        nav_crop_plan: "🌾 பயிர் திட்டம்",
        nav_disease: "🔍 நோய் கண்டறிதல்",
        nav_market: "📈 சந்தை விலை",
        nav_weather: "🌤️ வானிலை & பாசனம்",
        nav_ai_chat: "🤖 கிசான் சாதி AI அரட்டை",
        nav_schemes: "🏛️ அரசு திட்டங்கள் & கால்குலேட்டர்",

        soil_status: "மண் சுகாதார குறியீடு",
        active_weather: "வானிலை விவரம்",
        mandi_sentiment: "சந்தை போக்கு",
        soil_good: "சிறந்த N-P-K சமநிலை",
        weather_rain: "நாளை மழை வாய்ப்பு (80%)",
        mandi_bullish: "கோதுமை மற்றும் நெல் விலை உயர்வு (+2.4%)",

        crop_plan_title: "மண் பரிசோதனை அடிப்படையிலான பயிர் திட்டம்",
        crop_plan_desc: "அதிக மகசூல் பெற உங்கள் மண் பரிசோதனை தகவல்களை உள்ளிடவும்.",
        nitrogen_label: "நைட்ரஜன் (N) கிலோ/ஹெக்டேர்",
        phosphorus_label: "பாஸ்பரஸ் (P) கிலோ/ஹெக்டேர்",
        potassium_label: "பொட்டாசியம் (K) கிலோ/ஹெக்டேர்",
        ph_label: "மண் pH அளவு",
        soil_type_label: "மண் வகை",
        season_label: "விதைப்பு பருவம்",
        land_area_label: "நில பரப்பளவு (ஏக்கர்)",
        temp_label: "சராசரி வெப்பநிலை (°C)",
        rainfall_label: "ஆண்டு மழைப்பொழிவு (மிமீ)",
        btn_recommend: "⚡ AI பயிர் திட்டம் பெறுக",

        disease_title: "உடனடி AI பயிர் நோய் கண்டறிதல்",
        disease_desc: "இலை புகைப்படத்தைப் பதிவேற்றி நோய் மற்றும் மருந்து விவரங்களை அறியவும்.",
        dropzone_text: "இலை புகைப்படத்தைப் பதிவேற்றவும்",
        btn_camera: "📷 கேமரா ஸ்கேன் திறக்கவும்",
        btn_analyze: "🔍 இலையை ஆராய்க",
        treatment_heading: "பரிந்துரைக்கப்பட்ட சிகிச்சை திட்டம்",
        organic_tab: "🌿 இயற்கை சிகிச்சை",
        chemical_tab: "🧪 இரசாயன தெளிப்பு & அளவு",
        dosage_calc_title: "ஏக்கர் பூச்சிக்கொல்லி கால்குலேட்டர்",
        btn_read_aloud: "🔊 ஆலோசனையைக் கேட்க (Voice)",

        market_title: "நேரலை APMC சந்தை விலைகள்",
        market_desc: "சந்தை விலைகளைக் கண்காணித்து AI ஆலோசனைகளைப் பெறவும்.",
        search_crop: "பயிரைத் தேடுக...",
        filter_state: "அனைத்து மாநிலங்கள்",
        trend_chart_heading: "7 நாள் விலை போக்கு (₹ / குவிண்டால்)",
        set_alert_title: "🔔 இலக்கு விலை எச்சரிக்கை அமை",
        target_price_label: "இலக்கு விலை (₹/குவிண்டால்)",
        btn_set_alert: "விலை எச்சரிக்கை சேமி",

        weather_title: "வானிலை & ஸ்மார்ட் பாசன ஆலோசகர்",
        weather_desc: "துல்லியமான வானிலை அறிவிப்பு மற்றும் பாசன வழிகாட்டுதல்.",
        humidity: "காற்றின் ஈரப்பதம்",
        wind: "காற்றின் வேகம்",
        rain_prob: "மழை வாய்ப்பு",
        uv: "UV குறியீடு",
        soil_moisture: "மண் ஈரப்பதம்",
        et0: "நீர் ஆவியாதல் (ET0)",
        irrigation_advice_heading: "ஸ்மார்ட் பாசன ஆலோசனை",

        chat_title: "கிசான் சாதி குரல் AI உதவியாளர்",
        chat_desc: "தமிழில் பேசி அல்லது டைப் செய்து உங்கள் கேள்விகளுக்கு பதில் பெறவும். 24/7 சேவை.",
        chat_placeholder: "தமிழில் உங்கள் கேள்வியை டைப் செய்யவும் அல்லது பேசவும்...",
        mic_listening: "கேட்கிறது... இப்போது பேசுங்கள்!",

        schemes_title: "அரசு திட்டங்கள் & மானிய வழிகாட்டி",
        calc_title: "உர அளவு கால்குலேட்டர்",
        btn_calculate: "உர மூடைகளைக் கணக்கிடு",
        footer_text: "AI தொழில்நுட்பத்தின் மூலம் விவசாயிகளை வலுப்படுத்துதல்."
    },
    hi: {
        app_title: "स्मार्ट फसल परामर्श और कृषि साथी एआई",
        subtitle: "हिंदी, तेलुगु, तमिल और अंग्रेजी में एआई कृषि सहायक। फसल सलाह, रोग पहचान और मंडी भाव।",
        nav_crop_plan: "🌾 फसल योजना",
        nav_disease: "🔍 रोग पहचान",
        nav_market: "📈 मंडी भाव",
        nav_weather: "🌤️ मौसम एवं सिंचाई",
        nav_ai_chat: "🤖 कृषि साथी एआई",
        nav_schemes: "🏛️ सरकारी योजनाएं एवं कैलकुलेटर",

        soil_status: "मृदा स्वास्थ्य सूचकांक",
        active_weather: "मौसम की स्थिति",
        mandi_sentiment: "मंडी रुझान",
        soil_good: "उत्कृष्ट एन-पी-के संतुलन",
        weather_rain: "कल बारिश की संभावना (80%)",
        mandi_bullish: "गेहूं व धान में तेजी (+2.4%)",

        crop_plan_title: "डेटा-आधारित फसल योजना और मृदा सलाहकार",
        crop_plan_desc: "अपनी मिट्टी के परीक्षण मान दर्ज करें और सर्वोत्तम फसल सिफारिशें तथा अपेक्षित आय प्राप्त करें।",
        nitrogen_label: "नाइट्रोजन (N) किग्रा/हेक्टेयर",
        phosphorus_label: "फास्फोरस (P) किग्रा/हेक्टेयर",
        potassium_label: "पोटाश (K) किग्रा/हेक्टेयर",
        ph_label: "मिट्टी का पीएच (pH) स्तर",
        soil_type_label: "मिट्टी का प्रकार",
        season_label: "बुआई का मौसम",
        land_area_label: "भूमि क्षेत्रफल (एकड़)",
        temp_label: "औसत तापमान (°C)",
        rainfall_label: "वार्षिक वर्षा (मिमी)",
        btn_recommend: "⚡ एआई फसल योजना बनाएं",

        disease_title: "त्वरित एआई फसल रोग निदान",
        disease_desc: "पत्ती की फोटो अपलोड करें या कैमरे से स्कैन करके रोग पहचान, जैविक उपचार एवं कीटनाशक खुराक प्राप्त करें।",
        dropzone_text: "पत्ती की फोटो यहां खींचकर लाएं या ब्राउज़ करें",
        btn_camera: "📷 कैमरा स्कैन खोलें",
        btn_analyze: "🔍 पत्ती के स्वास्थ्य का विश्लेषण करें",
        treatment_heading: "अनुशंसित उपचार योजना",
        organic_tab: "🌿 जैविक उपचार",
        chemical_tab: "🧪 रासायनिक स्प्रे एवं खुराक",
        dosage_calc_title: "एकड़ अनुसार कीटनाशक खुराक कैलकुलेटर",
        btn_read_aloud: "🔊 सलाह सुनें (बोलकर बताएं)",

        market_title: "लाइव एपीएमसी मंडी भाव और रुझान",
        market_desc: "विभिन्न मंडियों के ताजा दाम देखें और एआई 'बेचें या रोकें' सलाह प्राप्त करें।",
        search_crop: "फसल / जींस खोजें...",
        filter_state: "सभी राज्य",
        trend_chart_heading: "7-दिवसीय मूल्य रुझान (₹ / क्विंटल)",
        set_alert_title: "🔔 लक्ष्य मूल्य अलर्ट सेट करें",
        target_price_label: "लक्ष्य मूल्य (₹/क्विंटल)",
        btn_set_alert: "मूल्य अलर्ट सहेजें",

        weather_title: "वास्तविक समय मौसम और स्मार्ट सिंचाई सलाहकार",
        weather_desc: "सटीक मौसम पूर्वानुमान, मिट्टी की नमी सूचकांक और स्मार्ट सिंचाई मार्गदर्शन।",
        humidity: "आर्द्रता",
        wind: "हवा की गति",
        rain_prob: "बारिश की संभावना",
        uv: "यूवी इंडेक्स",
        soil_moisture: "मिट्टी की नमी",
        et0: "जल वाष्पीकरण (ET0)",
        irrigation_advice_heading: "स्मार्ट सिंचाई सलाह",

        chat_title: "कृषि साथी (Kisan Sathi) वॉयस एआई सहायक",
        chat_desc: "अपनी भाषा में बोलकर या लिखकर कृषि प्रश्न पूछें। 24 घंटे त्वरित सहायता प्राप्त करें।",
        chat_placeholder: "अपना कृषि संबंधी प्रश्न यहां लिखें...",
        mic_listening: "सुन रहे हैं... कृपया बोलें!",

        schemes_title: "सरकारी योजनाएं एवं सब्सिडी खोजकर्ता",
        calc_title: "उर्वरक मात्रा कैलकुलेटर",
        btn_calculate: "उर्वरक की बोरियों की गणना करें",
        footer_text: "छोटे और सीमांत किसानों को एआई तकनीक से सशक्त बनाना।"
    },
    ka: {
        app_title: "ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಸಲಹಾ & ಕೃಷಿ ಸಾಥಿ AI",
        subtitle: "ಕನ್ನಡ, ತೆಲುಗು, ತಮಿಳು ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ AI ಕೃಷಿ ಸಹಾಯಕ.",
        nav_crop_plan: "🌾 ಬೆಳೆ ಯೋಜನೆ",
        nav_disease: "🔍 ರೋಗ ಪತ್ತೆ",
        nav_market: "📈 ಮಾರುಕಟ್ಟೆ ದರ",
        nav_weather: "🌤️ ಹವಾಮಾನ & ನೀರಾವರಿ",
        nav_ai_chat: "🤖 ಕೃಷಿ ಸಾಥಿ AI ಚಾಟ್",
        nav_schemes: "🏛️ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",

        soil_status: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಸೂಚ್ಯಂಕ",
        active_weather: "ಹವಾಮಾನ ಸ್ಥಿತಿ",
        mandi_sentiment: "ಮಾರುಕಟ್ಟೆ ಟ್ರೆಂಡ್",
        soil_good: "ಉತ್ತಮ N-P-K ಸಮತೋಲನ",
        weather_rain: "ನಾಳೆ ಮಳೆಯ ಮುನ್ಸೂಚನೆ (80%)",
        mandi_bullish: "ಗೋಧಿ & ಭತ್ತ ದರ ಏರಿಕೆ (+2.4%)",

        crop_plan_title: "ಮಣ್ಣಿನ ಆಧಾರಿತ ಬೆಳೆ ಯೋಜನೆ ಸಲಹೆಗಾರ",
        crop_plan_desc: "ಉತ್ತಮ ಇಳುವರಿ ಮತ್ತು ನಿವ್ವಳ ಲಾಭ ಪಡೆಯಲು ಮಣ್ಣಿನ ಮೌಲ್ಯಗಳನ್ನು ನಮೂದಿಸಿ.",
        nitrogen_label: "ನೈಟ್ರೋಜನ್ (N) kg/ha",
        phosphorus_label: "ರಂಜಕ (P) kg/ha",
        potassium_label: "ಪೊಟ್ಯಾಶ್ (K) kg/ha",
        ph_label: "ಮಣ್ಣಿನ pH ಮಟ್ಟ",
        soil_type_label: "ಮಣ್ಣಿನ ಪ್ರಕಾರ",
        season_label: "ಬಿತ್ತನೆ ಋತು",
        land_area_label: "ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)",
        temp_label: "ಸರಾಸರಿ ತಾಪಮಾನ (°C)",
        rainfall_label: "ವಾರ್ಷಿಕ ಮಳೆ (mm)",
        btn_recommend: "⚡ ಬೆಳೆ ಯೋಜನೆ ತಯಾರಿಸಿ",

        disease_title: "ತ್ವರಿತ AI ಸಸ್ಯ ರೋಗ ಪತ್ತೆ",
        disease_desc: "ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ರೋಗ ಪತ್ತೆ ಹಚ್ಚಿ ಮತ್ತು ಸಾವಯವ/ರಾಸಾಯನಿಕ ಪರಿಹಾರ ಪಡೆಯಿರಿ.",
        dropzone_text: "ಎಲೆಯ ಫೋಟೋವನ್ನು ಇಲ್ಲಿ ಹಾಕಿ ಅಥವಾ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
        btn_camera: "📷 ಕ್ಯಾಮೆರಾ ಸ್ಕ್ಯಾನ್ ತೆರೆಯಿರಿ",
        btn_analyze: "🔍 ಎಲೆಯ ಆರೋಗ್ಯ ಪರೀಕ್ಷಿಸಿ",
        treatment_heading: "ಶಿಫಾರಸು ಮಾಡಿದ ಚಿಕಿತ್ಸಾ ಯೋಜನೆ",
        organic_tab: "🌿 ಸಾವಯವ ಪರಿಹಾರ",
        chemical_tab: "🧪 ರಾಸಾಯನಿಕ ಸಿಂಪರಣೆ",
        dosage_calc_title: "ಎಕರೆ ಕೀಟನಾಶಕ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
        btn_read_aloud: "🔊 ಸಲಹೆ ಕೇಳಿ (Voice)",

        market_title: "ಲೈವ್ ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆ ದರಗಳು",
        market_desc: "ಮಾರುಕಟ್ಟೆ ದರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ AI ಸಲಹೆ ಪಡೆಯಿರಿ.",
        search_crop: "ಬೆಳೆ ಹುಡುಕಿ...",
        filter_state: "ಎಲ್ಲಾ ರಾಜ್ಯಗಳು",
        trend_chart_heading: "7 ದಿನಗಳ ದರ ಟ್ರೆಂಡ್ (₹ / ಕ್ವಿಂಟಾಲ್)",
        set_alert_title: "🔔 ದರ ಎಚ್ಚರಿಕೆ ಹೊಂದಿಸಿ",
        target_price_label: "ಗುರಿಯ ದರ (₹/ಕ್ವಿಂಟಾಲ್)",
        btn_set_alert: "ದರ ಎಚ್ಚರಿಕೆ ಉಳಿಸಿ",

        weather_title: "ಹವಾಮಾನ ಮತ್ತು ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ",
        weather_desc: "ನಿಖರ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ ಮತ್ತು ನೀರಾವರಿ ಸಲಹೆ.",
        humidity: "ಆರ್ದ್ರತೆ",
        wind: "ಗಾಳಿಯ ವೇಗ",
        rain_prob: "ಮಳೆಯ ಸಂಭವನೀಯತೆ",
        uv: "UV ಸೂಚ್ಯಂಕ",
        soil_moisture: "ಮಣ್ಣಿನ ತೇವಾಂಶ",
        et0: "ನೀರಿನ ಆವೀಕರಣ (ET0)",
        irrigation_advice_heading: "ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ ಸಲಹೆ",

        chat_title: "ಕೃಷಿ ಸಾಥಿ (Kisan Sathi) ಧ್ವನಿ ಸಹಾಯಕ",
        chat_desc: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ. 24/7 ಧ್ವನಿ ಸಹಾಯಕ.",
        chat_placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
        mic_listening: "ಕೇಳುತ್ತಿದ್ದೇವೆ... ಈಗ ಮಾತನಾಡಿ!",

        schemes_title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು & ಸಹಾಯಧನ",
        calc_title: "ಗೊಬ್ಬರ ಪ್ರಮಾಣ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
        btn_calculate: "ಗೊಬ್ಬರದ ಚೀಲಗಳ ಲೆಕ್ಕಾಚಾರ",
        footer_text: "ರೈತರಿಗೆ ಕೃಷಿ ತಂತ್ರಜ್ಞಾನದ ಮೂಲಕ ಸಬಲೀಕರಣ."
    }
};

let currentLang = 'en';

function setLanguage(lang) {
    if (!translations[lang]) lang = 'en';
    currentLang = lang;
    document.documentElement.lang = lang;

    const langDict = translations[lang];
    const defaultDict = translations['en'];

    document.querySelectorAll('[data-i18n]').forEach(elem => {
        const key = elem.getAttribute('data-i18n');
        if (langDict[key]) {
            elem.innerText = langDict[key];
        } else if (defaultDict[key]) {
            elem.innerText = defaultDict[key];
        }
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(elem => {
        const key = elem.getAttribute('data-i18n-ph');
        if (langDict[key]) {
            elem.placeholder = langDict[key];
        } else if (defaultDict[key]) {
            elem.placeholder = defaultDict[key];
        }
    });

    const langNames = {
        en: "🇬🇧 English",
        te: "🇮🇳 తెలుగు",
        ta: "🇮🇳 தமிழ்",
        hi: "🇮🇳 हिंदी",
        ka: "🇮🇳 ಕನ್ನಡ"
    };
    const labelElem = document.getElementById('current-lang-label');
    if (labelElem && langNames[lang]) {
        labelElem.innerText = langNames[lang];
    }

    document.querySelectorAll('.lang-opt').forEach(opt => {
        if (opt.getAttribute('data-lang') === lang) {
            opt.classList.add('active', 'bg-emerald-600', 'text-white');
        } else {
            opt.classList.remove('active', 'bg-emerald-600', 'text-white');
        }
    });

    const chatLangSelect = document.getElementById('chat-lang-select');
    if (chatLangSelect) {
        chatLangSelect.value = lang;
    }

    console.log(`Language switched to: ${lang}`);
}
