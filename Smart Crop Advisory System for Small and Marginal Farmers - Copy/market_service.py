import random

ALL_INDIAN_STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Jammu and Kashmir",
    "Ladakh", "Puducherry"
]

MANDI_PRICES_DATA = [
    {
        "crop": "Chili / Mirchi (मिर्च)",
        "variety": "Teja / Guntur Red",
        "mandi": "Guntur APMC",
        "district": "Guntur",
        "state": "Andhra Pradesh",
        "min_price": 17500,
        "max_price": 21500,
        "modal_price": 19800,
        "price_change_pct": +3.2,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "SELL_GRADUAL",
        "recommendation_reason": "High export demand to Southeast Asia. Sell 60% of stock to lock in premium rates."
    },
    {
        "crop": "Cotton (कपास)",
        "variety": "LRA 5166",
        "mandi": "Warangal APMC",
        "district": "Warangal",
        "state": "Telangana",
        "min_price": 6900,
        "max_price": 7400,
        "modal_price": 7180,
        "price_change_pct": +1.5,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "HOLD",
        "recommendation_reason": "Mill demand firming up. Prices expected to appreciate further."
    },
    {
        "crop": "Paddy / Rice (धान)",
        "variety": "CR 1009 / Ponni",
        "mandi": "Thanjavur APMC",
        "district": "Thanjavur",
        "state": "Tamil Nadu",
        "min_price": 2180,
        "max_price": 2420,
        "modal_price": 2310,
        "price_change_pct": +0.8,
        "unit": "₹ / Quintal",
        "trend_direction": "STABLE",
        "recommendation": "HOLD",
        "recommendation_reason": "Government procurement active at MSP + state bonus. Hold for official purchase centers."
    },
    {
        "crop": "Maize (मक्का)",
        "variety": "Yellow Hybrid",
        "mandi": "Davangere APMC",
        "district": "Davangere",
        "state": "Karnataka",
        "min_price": 1980,
        "max_price": 2180,
        "modal_price": 2090,
        "price_change_pct": -1.1,
        "unit": "₹ / Quintal",
        "trend_direction": "DOWN",
        "recommendation": "SELL_NOW",
        "recommendation_reason": "Poultry feed demand subduing. Liquidate stock before fresh arrivals."
    },
    {
        "crop": "Onion (प्याज)",
        "variety": "Red Nashik",
        "mandi": "Lasalgaon APMC",
        "district": "Nashik",
        "state": "Maharashtra",
        "min_price": 1850,
        "max_price": 2650,
        "modal_price": 2350,
        "price_change_pct": +5.2,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "SELL_GRADUAL",
        "recommendation_reason": "Price rallying due to monsoon delivery delays. Release stored onions systematically."
    },
    {
        "crop": "Soybean (सोयाबीन)",
        "variety": "JS 335",
        "mandi": "Latur APMC",
        "district": "Latur",
        "state": "Maharashtra",
        "min_price": 4400,
        "max_price": 4850,
        "modal_price": 4680,
        "price_change_pct": +1.9,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "HOLD",
        "recommendation_reason": "Crushing oil mills actively buying. Hold for +₹150 gain per quintal."
    },
    {
        "crop": "Cotton (कपास)",
        "variety": "Shankar-6",
        "mandi": "Rajkot APMC",
        "district": "Rajkot",
        "state": "Gujarat",
        "min_price": 6750,
        "max_price": 7350,
        "modal_price": 7120,
        "price_change_pct": -0.5,
        "unit": "₹ / Quintal",
        "trend_direction": "STABLE",
        "recommendation": "SELL_NOW",
        "recommendation_reason": "Fair market price. Sell now to avoid warehousing storage costs."
    },
    {
        "crop": "Wheat (गेहूं)",
        "variety": "Sharbati / MP Special",
        "mandi": "Indore APMC",
        "district": "Indore",
        "state": "Madhya Pradesh",
        "min_price": 2450,
        "max_price": 2850,
        "modal_price": 2690,
        "price_change_pct": +2.1,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "HOLD",
        "recommendation_reason": "Premium flour mills bidding high for MP Sharbati wheat."
    },
    {
        "crop": "Wheat (गेहूं)",
        "variety": "Lok1 / HD 2967",
        "mandi": "Khanna APMC",
        "district": "Ludhiana",
        "state": "Punjab",
        "min_price": 2225,
        "max_price": 2350,
        "modal_price": 2285,
        "price_change_pct": +1.8,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "HOLD",
        "recommendation_reason": "Prices surging due to central pool demand. Expected +3% rise."
    },
    {
        "crop": "Paddy / Rice (धान)",
        "variety": "Basmati 1121",
        "mandi": "Tarn Taran APMC",
        "district": "Tarn Taran",
        "state": "Punjab",
        "min_price": 4100,
        "max_price": 4450,
        "modal_price": 4320,
        "price_change_pct": +2.4,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "SELL_GRADUAL",
        "recommendation_reason": "Basmati prices near season high. Sell 50% lot now."
    },
    {
        "crop": "Mustard (सरसों)",
        "variety": "Black Mustard",
        "mandi": "Hisar APMC",
        "district": "Hisar",
        "state": "Haryana",
        "min_price": 5450,
        "max_price": 5820,
        "modal_price": 5690,
        "price_change_pct": +1.2,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "HOLD",
        "recommendation_reason": "Edible oil demand steady. Hold produce for better festive rates."
    },
    {
        "crop": "Potato (आलू)",
        "variety": "Kufri Jyoti",
        "mandi": "Agra APMC",
        "district": "Agra",
        "state": "Uttar Pradesh",
        "min_price": 1350,
        "max_price": 1580,
        "modal_price": 1470,
        "price_change_pct": +0.5,
        "unit": "₹ / Quintal",
        "trend_direction": "STABLE",
        "recommendation": "HOLD_COLD_STORAGE",
        "recommendation_reason": "Store in cold storage; prices likely to peak ahead of festive months."
    },
    {
        "crop": "Tomato (टमाटर)",
        "variety": "Hybrid Red",
        "mandi": "Azadpur APMC",
        "district": "Delhi",
        "state": "Delhi",
        "min_price": 1600,
        "max_price": 2200,
        "modal_price": 1950,
        "price_change_pct": +4.5,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "SELL_NOW",
        "recommendation_reason": "Perishable crop with high current demand. Sell immediately."
    },
    {
        "crop": "Maize (मक्का)",
        "variety": "Desi Yellow",
        "mandi": "Gulabbagh APMC",
        "district": "Purnia",
        "state": "Bihar",
        "min_price": 2050,
        "max_price": 2320,
        "modal_price": 2210,
        "price_change_pct": +2.8,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "SELL_GRADUAL",
        "recommendation_reason": "Starch manufacturing plants actively procuring."
    },
    {
        "crop": "Paddy / Rice (धान)",
        "variety": "Swarna / Govindabhog",
        "mandi": "Burdwan APMC",
        "district": "Purba Bardhaman",
        "state": "West Bengal",
        "min_price": 2150,
        "max_price": 2550,
        "modal_price": 2380,
        "price_change_pct": +1.1,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "HOLD",
        "recommendation_reason": "Aromatic rice varieties showing upward movement."
    },
    {
        "crop": "Paddy / Rice (धान)",
        "variety": "MTU 1010",
        "mandi": "Raipur APMC",
        "district": "Raipur",
        "state": "Chhattisgarh",
        "min_price": 2180,
        "max_price": 2350,
        "modal_price": 2260,
        "price_change_pct": +0.4,
        "unit": "₹ / Quintal",
        "trend_direction": "STABLE",
        "recommendation": "HOLD",
        "recommendation_reason": "State paddy procurement underway with bonus."
    },
    {
        "crop": "Apple (सेब)",
        "variety": "Royal Delicious",
        "mandi": "Shimla APMC",
        "district": "Shimla",
        "state": "Himachal Pradesh",
        "min_price": 6500,
        "max_price": 9500,
        "modal_price": 8200,
        "price_change_pct": +3.8,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "SELL_GRADUAL",
        "recommendation_reason": "Grade A box quality fetching high prices in metro mandis."
    },
    {
        "crop": "Apple (सेब)",
        "variety": "Kashmiri Delicious",
        "mandi": "Anantnag APMC",
        "district": "Anantnag",
        "state": "Jammu and Kashmir",
        "min_price": 6200,
        "max_price": 9000,
        "modal_price": 7900,
        "price_change_pct": +2.5,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "SELL_GRADUAL",
        "recommendation_reason": "High demand across North Indian wholesale markets."
    },
    {
        "crop": "Ginger / Spices (अदरक)",
        "variety": "Nadia Organic",
        "mandi": "Guwahati APMC",
        "district": "Kamrup",
        "state": "Assam",
        "min_price": 5500,
        "max_price": 7200,
        "modal_price": 6400,
        "price_change_pct": +4.1,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "SELL_NOW",
        "recommendation_reason": "Organic spice processing units buying aggressively."
    },
    {
        "crop": "Groundnut (मूंगफली)",
        "variety": "Bold 60",
        "mandi": "Bikaner APMC",
        "district": "Bikaner",
        "state": "Rajasthan",
        "min_price": 5900,
        "max_price": 6600,
        "modal_price": 6350,
        "price_change_pct": +1.7,
        "unit": "₹ / Quintal",
        "trend_direction": "UP",
        "recommendation": "HOLD",
        "recommendation_reason": "Oil expellers buying high oil-content lots."
    }
]

