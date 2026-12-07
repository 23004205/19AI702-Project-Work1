import os
import requests
import random

# ==========================================
# 🌿 HIGH-FLUENCY MULTILINGUAL KNOWLEDGE ENGINE
# ==========================================

GREETINGS_ANSWERS = {
    "te": (
        "నమస్కారం! 🙏 నేను మీ **కిసాన్ సాథీ (Kisan Sathi) AI వ్యవసాయ సలహాదారుని**.\n\n"
        "మీ పంటల సంరక్షణ, ఎరువుల సమతుల్యత, తెగుళ్ల నివారణ మందులు, వాతావరణ నీటిపారుదల మరియు APMC మండి ధరల సమాచారం కొరకు నేను 24/7 అందుబాటులో ఉంటాను.\n\n"
        "📌 **మీరు నన్ను ఇలా అడగవచ్చు:**\n"
        "• *వరిలో అగ్గి తెగులు నివారణ మందులు ఏమిటి?*\n"
        "• *మిరప పంటలో తామర పురుగు నివారణ ఎలా?*\n"
        "• *ఎకరాకు ఎంత యూర్యా మరియు DAP వాడాలి?*\n"
        "• *ఈరోజు ఏపీఎమ్‌సి మండి మార్కెట్ ధరలు ఎలా ఉన్నాయి?*"
    ),
    "ta": (
        "வணக்கம்! 🙏 நான் உங்கள் **கிசான் சாதி (Kisan Sathi) AI விவசாய ஆலோசகர்**.\n\n"
        "உங்கள் பயிர் பாதுகாப்பு, உர அளவு, பூச்சி கட்டுப்பாடு, வானிலை பாசனம் மற்றும் APMC சந்தை விலைகளுக்கு நான் 24/7 உதவி செய்ய தயார்.\n\n"
        "📌 **நீங்கள் என்னிடம் கேட்கலாம்:**\n"
        "• *நெல் பயிர் குலை நோய் தடுப்பு முறைகள் என்ன?*\n"
        "• *மிளகாய் பயிரில் இலை பேன் பூச்சி கட்டுப்பாடு எப்படி?*\n"
        "• *ஒரு ஏக்கருக்கு எவ்வளவு உரம் இட வேண்டும்?*\n"
        "• *இன்றைய மண்டி சந்தை விலை நிலவரம் என்ன?*"
    ),
    "hi": (
        "नमस्ते! 🙏 मैं आपका **किसान साथी (Kisan Sathi) AI कृषि सलाहकार** हूँ।\n\n"
        "आपकी फसलों की सुरक्षा, उर्वरक की मात्रा, कीट व रोग नियंत्रण, सिंचाई और APMC मंडी भाव की सटीक जानकारी के लिए मैं 24/7 उपलब्ध हूँ।\n\n"
        "📌 **आप मुझसे पूछ सकते हैं:**\n"
        "• *धान में ब्लास्ट रोग का नियंत्रण कैसे करें?*\n"
        "• *मिर्च में थ्रिप्स कीट की रोकथाम के उपाय?*\n"
        "• *एक एकड़ में कितना यूरिया और DAP डालें?*\n"
        "• *आज मंडी में गेहूं और धान का भाव क्या है?*"
    ),
    "ka": (
        "ನಮಸ್ಕಾರ! 🙏 ನಾನು ನಿಮ್ಮ **ಕೃಷಿ ಸಾಥಿ (Kisan Sathi) AI ಕೃಷಿ ಸಲಹೆಗಾರ**.\n\n"
        "ನಿಮ್ಮ ಬೆಳೆಗಳ ರಕ್ಷಣೆ, ಗೊಬ್ಬರದ ಪ್ರಮಾಣ, ಕೀಟ ನಿಯಂತ್ರಣ, ಹವಾಮಾನ ನೀರಾವರಿ ಮತ್ತು ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆ ದರಗಳ ಮಾಹಿತಿಗಾಗಿ ನಾನು 24/7 ಲಭ್ಯವಿದ್ದೇನೆ.\n\n"
        "📌 **ನೀವು ನನ್ನನ್ನು ಹೀಗೆ ಕೇಳಬಹುದು:**\n"
        "• *ಭತ್ತದ ಬೆಂಕಿ ರೋಗ ನಿಯಂತ್ರಣ ಹೇಗೆ?*\n"
        "• *ಮೆಣಸಿನಕಾಯಿ ನುಸಿ ಹುಳು ತಡೆಯುವುದು ಹೇಗೆ?*\n"
        "• *ಒಂದು ಎಕರೆಗೆ ಎಷ್ಟು ಯೂರಿಯಾ ನೀಡಬೇಕು?*\n"
        "• *ಇಂದಿನ ಮಾರುಕಟ್ಟೆ ದರಗಳು ಹೇಗಿವೆ?*"
    ),
    "en": (
        "Namaste! 🙏 I am your **Kisan Sathi AI Agronomist & Farming Assistant**.\n\n"
        "I am here 24/7 to assist you with crop health, fertilizer scheduling, disease treatment, smart irrigation, and APMC mandi market prices.\n\n"
        "📌 **You can ask me questions like:**\n"
        "• *How to control Rice Blast in paddy fields?*\n"
        "• *Best pesticide dosage for Thrips in chili crops?*\n"
        "• *How much Urea & DAP to apply per acre?*\n"
        "• *Today's market prices for Wheat and Paddy?*"
    )
}

