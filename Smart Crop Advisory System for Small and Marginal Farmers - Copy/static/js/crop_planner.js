/**
 * 🌾 Crop Planner Module
 * Handles AI Crop recommendation submission, visualization, and return metrics.
 */

let cropChartInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('crop-planner-form');
    if (form) {
        form.addEventListener('submit', handleCropPlanningSubmit);
    }
    // Auto-generate initial crop recommendations on page load
    handleCropPlanningSubmit();
});

async function handleCropPlanningSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();

    const loader = document.getElementById('planner-loader');
    const resultsContainer = document.getElementById('planner-results');

    if (loader) loader.classList.remove('d-none');
    if (resultsContainer) resultsContainer.classList.add('d-none');

    const formData = {
        n: parseFloat(document.getElementById('soil-n').value) || 90,
        p: parseFloat(document.getElementById('soil-p').value) || 45,
        k: parseFloat(document.getElementById('soil-k').value) || 45,
        ph: parseFloat(document.getElementById('soil-ph').value) || 6.5,
        soil_type: document.getElementById('soil-type').value || 'Alluvial',
        season: document.getElementById('sowing-season').value || 'Kharif',
        land_area: parseFloat(document.getElementById('land-area').value) || 2.5,
        temperature: parseFloat(document.getElementById('avg-temp').value) || 26,
        rainfall: parseFloat(document.getElementById('annual-rainfall').value) || 600
    };

    try {
        const response = await fetch('/api/crop-recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (loader) loader.classList.add('d-none');

        if (data.status === 'success' && data.recommendations) {
            renderCropRecommendations(data.recommendations, formData.land_area);
            if (resultsContainer) resultsContainer.classList.remove('d-none');
            resultsContainer.scrollIntoView({ behavior: 'smooth' });

            // Sync to 3-Year Rotation Planner
            const topCrop = data.recommendations[0] ? data.recommendations[0].name.split(' ')[0] : 'Cotton';
            if (typeof syncSoilParametersToRotation === 'function') {
                syncSoilParametersToRotation(formData.n, formData.p, formData.k, formData.land_area, topCrop);
            }
        } else {
            if (typeof showToast === 'function') showToast('Failed to get crop recommendations. Please try again.', 'warning');
        }

    } catch (err) {
        console.error('Crop recommendation error:', err);
        if (loader) loader.classList.add('d-none');
        if (typeof showToast === 'function') showToast('Server connection error while generating crop plan.', 'warning');
    }
}

function renderCropRecommendations(crops, landArea) {
    const cardsWrapper = document.getElementById('recommended-crops-list');
    cardsWrapper.innerHTML = '';

    const cropNames = [];
    const suitabilityScores = [];
    const netProfits = [];

    crops.forEach((crop, index) => {
        cropNames.push(crop.name.split(' (')[0]);
        suitabilityScores.push(crop.suitability);
        netProfits.push(crop.net_profit_inr);

        const badgeClass = index === 0 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-800';

        const cardHtml = `
            <div class="col-md-6 mb-4 animate-fade-in" style="animation-delay: ${index * 0.1}s">
                <div class="glass-card p-4 h-100 position-relative">
                    ${index === 0 ? '<span class="position-absolute top-0 end-0 m-3 badge bg-emerald-500 text-white px-3 py-2 rounded-pill"><i class="fas fa-crown me-1"></i> Best Match</span>' : ''}
                    <div class="d-flex align-items-center mb-3">
                        <div class="rounded-circle bg-emerald-100 text-emerald-700 p-3 me-3">
                            <i class="fas fa-seedling fa-2x"></i>
                        </div>
                        <div>
                            <h4 class="fw-bold mb-1">${crop.name}</h4>
                            <span class="badge ${badgeClass} px-3 py-1 rounded-pill">
                                Fit Match: ${crop.suitability}%
                            </span>
                        </div>
                    </div>

                    <div class="row g-2 mb-3 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-3 border">
                        <div class="col-6">
                            <small class="text-secondary d-block">Expected Yield (${landArea} Acres)</small>
                            <span class="fw-bold fs-5 text-emerald-600">${crop.yield_total} ${crop.yield_unit}</span>
                        </div>
                        <div class="col-6">
                            <small class="text-secondary d-block">Est. Net Profit</small>
                            <span class="fw-bold fs-5 text-amber-600">₹ ${crop.net_profit_inr.toLocaleString('en-IN')}</span>
                        </div>
                    </div>

                    <p class="small text-secondary mb-2">
                        <i class="far fa-calendar-alt text-emerald-600 me-1"></i> <strong>Sowing:</strong> ${crop.sowing_window}
                    </p>
                    <p class="small text-secondary mb-3">
                        <i class="fas fa-tint text-blue-500 me-1"></i> <strong>Water Need:</strong> ${crop.water_requirement}
                    </p>

                    <div class="alert alert-success py-2 px-3 small mb-0 rounded-3">
                        <i class="fas fa-flask me-1"></i> <strong>Nutrient Plan:</strong> ${crop.fertilizer_advice}
                    </div>
                </div>
            </div>
        `;

        cardsWrapper.insertAdjacentHTML('beforeend', cardHtml);
    });

    renderCropPlannerChart(cropNames, suitabilityScores, netProfits);
}

function renderCropPlannerChart(labels, scores, profits) {
    const ctx = document.getElementById('cropSuitabilityChart');
    if (!ctx) return;

    if (cropChartInstance) {
        cropChartInstance.destroy();
    }

    cropChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Match Suitability (%)',
                    data: scores,
                    backgroundColor: 'rgba(16, 185, 129, 0.85)',
                    borderRadius: 8,
                    yAxisID: 'y'
                },
                {
                    label: 'Net Profit (₹)',
                    data: profits,
                    backgroundColor: 'rgba(217, 119, 6, 0.85)',
                    borderRadius: 8,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    type: 'linear',
                    position: 'left',
                    max: 100,
                    title: { display: true, text: 'Suitability Score %' }
                },
                y1: {
                    type: 'linear',
                    position: 'right',
                    grid: { drawOnChartArea: false },
                    title: { display: true, text: 'Net Profit (₹)' }
                }
            }
        }
    });
}
