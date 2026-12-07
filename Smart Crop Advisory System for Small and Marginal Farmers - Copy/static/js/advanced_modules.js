/**
 * 🚀 KISAN SATHI 2.0 ADVANCED MODULES JS
 * Handles Workable 3-Year Soil-Healer Crop Rotation Planner & Government Subsidies Matcher.
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 Kisan Sathi 2.0 Advanced Modules Initialized!");

    // Auto-load on initial page render
    setTimeout(() => {
        loadCropRotationPlan();
        loadGovernmentSchemes();
    }, 200);

    // Bind tab navigation click
    const rotBtn = document.getElementById('tab-rotation-btn');
    if (rotBtn) rotBtn.addEventListener('click', loadCropRotationPlan);

    const schemeBtn = document.getElementById('tab-schemes-btn');
    if (schemeBtn) schemeBtn.addEventListener('click', loadGovernmentSchemes);

    // Bind input change events for instant live recalculation
    ['rotation-crop-select', 'rotation-n-input', 'rotation-p-input', 'rotation-k-input', 'rotation-acres-input'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', loadCropRotationPlan);
            el.addEventListener('input', loadCropRotationPlan);
        }
    });
});

// ====================================================
// 1. 🔄 WORKABLE 3-YEAR CROP ROTATION & SOIL HEALER PLANNER
// ====================================================
async function loadCropRotationPlan() {
    const cropSelect = document.getElementById('rotation-crop-select');
    const nInput = document.getElementById('rotation-n-input');
    const pInput = document.getElementById('rotation-p-input');
    const kInput = document.getElementById('rotation-k-input');
    const acresInput = document.getElementById('rotation-acres-input');

    const crop = cropSelect ? cropSelect.value : 'Cotton';
    const n = nInput ? nInput.value : 90;
    const p = pInput ? pInput.value : 45;
    const k = kInput ? kInput.value : 45;
    const acres = acresInput ? acresInput.value : 3.5;

    const timelineContainer = document.getElementById('rotation-timeline-container');
    if (timelineContainer && timelineContainer.children.length === 0) {
        timelineContainer.innerHTML = '<div class="col-12 text-center py-4"><div class="spinner-border text-emerald-600"></div><p class="mt-2 text-xs text-secondary">Computing 3-Year Soil Health & Crop Sequence...</p></div>';
    }

    try {
        const response = await fetch(`/api/crop/rotation?nitrogen=${n}&phosphorus=${p}&potassium=${k}&land_acres=${acres}&primary_crop=${encodeURIComponent(crop)}`);
        const data = await response.json();

        if (data.status === 'success' && data.rotation_plan) {
            renderCropRotationDashboard(data.rotation_plan);
        }
    } catch (err) {
        console.error("Rotation plan error:", err);
    }
}

function renderCropRotationDashboard(plan) {
    const revEl = document.getElementById('rot-total-rev');
    if (revEl) revEl.innerText = `₹${plan.cumulative_3yr_revenue_inr.toLocaleString()}`;

    const nEl = document.getElementById('rot-n-saved');
    if (nEl) nEl.innerText = `${plan.cumulative_n_fixed_kg} kg N / ${plan.land_acres} Acres`;

    const ureaEl = document.getElementById('rot-urea-saved');
    if (ureaEl) ureaEl.innerText = `${plan.urea_bags_saved || 7.5} Bags (₹${(plan.urea_cost_saved_inr || 2010).toLocaleString()})`;

    const timelineContainer = document.getElementById('rotation-timeline-container');
    if (!timelineContainer) return;

    timelineContainer.innerHTML = plan.rotation_years.map(yr => {
        const kharif = yr.kharif_season || { crop: yr.kharif_crop || 'Primary Crop', sowing: 'June - July', harvest: 'Oct - Nov' };
        const rabi = yr.rabi_season || { crop: yr.rabi_crop || 'Secondary Crop', sowing: 'Oct - Nov', harvest: 'Feb - Mar' };

        return `
        <div class="col-md-4 mb-3">
            <div class="glass-card p-4 h-100 border-top border-4 border-emerald-500 shadow-sm d-flex flex-column justify-content-between">
                <div>
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge bg-emerald-600 text-white px-3 py-1 rounded-pill text-xs fw-bold">Year ${yr.year} Rotation</span>
                        <span class="badge bg-emerald-100 text-emerald-800 dark:bg-slate-700 dark:text-emerald-300 font-mono fw-bold text-xs">${yr.soil_health_score}</span>
                    </div>
                    <h6 class="fw-bold text-slate-800 dark:text-slate-200 fs-6 mb-3">${yr.theme}</h6>
                    
                    <div class="p-2.5 mb-2.5 bg-emerald-50 dark:bg-slate-800/80 rounded-3 border border-emerald-200/60">
                        <div class="d-flex justify-content-between text-xs mb-1">
                            <span class="fw-bold text-emerald-800 dark:text-emerald-300">🌧️ Monsoon (Kharif)</span>
                            <small class="text-secondary text-xs">${kharif.sowing} ➔ ${kharif.harvest}</small>
                        </div>
                        <strong class="text-emerald-950 dark:text-emerald-200 text-sm d-block">${kharif.crop}</strong>
                    </div>

                    <div class="p-2.5 mb-2.5 bg-blue-50 dark:bg-slate-800/80 rounded-3 border border-blue-200/60">
                        <div class="d-flex justify-content-between text-xs mb-1">
                            <span class="fw-bold text-blue-800 dark:text-blue-300">❄️ Winter (Rabi)</span>
                            <small class="text-secondary text-xs">${rabi.sowing} ➔ ${rabi.harvest}</small>
                        </div>
                        <strong class="text-blue-950 dark:text-blue-200 text-sm d-block">${rabi.crop}</strong>
                    </div>

                    <div class="p-2 mb-3 bg-amber-50 dark:bg-slate-800/80 rounded-3 border border-amber-200/60">
                        <small class="d-block text-amber-800 dark:text-amber-300 text-xs fw-bold">🌱 Soil N-Fixation Gain:</small>
                        <span class="text-xs text-secondary font-medium">${yr.soil_n_gain}</span>
                    </div>

                    <p class="text-xs text-secondary mb-3 lh-sm">${yr.agronomic_reason}</p>
                </div>

                <div class="border-top pt-2 mt-auto d-flex justify-content-between align-items-center">
                    <small class="text-secondary text-xs">Est. Net Profit:</small>
                    <strong class="text-emerald-700 dark:text-emerald-400 fs-6">₹${yr.net_revenue_est.toLocaleString()}</strong>
                </div>
            </div>
        </div>
        `;
    }).join('');
}

// Global helper to sync Tab 1 inputs to Rotation tab inputs
function syncSoilParametersToRotation(n, p, k, acres, crop) {
    if (n) { const el = document.getElementById('rotation-n-input'); if (el) el.value = n; }
    if (p) { const el = document.getElementById('rotation-p-input'); if (el) el.value = p; }
    if (k) { const el = document.getElementById('rotation-k-input'); if (el) el.value = k; }
    if (acres) { const el = document.getElementById('rotation-acres-input'); if (el) el.value = acres; }
    if (crop) { const el = document.getElementById('rotation-crop-select'); if (el) el.value = crop; }
    loadCropRotationPlan();
}

// ====================================================
// 2. 🏛️ GOVT SCHEMES & SUBSIDY SMART MATCHER
// ====================================================
async function loadGovernmentSchemes() {
    const acresEl = document.getElementById('rotation-acres-input');
    const acres = acresEl ? acresEl.value : 3.5;
    
    try {
        const response = await fetch(`/api/schemes/match?land_acres=${acres}&state=Andhra Pradesh`);
        const data = await response.json();

        if (data.status === 'success') {
            renderGovernmentSchemes(data.scheme_matches);
        }
    } catch (err) {
        console.error("Schemes match error:", err);
    }
}

function renderGovernmentSchemes(matches) {
    const totalImpactEl = document.getElementById('scheme-total-impact');
    if (totalImpactEl) totalImpactEl.innerText = `Total Benefit: ₹${matches.total_financial_impact_inr.toLocaleString()}`;

    const totalCountEl = document.getElementById('scheme-total-count');
    if (totalCountEl) totalCountEl.innerText = `${matches.total_matched_schemes} Schemes Matched`;

    const container = document.getElementById('government-schemes-list');
    if (!container) return;

    container.innerHTML = matches.schemes.map(sch => `
        <div class="glass-card p-4 mb-3 shadow-sm border-start border-4 ${sch.badge_color === 'success' ? 'border-emerald-500' : 'border-amber-500'}">
            <div class="row align-items-center">
                <div class="col-md-8 mb-2 mb-md-0">
                    <div class="d-flex align-items-center gap-2 mb-1">
                        <span class="badge bg-${sch.badge_color} text-white px-2.5 py-1 rounded-pill text-xs fw-bold">${sch.status} (${sch.eligibility_match}% Match)</span>
                        <span class="badge bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200 px-2 py-1 rounded-pill text-xs">${sch.category}</span>
                    </div>
                    <h5 class="fw-bold text-slate-800 dark:text-slate-100 fs-6 mb-1">${sch.name}</h5>
                    <p class="text-xs text-secondary mb-2">${sch.summary}</p>

                    <div class="d-flex gap-2 flex-wrap text-xs text-secondary">
                        <strong>📄 Docs Needed:</strong> ${sch.documents_required.join(', ')}
                    </div>
                </div>
                <div class="col-md-4 text-md-end border-start-md ps-md-4">
                    <small class="d-block text-secondary text-xs">Estimated Benefit Value:</small>
                    <h4 class="fw-extrabold text-emerald-700 dark:text-emerald-400 mb-2">${sch.benefit_type}</h4>
                    <a href="${sch.apply_url}" target="_blank" class="btn btn-emerald btn-sm rounded-pill px-3 text-xs fw-bold">
                        🔗 Apply on Govt Portal
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}