CROP_DATA_KNOWLEDGE = {
    "tomato": {
        "en": "🍅 **Tomato Advisory & Care Plan:**\n• **Ideal Soil & Climate:** Well-drained loamy soil (pH 6.0-7.0) with drip irrigation.\n• **Major Pest/Disease Risks:** Late Blight & Leaf Curl Virus.\n• **Recommended Treatment:** Spray Mancozeb 75% WP @ 2.5g/L or Neem Oil (5ml/L) for prophylactic protection. Apply Calcium Nitrate (5g/L) to prevent Blossom End Rot.",
        "hi": "🍅 **टमाटर फसल सुरक्षा सलाह:**\n• **उपयुक्त मिट्टी व जल:** बलुई दोमट मिट्टी (pH 6.0-7.0) और ड्रिप सिंचाई सर्वोत्तम है।\n• **मुख्य रोग व कीट:** पछेती झुलसा (Late Blight) और लीफ कर्ल वायरस।\n• **उपचार उपाय:** मैनकोज़ेब 75% WP (2.5 ग्राम/लीटर) या नीम तेल (5 मिली/लीटर) छिड़कें। फल सड़न रोकने हेतु कैल्शियम नाइट्रेट दें।",
        "te": "🍅 **టమాటా పంట యాజమాన్య సలహా:**\n• **నేల మరియు నీటిపారుదల:** తేలికపాటి లోమ్ నేలలు (pH 6.0-7.0) మరియు బిందు సేద్యం (Drip Irrigation) చాలా అనుకూలం.\n• **ప్రధాన తెగుళ్లు:** ఆలస్యపు తెగులు (Late Blight) మరియు ఆకు ముడుత వైరస్.\n• **నివారణ చర్యలు:** మాంకోజెబ్ 75% WP (2.5 గ్రా/లీటర్ నీటికి) లేదా వేప నూనె 5ml/L పిచికారీ చేయండి. కాయ కుళ్లు నివారణకు కాల్సియం నైట్రేట్ వాడండి.",
        "ta": "🍅 **தக்காளி பயிர் பாதுகாப்பு ஆலோசனை:**\n• **மண் மற்றும் பாசனம்:** வண்டல் மண் (pH 6.0-7.0) மற்றும் சொட்டு நீர் பாசனம் சிறந்தது.\n• **முக்கிய நோய்கள்:** இலை சுருள் நோய் மற்றும் பிளைட் நோய்.\n• **சிகிச்சை முறை:** மேங்கோசெப் (2.5கி/லி) அல்லது வேப்ப எண்ணெய் தெளிக்கவும். பழ அழுகலைத் தடுக்க கால்சியம் நைட்ரேட் இடவும்.",
        "ka": "🍅 **ಟೊಮೆಟೊ ಬೆಳೆ ರಕ್ಷಣೆ ಸಲಹೆ:**\n• **ಮಣ್ಣು ಮತ್ತು ನೀರಾವರಿ:** ಲೋಮಿ ಮಣ್ಣು (pH 6.0-7.0) ಮತ್ತು ಹನಿ ನೀರಾವರಿ ಸೂಕ್ತ.\n• **ಪ್ರಮುಖ ರೋಗಗಳು:** ಕೊಳೆ ರೋಗ ಮತ್ತು ಎಲೆ ಸುರುಳಿ ರೋಗ.\n• **ಚಿಕಿತ್ಸೆ:** ಮ್ಯಾಂಕೋಜೆಬ್ (2.5g/L) ಅಥವಾ ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ."
    },
    "rice": {
        "en": "🌾 **Paddy / Rice Advisory & Fertilizer Schedule:**\n• **Soil Requirement:** Clay loam / alluvial soil with standing puddle water.\n• **Fertilizer Split:** Split Nitrogen (Urea) into 3 doses: Basal sowing, Tillering (21 days), and Panicle initiation (45 days).\n• **Disease Control:** Spray Tricyclazole 75% WP @ 0.6g/L for Rice Blast (అగ్గి తెగులు / குலை நோய்). Use Pseudomonas fluorescens (10g/L) for organic biocontrol.",
        "hi": "🌾 **धान / चावल फसल उन्नत सलाह:**\n• **मिट्टी व खेत की तैयारी:** चिकनी दोमट मिट्टी। खेत में लेव लगाकर जल संचयन करें।\n• **उर्वरक प्रबंधन:** यूरिया को 3 भागों में डालें (बुआई, कल्ले निकलने पर 21 दिन, और बालियां बनते समय)।\n• **रोग रोकथाम:** अग्नि/ब्लास्ट रोग के लिए ट्राइसाइक्लाज़ोल 75% WP (0.6 ग्राम/लीटर) या सूडोमोनास जैव-फफूंदनाशी छिड़कें।",
        "te": "🌾 **వరి పంట సమగ్ర సలహా & ఎరువుల యాజమాన్యం:**\n• **నేల సమాయత్తం:** నల్లరేగడి లేదా జిగురు నేలలు అనుకూలం. పొలంలో నీరు నిల్వ ఉండేలా దమ్ము చేయండి.\n• **ఎరువుల మోతాదు:** యూర్యాను 3 దఫాలుగా వేయండి (దుక్కిలో, పిలకల దశ 21 రోజులకు, మరియు చిరుపొట్ట దశ 45 రోజులకు).\n• **తెగుళ్ల నివారణ:** అగ్గి తెగులు (Rice Blast) నివారణకు ట్రైసైక్లజోల్ 75% WP (0.6 గ్రా/లీటర్) లేదా సూడోమోనాస్ (10g/L) పిచికారీ చేయండి.",
        "ta": "🌾 **நெல் பயிர் மேலாண்மை ஆலோசனை:**\n• **மண் மற்றும் பாசனம்:** களிமண் சிறந்தது. வயலில் நீர் தேக்கி உழவு செய்யவும்.\n• **உர மேலாண்மை:** யூரியாவை 3 தவணைகளாக இடவும் (அடி உரம், தூம்பு பிடிக்கும் கட்டம், பூக்கும் கட்டம்).\n• **நோய் கட்டுப்பாடு:** குலை நோயைக் (Blast) கட்டுப்படுத்த ட்ரைசைக்ளசோல் (0.6கி/லி) அல்லது சூடோமோனாஸ் தெளிக்கவும்.",
        "ka": "🌾 **ಭತ್ತದ ಬೆಳೆ ನಿರ್ವಹಣೆ ಸಲಹೆ:**\n• **ಮಣ್ಣಿನ ಅಗತ್ಯ:** ಜೇಡಿಮಣ್ಣು ಸೂಕ್ತ. ಗದ್ದೆಯಲ್ಲಿ ನೀರು ನಿಲ್ಲಿಸಿ ಉಳುಮೆ ಮಾಡಿ.\n• **ಗೊಬ್ಬರ ಪ್ರಮಾಣ:** ಯೂರಿಯಾವನ್ನು 3 ಹಂತಗಳಲ್ಲಿ ನೀಡಿ (ಬಿತ್ತನೆ, 21 ದಿನಗಳು, ಹೂ ಬಿಡುವಾಗ).\n• **ರೋಗ ನಿಯಂತ್ರಣ:** ಬೆಂಕಿ ರೋಗಕ್ಕೆ ಟ್ರೈಸೈಕ್ಲಾಜಾಲ್ (0.6g/L) ಸಿಂಪಡಿಸಿ."
    },
    "cotton": {
        "en": "☁️ **Cotton Advisory & Pest Management:**\n• **Soil Type:** Deep black cotton soils (pH 6.5-8.5).\n• **Major Threat:** Pink Bollworm & Whitefly.\n• **Control Measures:** Install 4-5 Pheromone Traps per acre. Spray Profenofos 50% EC @ 2ml/L or alternate with Neem Seed Kernel Extract (NSKE 5%).",
        "hi": "☁️ **कपास फसल सुरक्षा सलाह:**\n• **मिट्टी:** गहरी काली मिट्टी उपयुक्त।\n• **मुख्य कीट:** गुलाबी सुंडी (Pink Bollworm) व सफेद मक्खी।\n• **नियंत्रण:** प्रति एकड़ 4-5 फेरोमोन ट्रैप लगाएं। प्रोफेनोफॉस (2 मिली/लीटर) या 5% नीम तेल का छिड़काव करें।",
        "te": "☁️ **పత్తి పంట రక్షణ సలహా:**\n• **నేలలు:** లోతైన నల్లరేగడి నేలలు అనుకూలం.\n• **ప్రధాన పురుగులు:** గులాబీ రంగు పురుగు (Pink Bollworm) మరియు తెల్లదోమ.\n• **నివారణ:** ఎకరాకు 4-5 ఫెరమోన్ బుట్టలు (Pheromone Traps) అమర్చండి. ప్రొఫెనోఫాస్ 50% EC (2ml/లీటర్) లేదా 5% వేప పిండి కషాయం పిచికారీ చేయండి.",
        "ta": "☁️ **பருத்தி பயிர் பாதுகாப்பு:**\n• **மண்:** கருப்பு மண் சிறந்தது.\n• **முக்கிய பூச்சிகள்:** இளஞ்சிவப்பு காய்ப்புழு மற்றும் வெள்ளை ஈ.\n• **கட்டுப்பாடு:** ஏக்கருக்கு 4-5 பெரோமோன் பொறிகள் வைக்கவும். புரோபெனோபாஸ் (2மி.லி/லி) தெளிக்கவும்.",
        "ka": "☁️ **ಹತ್ತಿ ಬೆಳೆ ರಕ್ಷಣೆ ಸಲಹೆ:**\n• **ಮಣ್ಣು:** ಕಪ್ಪು ಮಣ್ಣು ಸೂಕ್ತ.\n• **ಕೀಟಗಳು:** ಗುಲಾಬಿ ಕಾಯಿ ಹುಳು ನಿಯಂತ್ರಣಕ್ಕೆ ಫೆರೋಮೋನ್ ಬಲೆಗಳನ್ನು ಬಳಸಿ (ಎಕರೆಗೆ 4-5)."
    },
    "chili": {
        "en": "🌶️ **Chili / Mirchi Advisory:**\n• **Field Management:** Avoid excess waterlogging; maintain proper drainage.\n• **Pest Problem:** Thrips causing upward leaf curl & Red Mites.\n• **Spray Recommendation:** Spray Imidacloprid 17.8% SL @ 0.5ml/L or Fipronil 5% SC @ 1.5ml/L. For organic option, spray Neem Oil 10,000 PPM @ 3ml/L.",
        "hi": "🌶️ **मिर्च फसल सुरक्षा सलाह:**\n• **खेत प्रबंधन:** खेत में पानी न जमने दें, जल निकासी की व्यवस्था करें।\n• **मुख्य कीट:** थ्रिप्स (पत्तियों का ऊपर मुड़ना) और लाल मकड़ी।\n• **कीटनाशक छिड़काव:** इमिडाक्लोप्रिड (0.5 मिली/लीटर) या फिप्रोनिल (1.5 मिली/लीटर) छिड़कें। जैविक हेतु 3 मिली/लीटर नीम तेल छिड़कें।",
        "te": "🌶️ **మిరప పంట సమగ్ర సంరక్షణ సలహా:**\n• **నేల నీటి పారుదల:** పొలంలో నీరు నిల్వ ఉండకుండా చూసుకోండి.\n• **కీటక సమస్య:** తామర పురుగులు (Thrips - ఆకులు పైకి ముడుచుకోవడం) మరియు ఎర్ర నల్లి.\n• **మందుల మోతాదు:** ఇమిడాక్లోప్రిడ్ 17.8% SL (0.5ml/లీటర్) లేదా ఫిప్రోనిల్ 5% SC (1.5ml/లీటర్) పిచికారీ చేయండి. సేంద్రీయ పద్ధతిలో వేప నూనె 3ml/L వాడండి.",
        "ta": "🌶️ **மிளகாய் பயிர் பாதுகாப்பு:**\n• **நீர் மேலாண்மை:** நீர் தேங்கக் கூடாது.\n• **பூச்சி தாக்குதல்:** இலை பேன் பூச்சி (Thrips) மற்றும் செந்தந்தி பூச்சி.\n• **மருந்து தெளித்தல்:** இமிடாக்ளோப்ரிட் (0.5மி.லி/லி) அல்லது வேப்ப எண்ணெய் தெளிக்கவும்.",
        "ka": "🌶️ **ಮೆಣಸಿನಕಾಯಿ ರಕ್ಷಣೆ ಸಲಹೆ:**\n• **ನೀರಾವರಿ:** ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.\n• **ಕೀಟ ನಿಯಂತ್ರಣ:** ನುಸಿ ಹುಳು ತಡೆಯಲು ಇಮಿಡಾಕ್ಲೋಪ್ರಿಡ್ (0.5ml/L) ಸಿಂಪಡಿಸಿ."
    },
    "wheat": {
        "en": "🌾 **Wheat Advisory:** Rabi cool season crop. Ensure critical irrigation at Crown Root Initiation (21 days post sowing) and Flowering stage. Monitor for Yellow Rust; spray Propiconazole 25% EC @ 1ml/L.",
        "hi": "🌾 **गेहूं उन्नत सलाह:** रबी मौसम की मुख्य फसल। बुआई के 21वें दिन (CRI चरण) और फूल आने पर सिंचाई अत्यंत आवश्यक है। पीले रतुआ की रोकथाम हेतु प्रोपिकोनाज़ोल छिड़कें।",
        "te": "🌾 **గోధుమ పంట సలహా:** విత్తిన 21 రోజులకు (CRI Stage) మరియు పూత దశలో తప్పనిసరిగా నీరు అందించాలి. పసుపు రస్తువు తెగులు నివారణకు ప్రొపికోనజోల్ పిచికారీ చేయండి.",
        "ta": "🌾 **கோதுமை ஆலோசனை:** 21 ஆம் நாளில் கட்டாயம் நீர் பாய்ச்ச வேண்டும். மஞ்சள் துரு நோயைக் கட்டுப்படுத்த ப்ரோபிகோனசோல் பயன்படுத்தவும்.",
        "ka": "🌾 **ಗೋಧಿ ಬೆಳೆ ಸಲಹೆ:** 21 ದಿನಗಳ ನಂತರ ಕಿರೀಟ ಬೇರು ಹಂತದಲ್ಲಿ ನೀರಾವರಿ ಮಾಡಿ. ಹಳದಿ ತುಕ್ಕು ರೋಗಕ್ಕೆ ಪ್ರೊಪಿಕೊನಾಜೋಲ್ ಸಿಂಪಡಿಸಿ."
    }
}