def get_market_trends(crop_filter=None, state_filter=None):
    """
    Returns mandi prices data for requested state/crop filter, price comparison,
    historical 7-day trend chart points, and sell/hold advice.
    """
    filtered = MANDI_PRICES_DATA

    if crop_filter and crop_filter != 'ALL':
        filtered = [item for item in filtered if crop_filter.lower() in item["crop"].lower()]

    if state_filter and state_filter != 'ALL':
        filtered = [item for item in filtered if state_filter.lower() in item["state"].lower()]

    # Historical trend chart data
    dates = ["Jul 29", "Jul 30", "Jul 31", "Aug 1", "Aug 2", "Aug 3", "Today (Aug 4)"]
    wheat_trend = [2210, 2225, 2240, 2235, 2260, 2270, 2285]
    rice_trend = [4180, 4200, 4230, 4250, 4280, 4300, 4320]
    cotton_trend = [7200, 7180, 7150, 7120, 7100, 7090, 7080]

    return {
        "mandi_prices": filtered,
        "all_states": ALL_INDIAN_STATES,
        "historical_chart": {
            "labels": dates,
            "datasets": [
                {"label": "Wheat (₹/Qtl)", "data": wheat_trend, "color": "#10b981"},
                {"label": "Basmati Rice (₹/Qtl)", "data": rice_trend, "color": "#3b82f6"},
                {"label": "Cotton (₹/Qtl)", "data": cotton_trend, "color": "#ef4444"}
            ]
        },
        "market_summary": {
            "total_mandis_monitored": 520,
            "top_gainer": "Onion (+5.2%)",
            "top_loser": "Maize (-1.1%)",
            "overall_sentiment": "Bullish for Spices, Edible Oils & Food Grains"
        }
    }


