/**
 * 🌤️ Weather & Smart Irrigation Module
 * Location weather forecast, soil moisture index, ET0 water loss, and irrigation advisories.
 */

document.addEventListener('DOMContentLoaded', () => {
    fetchWeatherData();
    
    const weatherTabBtn = document.getElementById('tab-weather-btn');
    if (weatherTabBtn) {
        weatherTabBtn.addEventListener('click', () => {
            fetchWeatherData();
        });
        weatherTabBtn.addEventListener('shown.bs.tab', () => {
            fetchWeatherData();
        });
    }
});

async function fetchWeatherData(location = "", lat = null, lon = null) {
    try {
        let url = '/api/weather-advisory';
        const params = new URLSearchParams();
        if (location) params.append('location', location);
        if (lat !== null && lat !== undefined) params.append('lat', lat);
        if (lon !== null && lon !== undefined) params.append('lon', lon);
        if (params.toString()) url += '?' + params.toString();

        const res = await fetch(url);
        const data = await res.json();

        if (data.status === 'success' && data.data) {
            renderCurrentWeather(data.data.current);
            renderForecastCards(data.data.forecast);
            renderIrrigationAdvisory(data.data.irrigation_advice);
            renderWeatherAlerts(data.data.active_alerts);
        }
    } catch (err) {
        console.error('Weather fetch error:', err);
    }
}

function renderCurrentWeather(curr) {
    if (!curr) return;
    document.getElementById('weather-temp').innerText = `${curr.temperature_c}°C`;
    document.getElementById('weather-condition').innerText = curr.condition;
    document.getElementById('weather-location-label').innerText = curr.location;
    document.getElementById('weather-humidity').innerText = `${curr.humidity}%`;
    document.getElementById('weather-wind').innerText = `${curr.wind_speed_kmh} km/h`;
    document.getElementById('weather-rain-prob').innerText = `${curr.rain_probability}%`;
    document.getElementById('weather-uv').innerText = curr.uv_index;
    document.getElementById('weather-soil-moisture').innerText = `${curr.soil_moisture_percent}%`;
    document.getElementById('weather-et0').innerText = `${curr.evapotranspiration_mm} mm/day`;
}

function renderForecastCards(forecast) {
    const container = document.getElementById('forecast-cards-row');
    if (!container || !forecast) return;

    container.innerHTML = '';
    forecast.forEach(item => {
        const card = `
            <div class="col">
                <div class="glass-card p-3 text-center h-100">
                    <h6 class="fw-bold mb-1 text-emerald-700 dark:text-emerald-400">${item.day}</h6>
                    <small class="text-secondary d-block mb-2">${item.date}</small>
                    <div class="my-2 text-emerald-600 fs-3">
                        <i class="fas fa-${item.icon}"></i>
                    </div>
                    <div class="fw-bold fs-5 mb-1">${item.temp_max}° <span class="text-secondary fs-6">/ ${item.temp_min}°</span></div>
                    <small class="text-secondary d-block">${item.condition}</small>
                    <span class="badge bg-blue-100 text-blue-800 mt-2 px-2 py-1 rounded-pill small">
                        <i class="fas fa-umbrella me-1"></i>${item.rain_prob}%
                    </span>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', card);
    });
}

function renderIrrigationAdvisory(adv) {
    const banner = document.getElementById('irrigation-advice-banner');
    if (!banner || !adv) return;

    banner.className = `alert alert-${adv.badge_class} p-4 rounded-3 shadow-sm border-0 d-flex align-items-center`;
    banner.innerHTML = `
        <div class="me-3 fs-1 text-${adv.badge_class}">
            <i class="fas fa-droplet-slash"></i>
        </div>
        <div>
            <h5 class="fw-bold mb-1">${adv.text}</h5>
            <p class="mb-0 small text-secondary">Smart ET0 Evapotranspiration Model • Est. Field Requirement: <strong>${adv.water_req_liters_acre ? adv.water_req_liters_acre.toLocaleString('en-IN') : 0} Liters/Acre</strong></p>
        </div>
    `;
}

function renderWeatherAlerts(alerts) {
    const box = document.getElementById('extreme-weather-alerts');
    if (!box) return;
    box.innerHTML = '';

    if (!alerts || alerts.length === 0) return;

    alerts.forEach(al => {
        const alertHtml = `
            <div class="alert ${al.type} alert-dismissible fade show p-3 rounded-3 mb-2" role="alert">
                <strong>${al.title}:</strong> ${al.message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        box.insertAdjacentHTML('beforeend', alertHtml);
    });
}