TOPIC_ANSWERS = {
    "water": {
        "en": "💧 **Smart Irrigation Guidance:** Water crops early morning (5-8 AM) or late evening to minimize ET0 evaporation loss. Drip & micro-sprinkler systems save up to 45% water and improve nutrient uptake.",
        "hi": "💧 **सिंचाई प्रबंधन सलाह:** वाष्पीकरण रोकने के लिए सुबह जल्दी या शाम को पानी दें। ड्रिप सिंचाई से 45% तक पानी की बचत होती है और फसल अच्छी बढ़ती है।",
        "te": "💧 **స్మార్ట్ నీటిపారుదల సలహా:** నీటి భాష్పీభవనం తగ్గించడానికి ఉదయాన్నే (ఉదయం 5-8 గంటలు) లేదా సాయంత్రం వేళ నీరు అందించండి. బిందు సేద్యం (Drip Irrigation) చాలా అనుకూలం.",
        "ta": "💧 **பாசன மேலாண்மை:** ஆவியாதலைத் தடுக்க அதிகாலை அல்லது மாலையில் நீர் பாய்ச்சவும். சொட்டு நீர் பாசனம் 45% நீரைச் சேமிக்கும்.",
        "ka": "💧 **ನೀರಾವರಿ ಸಲಹೆ:** ಆವೀಕರಣ ಕಡಿಮೆ ಮಾಡಲು ಮುಂಜಾನೆ ನೀರು ನೀಡಿ. ಹನಿ ನೀರಾವರಿ 45% ನೀರು ಉಳಿಸುತ್ತದೆ."
    },
    "price": {
        "en": "📈 **APMC Mandi Price Advisory:** Grade, dry, and clean produce before taking to market for a +5-8% price premium. Direct sales via e-NAM portals or nearby regulated mandis ensure maximum farmer profits.",
        "hi": "📈 **मंडी भाव सलाह:** उपज को सुखाकर और साफ करके मंडी ले जाने पर 5-8% अधिक दाम मिलता है। e-NAM पोर्टल पर सीधे बिक्री से बिचौलियों से बचें।",
        "te": "📈 **మార్కెట్ ధరల సలహా:** ధాన్యాన్ని బాగా ఆరబెట్టి, శుభ్రపరిచి e-NAM లేదా స్థానిక ఏపీఎంసీ మండికి తీసుకెళ్తే 5-8% అదనపు ధర లభిస్తుంది.",
        "ta": "📈 **சந்தை விலை ஆலோசனை:** தானியங்களை உலர்த்தி தரம் பிரித்து விற்பனை செய்தால் 5-8% கூடுதல் விலை கிடைக்கும்.",
        "ka": "📈 **ಮಾರುಕಟ್ಟೆ ದರ ಸಲಹೆ:** ಒಣಗಿಸಿ ತರಂಗವಾಗಿ ಮಾರಾಟ ಮಾಡುವುದರಿಂದ 5-8% ಹೆಚ್ಚಿನ ದರ ಸಿಗುತ್ತದೆ."
    },
    "disease": {
        "en": "🔍 **Disease & Pest Prevention Protocol:** Regularly inspect leaf undersides. Spray Bio-fungicide Trichoderma viride @ 5g/L or Organic Neem Oil (5ml/L) at early infestation stage.",
        "hi": "🔍 **कीट व रोग रोकथाम:** पत्तियों के निचले हिस्से की जांच करें। शुरुआती लक्षण दिखने पर नीम तेल (5 मिली/लीटर) या ट्राइकोडरमा का छिड़काव करें।",
        "te": "🔍 **పంట తెగుళ్ల నివారణ సూచన:** ఆకుల వెనుక వైపు మచ్చలు ఉన్నాయో పరిశీలించండి. సేంద్రీయ వేప నూనె (5ml/L) లేదా ట్రైకోడెర్మా జీవ సిలీంధ్ర నాశిని పిచికారీ చేయండి.",
        "ta": "🔍 **நோய் கட்டுப்பாடு:** இலைகளின் அடிப்பகுதியை ஆராயவும். வேப்ப எண்ணெய் (5மி.லி/லி) அல்லது சூடோமோனாஸ் தெளிக்கவும்.",
        "ka": "🔍 **ರೋಗ ಪತ್ತೆ ಸಲಹೆ:** ಎಲೆಯ ಕೆಳಭಾಗ ಪರೀಕ್ಷಿಸಿ. ಬೇವಿನ ಎಣ್ಣೆ (5ml/L) ಸಿಂಪಡಿಸಿ."
    },
    "fertilizer": {
        "en": "🌱 **Soil Fertility & N-P-K Guidance:** Maintain balanced baseline N-P-K ratio (4:2:1). Combine Chemical Urea/DAP with Bio-fertilizers (Azospirillum & PSB @ 2kg/acre) to restore long-term soil health.",
        "hi": "🌱 **उर्वरक प्रबंधन:** N-P-K का मानक अनुपात 4:2:1 रखें। रसायनों के साथ जैव-उर्वरक (एज़ोस्पिरिलम व पीएसबी) का प्रयोग करें।",
        "te": "🌱 **ఎరువుల వాడకం సలహా:** ప్రామాణిక N-P-K నిష్పత్తి 4:2:1. రసాయన ఎరువులతో పాటు జీవ ఎరువులు (అజోస్పైరిల్లమ్ & PSB ఎకరాకు 2 కేజీలు) వాడితే నేల సారం పెరుగుతుంది.",
        "ta": "🌱 **உர ஆலோசனை:** N-P-K விகிதம் 4:2:1 ஆக இருக்க வேண்டும். இரசாயன உரங்களுடன் உயிர் உரங்களைப் பயன்படுத்தவும்.",
        "ka": "🌱 **ಗೊಬ್ಬರ ಸಲಹೆ:** N-P-K ಅನುಪಾತ 4:2:1 ಆಗಿರಲಿ. ಜೈವಿಕ ಗೊಬ್ಬರ ಬಳಸಿ."
    },
    "scheme": {
        "en": "🏛️ **Govt Scheme Guidance:** PM-KISAN provides ₹6,000/yr in 3 installments. Kisan Credit Card (KCC) grants crop loans at 4% subsidized interest rate. PMFBY offers low-cost crop insurance.",
        "hi": "🏛️ **सरकारी योजना सलाह:** PM-KISAN योजना से ₹6,000/वर्ष मिलते हैं। केसीसी (KCC) से 4% ब्याज पर ऋण मिलता है। पीएमएफबीवाई से फसल बीमा कराएं।",
        "te": "🏛️ **ప్రభుత్వ పథకాల సలహా:** పిఎం-కిసాన్ ద్వారా ఏడాదికి ₹6,000 నగదు అందుతుంది. కిసాన్ క్రెడిట్ కార్డ్ (KCC) ద్వారా 4% రాయితీ వడ్డీకే పంట రుణాలు పొందవచ్చు.",
        "ta": "🏛️ **அரசுத் திட்டங்கள்:** பிஎம்-கிசான் மூலம் ₹6,000 நிதி உதவி கிடைக்கும். கேசிசி மூலம் 4% வட்டியில் கடன் பெறலாம்.",
        "ka": "🏛️ **ಸರ್ಕಾರದ ಯೋಜನೆಗಳು:** PM-KISAN ಮೂಲಕ ವರ್ಷಕ್ಕೆ ₹6,000 ಸಹಾಯಧನ ಸಿಗುತ್ತದೆ."
    },
    "organic": {
        "en": "🌿 **Organic Farming & Jeevamrutha:** Prepare Jeevamrutha (Cow dung + Urine + Jaggery + Pulse flour) for soil microbe boost. Spray 5% Neem Seed Kernel Extract (NSKE) for sucking pests.",
        "hi": "🌿 **जैविक खेती सुझाव:** जीवामृत (गोबर + गोमूत्र + गुड़ + बेसन) तैयार कर भूमि सुधार करें। कीट नियंत्रण हेतु 5% नीम तेल छिड़कें।",
        "te": "🌿 **సేంద్రీయ వ్యవసాయం:** నేల జీవం కోసం జీవామృతం (ఆవు పేడ + మూత్రం + బెల్లం + శనగపిండి) తయారు చేసి వాడండి. రసం పీల్చే పురుగులకు 5% వేప గింజల కషాయం పిచికారీ చేయండి.",
        "ta": "🌿 **இயற்கை விவசாயம்:** ஜீவாமிர்தம் தயாரித்து மண்ணில் இடவும். வேப்பங்கொட்டை சாறு தெளிக்கவும்.",
        "ka": "🌿 **ಸಾವಯವ ಕೃಷಿ:** ಜೀವಾಮೃತ ಬಳಸಿ ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಹೆಚ್ಚಿಸಿ."
    }
}

