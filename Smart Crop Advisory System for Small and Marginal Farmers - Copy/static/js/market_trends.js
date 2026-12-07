/**
 * 📈 Market Trends Module
 * APMC mandi price tracking, price comparison, trend chart & sell/hold recommendations.
 */

let marketChartInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    fetchMarketData();

    const searchInput = document.getElementById('market-search-input');
    const stateFilter = document.getElementById('market-state-filter');

    if (searchInput) searchInput.addEventListener('input', fetchMarketData);
    if (stateFilter) stateFilter.addEventListener('change', fetchMarketData);

    const alertForm = document.getElementById('price-alert-form');
    if (alertForm) alertForm.addEventListener('submit', handleSavePriceAlert);
});

async function fetchMarketData() {
    const cropSearch = document.getElementById('market-search-input')?.value || 'ALL';
    const stateFilterSelect = document.getElementById('market-state-filter');
    const stateFilter = stateFilterSelect?.value || 'ALL';

    try {
        const res = await fetch(`/api/market-trends?crop=${encodeURIComponent(cropSearch)}&state=${encodeURIComponent(stateFilter)}`);
        const data = await res.json();

        if (data.status === 'success' && data.data) {
            // Dynamically populate state filter dropdown if only default options exist
            if (stateFilterSelect && data.data.all_states && stateFilterSelect.options.length <= 6) {
                const currentVal = stateFilterSelect.value;
                stateFilterSelect.innerHTML = '<option value="ALL" selected>All 28+ States & UTs</option>';
                data.data.all_states.forEach(st => {
                    const opt = document.createElement('option');
                    opt.value = st;
                    opt.textContent = st;
                    if (st === currentVal) opt.selected = true;
                    stateFilterSelect.appendChild(opt);
                });
            }

            renderMandiTable(data.data.mandi_prices);
            renderMarketChart(data.data.historical_chart);
            renderMarketSummary(data.data.market_summary);
        }
    } catch (err) {
        console.error('Market data fetch error:', err);
    }
}

function renderMandiTable(items) {
    const tbody = document.getElementById('mandi-prices-tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (!items || items.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4 text-secondary">No mandi commodity prices found matching your filter.</td></tr>';
        return;
    }

    items.forEach(item => {
        const isUp = item.price_change_pct >= 0;
        const trendBadge = isUp 
            ? `<span class="text-emerald-600 font-semibold"><i class="fas fa-arrow-up me-1"></i>+${item.price_change_pct}%</span>`
            : `<span class="text-red-500 font-semibold"><i class="fas fa-arrow-down me-1"></i>${item.price_change_pct}%</span>`;

        let recBadge = '';
        if (item.recommendation.includes('HOLD')) {
            recBadge = '<span class="badge bg-amber-500 text-white px-3 py-1 rounded-pill"><i class="fas fa-hand me-1"></i> HOLD</span>';
        } else if (item.recommendation.includes('SELL')) {
            recBadge = '<span class="badge bg-emerald-600 text-white px-3 py-1 rounded-pill"><i class="fas fa-sack-dollar me-1"></i> SELL</span>';
        }

        const tr = `
            <tr class="align-middle">
                <td>
                    <strong class="d-block text-emerald-800 dark:text-emerald-400">${item.crop}</strong>
                    <small class="text-secondary">${item.variety}</small>
                </td>
                <td>
                    <span class="fw-semibold">${item.mandi}</span>
                    <small class="d-block text-secondary">${item.state}</small>
                </td>
                <td class="fw-bold text-slate-700 dark:text-slate-200">₹ ${item.min_price}</td>
                <td class="fw-bold text-slate-700 dark:text-slate-200">₹ ${item.max_price}</td>
                <td class="fw-bold text-emerald-600 fs-6">₹ ${item.modal_price}</td>
                <td>${trendBadge}</td>
                <td>
                    ${recBadge}
                    <button class="btn btn-sm btn-outline-success ms-2 rounded-circle" title="Set Alert" onclick="openAlertModal('${item.crop}', ${item.modal_price})">
                        <i class="fas fa-bell"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.insertAdjacentHTML('beforeend', tr);
    });
}

function renderMarketChart(chartData) {
    const ctx = document.getElementById('marketTrendChart');
    if (!ctx || !chartData) return;

    if (marketChartInstance) {
        marketChartInstance.destroy();
    }

    marketChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: chartData.labels,
            datasets: chartData.datasets.map(ds => ({
                label: ds.label,
                data: ds.data,
                borderColor: ds.color,
                backgroundColor: ds.color + '22',
                fill: true,
                tension: 0.35,
                borderWidth: 3,
                pointRadius: 4
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top' },
                tooltip: { mode: 'index', intersect: false }
            },
            scales: {
                y: { title: { display: true, text: 'Modal Price (₹ / Qtl)' } }
            }
        }
    });
}

function renderMarketSummary(summary) {
    if (!summary) return;
    document.getElementById('summary-mandis-count').innerText = summary.total_mandis_monitored || 142;
    document.getElementById('summary-top-gainer').innerText = summary.top_gainer || 'Tomato (+4.5%)';
    document.getElementById('summary-sentiment').innerText = summary.overall_sentiment || 'Bullish';
}

function openAlertModal(cropName, currentPrice) {
    document.getElementById('alert-crop-name').value = cropName;
    document.getElementById('alert-target-price').value = Math.round(currentPrice * 1.05);
    const modal = new bootstrap.Modal(document.getElementById('priceAlertModal'));
    modal.show();
}

async function handleSavePriceAlert(e) {
    e.preventDefault();
    const cropName = document.getElementById('alert-crop-name').value;
    const targetPrice = document.getElementById('alert-target-price').value;

    try {
        const res = await fetch('/api/price-alert', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ crop_name: cropName, target_price: targetPrice })
        });
        const data = await res.json();
        if (data.status === 'success') {
            if (typeof showToast === 'function') {
                showToast(`🔔 Price alert created for ${cropName} at ₹${targetPrice}/Qtl!`, 'info');
            } else {
                console.log(`Price alert created for ${cropName} at ₹${targetPrice}/Qtl`);
            }
            const modal = bootstrap.Modal.getInstance(document.getElementById('priceAlertModal'));
            if (modal) modal.hide();
        }
    } catch (err) {
        console.error(err);
    }
}