PROTIPS = {
    "en": "💡 **Pro-Tip:** Use our **AI Crop Planner** or **Disease Scanner** tab for personalized field diagnostic reports!",
    "hi": "💡 **सुझाव:** अपने खेत के सटीक निदान के लिए हमारे **फसल योजना** या **रोग स्कैनर** विकल्प का उपयोग करें!",
    "te": "💡 **ముఖ్యమైన సూచన:** మీ పొలం నిర్ధారణ కొరకు మా **AI క్రాప్ ప్లానర్** లేదా **డిసీజ్ స్కానర్** ట్యాబ్‌లను ఉపయోగించండి!",
    "ta": "💡 **ஆலோசனை:** உங்கள் பயிர் பாதுகாப்புக்கு **AI பயிர் திட்டம்** அல்லது **நோய் ஸ்கேனர்** பயன்படுத்தலாம்!",
    "ka": "💡 **ಪ್ರಮುಖ ಸಲಹೆ:** ಉಚಿತ ಬೆಳೆ ಸಲಹೆಗಾಗಿ ನಮ್ಮ **AI ಬೆಳೆ ಯೋಜನೆ** ಅಥವಾ **ರೋಗ ಸ್ಕ್ಯಾನರ್** ಬಳಸಿ!"
}

def detect_script_language(query):
    """Detects native script in query string (Telugu, Tamil, Hindi, Kannada)."""
    for ch in str(query):
        cp = ord(ch)
        if 0x0C00 <= cp <= 0x0C7F:
            return "te"
        elif 0x0B80 <= cp <= 0x0BFF:
            return "ta"
        elif 0x0900 <= cp <= 0x097F:
            return "hi"
        elif 0x0C80 <= cp <= 0x0CFF:
            return "ka"
    return None

def ask_kisan_sathi(user_query, lang="en", farmer_info=None):
    """
    Kisan Sathi AI Agent query handler.
    Fully optimized for Telugu, Tamil, Hindi, Kannada, and English.
    """
    try:
        if not user_query:
            user_query = "Hello Kisan Sathi"

        # Auto-detect language script if query contains native characters
        detected_lang = detect_script_language(str(user_query))
        if detected_lang:
            lang = detected_lang

        query_lower = str(user_query).lower()

        # 1. Check for Greetings / Introduction Intent
        greeting_words = ["hello", "hi", "hey", "namaste", "namaskaram", "vanakkam", "namaskara", "who are you", "what can you do", "help"]
        if any(w in query_lower for w in greeting_words) and len(query_lower.split()) <= 4:
            greeting_msg = GREETINGS_ANSWERS.get(lang, GREETINGS_ANSWERS["en"])
            return {
                "answer": greeting_msg,
                "source": "Kisan Sathi AI Agronomist",
                "language": lang
            }

        gemini_key = os.getenv("GEMINI_API_KEY")
        farmer_ctx_str = ""

        if farmer_info and isinstance(farmer_info, dict):
            farmer_name = farmer_info.get("name", "Farmer")
            location = farmer_info.get("location", "India")
            state = farmer_info.get("state", "")
            district = farmer_info.get("district", "")
            land_acres = farmer_info.get("land_size_acres", 3.5)
            main_crop = farmer_info.get("main_crop", "General Crops")
            loc_str = f"{district}, {state}" if district and state else location
            farmer_ctx_str = f"Farmer Profile Context: Name: {farmer_name}, Location: {loc_str}, Land Size: {land_acres} Acres, Main Crop: {main_crop}."

        # Map language codes to clear language names
        lang_names = {
            "te": "Telugu (తెలుగు)",
            "ta": "Tamil (தமிழ்)",
            "hi": "Hindi (हिंदी)",
            "ka": "Kannada (ಕನ್ನಡ)",
            "en": "English"
        }
        target_lang_name = lang_names.get(lang, "English")

        if gemini_key:
            endpoints = [
                f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={gemini_key}",
                f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={gemini_key}"
            ]
            system_prompt = (
                f"You are Kisan Sathi (कृषि साथी / కిసాన్ సాథీ / கிசான் சாதி), a warm, expert AI agronomist for small and marginal farmers in India. "
                f"{farmer_ctx_str} "
                f"Provide practical, highly fluent, step-by-step agricultural advice using clean bullet points and emojis. "
                f"CRITICAL MANDATE: You MUST write your ENTIRE response in {target_lang_name}. Do NOT use English unless technical chemical names require it. Use native script. "
                f"User Question: {user_query}"
            )
            payload = {"contents": [{"parts": [{"text": system_prompt}]}]}

            for url in endpoints:
                try:
                    res = requests.post(url, json=payload, timeout=8)
                    if res.status_code == 200:
                        data = res.json()
                        candidates = data.get('candidates', [])
                        if candidates and 'content' in candidates[0]:
                            parts = candidates[0]['content'].get('parts', [])
                            if parts and 'text' in parts[0]:
                                return {
                                    "answer": parts[0]['text'],
                                    "source": "Gemini AI Agronomist",
                                    "language": lang
                                }
                except Exception as e:
                    print(f"Gemini API endpoint error: {e}")

        # Fallback to High-Fluency Local Agronomist Engine
        detected_crop_text = ""

        crop_keywords = {
            "tomato": ["tomato", "टमाटर", "టమాటా", "తక్కలి", "தக்காளி", "<ctrl42>టೊಮೆಟೊ"],
            "rice": ["rice", "paddy", "धान", "चावल", "వరి", "వడ్లు", "పంట", "நெல்", "அரிசி", "பயிர்", "ಭತ್ತ"],
            "wheat": ["wheat", "गेहूं", "గోధుమ", "కோதுமை", "ಗೋಧಿ"],
            "cotton": ["cotton", "कपास", "పత్తి", "పత్తిపంట", "పత్తిచేను", "பருத்தி", "ஹತ್ತಿ"],
            "potato": ["potato", "आलू", "బంగాళాదుంప", "ఆలు", "உருளைக்கிழங்கு", "ಆಲೂಗಡ್ಡೆ"],
            "chili": ["chili", "chilli", "mirchi", "मिर्च", "మిరప", "మిర్చి", "మిరపకాయ", "மிளகாய்", "ಮೆಣಸಿನಕಾಯಿ"],
            "sugarcane": ["sugarcane", "ganna", "गन्ना", "చెరకు", "கரும்பு", "கரும்புகள்", "ಕಬ್ಬు"],
            "maize": ["maize", "corn", "मक्का", "మొక్కజొన్న", "జొన్న", "సోళం", "சோளம்", "ಮೆಕ್ಕೆಜೋಳ"],
            "onion": ["onion", "प्याज", "ఉల్లి", "ఉల్లిపాయ", "వెంగాయం", "வெங்காயம்", "ఈరుಳ್ಳಿ"],
            "groundnut": ["groundnut", "peanut", "मूंगफली", "వేరుశనగ", "పల్లీలు", "നിലക്കడலை", "கடலை", "ಕಡಲೆಕಾಯಿ"]
        }

        found_crop_key = None
        for key, words in crop_keywords.items():
            if any(w in query_lower for w in words):
                found_crop_key = key
                break

        if found_crop_key and found_crop_key in CROP_DATA_KNOWLEDGE:
            crop_dict = CROP_DATA_KNOWLEDGE[found_crop_key]
            detected_crop_text = crop_dict.get(lang, crop_dict.get("en", ""))

        if any(w in query_lower for w in ["water", "rain", "irrigate", "irrigation", "पानी", "सिंचाई", "నీరు", "నీటి", "వర్షం", "పాసరం", "పాసనం", "బోరు", "బావి", "நீர்", "மழை", "பாசனம்", "தண்ணீர்"]):
            intent_key = "water"
        elif any(w in query_lower for w in ["price", "mandi", "rate", "cost", "sell", "enam", "मंडी", "भाव", "दाम", "ధర", "ధరలు", "మండి", "అమ్మకం", "విక్రయం", "మార్కెట్", "விலை", "சந்தை", "விற்பனை"]):
            intent_key = "price"
        elif any(w in query_lower for w in ["pest", "disease", "yellow", "blight", "spot", "fungus", "कीड़ा", "रोग", "पीला", "తెగులు", "పురుగు", "రోగం", "పసుపు", "వ్యాధి", "మందులు", "పూச்சி", "நோய்", "பூச்சிக்கொல்லி"]):
            intent_key = "disease"
        elif any(w in query_lower for w in ["scheme", "pm-kisan", "pmkisan", "kcc", "pmfby", "loan", "subsidy", "योजना", "सब्सिडी", "రుణం", "రుణాలు", "పథకం", "పథకాలు", "రైతు", "திட்டம்", "கடன்", "மானிய"]):
            intent_key = "scheme"
        elif any(w in query_lower for w in ["organic", "neem", "jeevamrutha", "bio", "जैविक", "नीम", "జీవామృతం", "సేంద్రీయ", "వేప", "இயற்கை", "ஜீவாமிர்தம்", "வேப்ப"]):
            intent_key = "organic"
        else:
            intent_key = "fertilizer"

        intent_dict = TOPIC_ANSWERS.get(intent_key, TOPIC_ANSWERS["fertilizer"])
        topic_text = intent_dict.get(lang, intent_dict.get("en", ""))

        if detected_crop_text:
            answer = f"{detected_crop_text}\n\n{topic_text}"
        else:
            answer = topic_text

        protip = PROTIPS.get(lang, PROTIPS["en"])

        greeting = ""
        if farmer_info and farmer_info.get("name"):
            fname = farmer_info.get("name")
            if lang == "hi": greeting = f"नमस्ते {fname} जी! 🙏\n\n"
            elif lang == "te": greeting = f"నమస్కారం {fname} గారూ! 🙏\n\n"
            elif lang == "ta": greeting = f"வணக்கம் {fname}! 🙏\n\n"
            elif lang == "ka": greeting = f"ನಮಸ್ಕಾರ {fname}! 🙏\n\n"
            else: greeting = f"Namaste {fname}! 🙏\n\n"
        else:
            if lang == "te": greeting = "నమస్కారం! 🙏\n\n"
            elif lang == "ta": greeting = "வணக்கம்! 🙏\n\n"
            elif lang == "hi": greeting = "नमस्ते! 🙏\n\n"
            elif lang == "ka": greeting = "ನಮಸ್ಕಾರ! 🙏\n\n"

        full_response = f"{greeting}{answer}\n\n{protip}"

        return {
            "answer": full_response,
            "source": "Kisan Sathi Multilingual Agronomist Engine",
            "language": lang
        }
    except Exception as err:
        print(f"Error in ask_kisan_sathi: {err}")
        return {
            "answer": "Namaste! I am Kisan Sathi. You can ask me any crop advice, fertilizer recommendation, pest control tip, or mandi price guidance in your preferred language.",
            "source": "Kisan Sathi Advisory System",
            "language": lang
        }
