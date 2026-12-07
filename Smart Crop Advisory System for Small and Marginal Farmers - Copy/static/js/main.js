/**
 * 🌿 Main Application Module
 * Navigation, User Authentication, Persistent Login, Multi-Farmer Profiles, Theme Toggle, Calculator.
 */

let currentUser = null;

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    checkAuthStatus();
    loadFarmerProfiles();

    // Set Kisan Sathi AI Chatbot as default active tab
    switchTab('#tab-chatbot');

    // Language Selector Listeners
    document.querySelectorAll('.lang-opt').forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = opt.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Theme Switcher Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }

    // Auth Form Listeners
    const loginForm = document.getElementById('login-form');
    if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);

    const regForm = document.getElementById('register-form');
    if (regForm) regForm.addEventListener('submit', handleRegisterSubmit);

    // Fertilizer Calculator Form
    const calcForm = document.getElementById('fertilizer-calc-form');
    if (calcForm) {
        calcForm.addEventListener('submit', handleFertilizerCalcSubmit);
    }

    // PDF Export Button
    const pdfBtn = document.getElementById('export-pdf-btn');
    if (pdfBtn) {
        pdfBtn.addEventListener('click', exportAdvisoryPDF);
    }

    // Universal Tab Switching Handlers
    document.querySelectorAll('.nav-pills-custom .nav-link, [data-bs-toggle="pill"]').forEach(tabBtn => {
        tabBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-bs-target');
            if (targetId) {
                switchTab(targetId);
            }
        });
    });
});

/**
 * 🔐 Authentication & Session Persistence Manager
 */
async function checkAuthStatus() {
    try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();

        if (data.status === 'success' && data.logged_in && data.user) {
            currentUser = data.user;
            localStorage.setItem('krishi_user', JSON.stringify(currentUser));
            updateAuthUI(true);
        } else {
            // Check local storage fallback
            const saved = localStorage.getItem('krishi_user');
            if (saved) {
                try {
                    currentUser = JSON.parse(saved);
                    updateAuthUI(true);
                } catch (e) {
                    updateAuthUI(false);
                }
            } else {
                updateAuthUI(false);
            }
        }
    } catch (err) {
        console.warn('Auth check warning:', err);
    }
}

function updateAuthUI(isLoggedIn) {
    const loginBtn = document.getElementById('nav-login-btn');
    const userWidget = document.getElementById('user-profile-widget');
    const userNameElem = document.getElementById('user-display-name');
    const userIdElem = document.getElementById('user-display-id');

    if (isLoggedIn && currentUser) {
        if (loginBtn) loginBtn.classList.add('d-none');
        if (userWidget) userWidget.classList.remove('d-none');
        if (userNameElem) userNameElem.innerText = currentUser.full_name || currentUser.user_id;
        if (userIdElem) userIdElem.innerText = currentUser.email || currentUser.user_id;
    } else {
        if (loginBtn) loginBtn.classList.remove('d-none');
        if (userWidget) userWidget.classList.add('d-none');
    }
}

async function handleLoginSubmit(e) {
    e.preventDefault();
    const userIdInput = document.getElementById('login-user-id').value.trim();
    const passwordInput = document.getElementById('login-password').value;

    if (!userIdInput || !passwordInput) return;

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: userIdInput, password: passwordInput })
        });
        const data = await res.json();

        if (data.status === 'success' && data.user) {
            currentUser = data.user;
            localStorage.setItem('krishi_user', JSON.stringify(currentUser));
            updateAuthUI(true);
            closeAuthModal();
            loadFarmerProfiles();
            showToast(`Welcome back, ${currentUser.full_name}! 👋`, 'info');
        } else {
            showToast(data.message || 'Login failed.', 'warning');
        }
    } catch (err) {
        console.error(err);
        showToast('Network error during login.', 'warning');
    }
}

async function handleRegisterSubmit(e) {
    e.preventDefault();
    const fullName = document.getElementById('reg-full-name').value.trim();
    const phone = document.getElementById('reg-phone') ? document.getElementById('reg-phone').value.trim() : '';
    const email = document.getElementById('reg-email') ? document.getElementById('reg-email').value.trim() : '';
    const userIdInput = email || fullName.toLowerCase().replace(/\s+/g, '_') + '_' + Math.floor(Math.random() * 1000);
    const passwordInput = document.getElementById('reg-password').value;
    const state = document.getElementById('reg-state') ? document.getElementById('reg-state').value.trim() : 'Andhra Pradesh';
    const district = document.getElementById('reg-district') ? document.getElementById('reg-district').value.trim() : '';
    const landAcres = document.getElementById('reg-land-acres') ? parseFloat(document.getElementById('reg-land-acres').value) || 3.5 : 3.5;
    const mainCrop = document.getElementById('reg-main-crop') ? document.getElementById('reg-main-crop').value : 'Rice / Paddy';
    const prefLang = document.getElementById('reg-pref-lang') ? document.getElementById('reg-pref-lang').value : 'en';

    if (!fullName || !passwordInput) return;

    try {
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                full_name: fullName,
                phone: phone,
                email: email,
                user_id: userIdInput,
                password: passwordInput,
                state: state || 'Andhra Pradesh',
                district: district || 'Guntur',
                land_size_acres: landAcres,
                main_crop: mainCrop,
                preferred_language: prefLang
            })
        });
        const data = await res.json();

        if (data.status === 'success' && data.user) {
            currentUser = data.user;
            localStorage.setItem('krishi_user', JSON.stringify(currentUser));
            updateAuthUI(true);
            closeAuthModal();
            loadFarmerProfiles();

            if (typeof setLanguage === 'function' && prefLang) {
                setLanguage(prefLang);
            }

            showToast(`Account registered successfully! Welcome, ${currentUser.full_name}! 🎉`, 'info');
        } else {
            showToast(data.message || 'Registration failed.', 'warning');
        }
    } catch (err) {
        console.error(err);
        showToast('Network error during registration.', 'warning');
    }
}

function getSavedDeviceGoogleAccounts() {
    try {
        const saved = localStorage.getItem('krishi_saved_google_accounts');
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch (e) {
        console.error('Saved accounts parse error:', e);
    }
    return [
        { email: 'ramesh.farmer@gmail.com', name: 'Ramesh Reddy', type: 'Sample', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh' },
        { email: 'sunita.krishi@gmail.com', name: 'Sunita Devi', type: 'Sample', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sunita' },
        { email: 'google_farmer@gmail.com', name: 'Google Kisan User', type: 'Sample', avatar: 'https://lh3.googleusercontent.com/a/default-user' }
    ];
}

function saveGoogleAccountToDevice(email, name) {
    if (!email || !email.includes('@')) return;
    try {
        let accounts = getSavedDeviceGoogleAccounts();
        accounts = accounts.filter(a => a.email.toLowerCase() !== email.toLowerCase());
        const cleanName = name || email.split('@')[0];
        const avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanName)}`;
        accounts.unshift({
            email: email.trim(),
            name: cleanName,
            avatar: avatar,
            type: 'Device Account',
            timestamp: Date.now()
        });
        localStorage.setItem('krishi_saved_google_accounts', JSON.stringify(accounts));
    } catch (e) {
        console.error('Save google account error:', e);
    }
}

function removeSavedGoogleAccount(email) {
    try {
        let accounts = getSavedDeviceGoogleAccounts();
        accounts = accounts.filter(a => a.email.toLowerCase() !== email.toLowerCase());
        localStorage.setItem('krishi_saved_google_accounts', JSON.stringify(accounts));
        renderGoogleAccountsList();
        showToast(`Removed ${email} from saved device accounts.`, 'info');
    } catch (e) {
        console.error(e);
    }
}

function renderGoogleAccountsList() {
    const container = document.getElementById('google-accounts-list-container');
    if (!container) return;

    const accounts = getSavedDeviceGoogleAccounts();
    container.innerHTML = '';

    accounts.forEach(acc => {
        const isDevice = acc.type === 'Device Account';
        const avatar = acc.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(acc.name)}`;
        const html = `
            <div class="list-group-item list-group-item-action py-2 px-3 border-bottom d-flex align-items-center gap-3 rounded-3 mb-1 bg-white hover-bg-emerald-light">
                <img src="${avatar}" class="rounded-circle border" width="38" height="38" alt="Avatar" onclick="selectGoogleAccount('${acc.email}', '${acc.name}', '${avatar}')" style="cursor:pointer;">
                <div class="flex-grow-1 text-start overflow-hidden" onclick="selectGoogleAccount('${acc.email}', '${acc.name}', '${avatar}')" style="cursor:pointer;">
                    <div class="fw-bold text-dark text-truncate text-sm" style="font-size:0.92rem;">${acc.name}</div>
                    <div class="text-muted text-xs text-truncate">${acc.email}</div>
                </div>
                <span class="badge ${isDevice ? 'bg-emerald-100 text-emerald-800' : 'bg-light text-secondary'} rounded-pill text-xs px-2 py-1">
                    ${isDevice ? '💻 Laptop' : 'Sample'}
                </span>
                ${isDevice ? `<button type="button" class="btn btn-sm text-danger p-0 border-0 ms-1" onclick="event.stopPropagation(); removeSavedGoogleAccount('${acc.email}')" title="Remove account"><i class="fas fa-trash-alt text-xs"></i></button>` : ''}
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function openGoogleAccountModal() {
    closeAuthModal();
    renderGoogleAccountsList();
    const modalElem = document.getElementById('googleAccountModal');
    if (modalElem) {
        const modal = new bootstrap.Modal(modalElem);
        modal.show();
    }
}

function closeGoogleAccountModal() {
    const modalElem = document.getElementById('googleAccountModal');
    if (modalElem) {
        const modal = bootstrap.Modal.getInstance(modalElem);
        if (modal) modal.hide();
    }
}

function promptGoogleEmail() {
    const userEmail = prompt("Enter your Google / Gmail email address from your laptop:", "");
    if (userEmail && userEmail.includes('@')) {
        const userName = userEmail.split('@')[0].replace(/[\._-]/g, ' ');
        const cleanName = userName.charAt(0).toUpperCase() + userName.slice(1);
        selectGoogleAccount(userEmail.trim(), cleanName, `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanName)}`);
    } else if (userEmail) {
        showToast("Please enter a valid Google email address.", "warning");
    }
}

function selectGoogleAccount(email, name, avatar) {
    saveGoogleAccountToDevice(email, name);
    closeGoogleAccountModal();
    handleGoogleSignIn(email, name, avatar);
}

function submitCustomGoogleAccount() {
    const emailInput = document.getElementById('custom-google-email');
    const nameInput = document.getElementById('custom-google-name');
    const email = emailInput ? emailInput.value.trim() : '';
    let name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '';
    
    if (!email || !email.includes('@')) {
        showToast('Please enter a valid Google Email address from your system.', 'warning');
        return;
    }
    if (!name) {
        name = email.split('@')[0].replace(/[\._-]/g, ' ');
        name = name.charAt(0).toUpperCase() + name.slice(1);
    }
    const avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`;
    selectGoogleAccount(email, name, avatar);
}

async function handleGoogleSignIn(email = 'google_farmer@gmail.com', name = 'Google Kisan User', avatar = 'https://lh3.googleusercontent.com/a/default-user') {
    saveGoogleAccountToDevice(email, name);
    const googleUser = {
        email: email,
        google_id: 'google_uid_' + Date.now(),
        name: name,
        avatar_url: avatar
    };

    try {
        const res = await fetch('/api/auth/google', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(googleUser)
        });
        const data = await res.json();

        if (data.status === 'success' && data.user) {
            currentUser = data.user;
            localStorage.setItem('krishi_user', JSON.stringify(currentUser));
            updateAuthUI(true);
            closeAuthModal();
            closeGoogleAccountModal();
            loadFarmerProfiles();
            showToast(`Google Sign-In successful! Signed in as ${currentUser.email} (${currentUser.full_name}) 🌐`, 'info');
        } else {
            showToast(data.message || 'Google Sign-In failed.', 'warning');
        }
    } catch (err) {
        console.error(err);
        showToast('Network error during Google sign-in.', 'warning');
    }
}

async function logoutUser() {
    try {
        await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {}
    currentUser = null;
    localStorage.removeItem('krishi_user');
    updateAuthUI(false);
    showToast('Logged out successfully.', 'info');
}

function openAuthModal(tab = 'login') {
    const modalElem = document.getElementById('authModal');
    if (!modalElem) return;

    // Reset any inline display styles on auth tab panes
    document.querySelectorAll('#authTabContent .tab-pane').forEach(pane => {
        pane.style.display = '';
    });

    if (tab === 'register') {
        const regTab = document.getElementById('register-tab-btn');
        if (regTab) {
            const bsTab = new bootstrap.Tab(regTab);
            bsTab.show();
        }
    } else {
        const loginTab = document.getElementById('login-tab-btn');
        if (loginTab) {
            const bsTab = new bootstrap.Tab(loginTab);
            bsTab.show();
        }
    }

    const modal = new bootstrap.Modal(modalElem);
    modal.show();
}

function closeAuthModal() {
    const modalElem = document.getElementById('authModal');
    if (modalElem) {
        const modal = bootstrap.Modal.getInstance(modalElem);
        if (modal) modal.hide();
    }
}

async function showAccountCredentials() {
    const modalElem = document.getElementById('credentialsModal');
    if (!modalElem) return;

    const activeBox = document.getElementById('active-credentials-content');
    const demoList = document.getElementById('demo-credentials-list');

    try {
        const headers = {};
        if (currentUser && currentUser.user_id) headers['X-User-Id'] = currentUser.user_id;

        const res = await fetch('/api/auth/credentials', { headers });
        const data = await res.json();

        if (data.status === 'success') {
            if (data.logged_in && data.current_credentials) {
                const u = data.current_credentials;
                activeBox.innerHTML = `
                    <div class="row g-3">
                        <div class="col-sm-6">
                            <small class="text-secondary d-block">Full Name / Farmer Name:</small>
                            <strong class="text-emerald-700 dark:text-emerald-300 fs-6">${u.full_name || 'N/A'}</strong>
                        </div>
                        <div class="col-sm-6">
                            <small class="text-secondary d-block">User ID / Username:</small>
                            <span class="badge bg-emerald-600 text-white font-mono fs-6">${u.user_id}</span>
                        </div>
                        <div class="col-sm-6">
                            <small class="text-secondary d-block">Email Address:</small>
                            <strong class="text-slate-700 dark:text-slate-300">${u.email || 'None registered'}</strong>
                        </div>
                        <div class="col-sm-6">
                            <small class="text-secondary d-block">Auth Provider:</small>
                            <span class="badge bg-info text-dark uppercase">${u.auth_provider || 'local'}</span>
                        </div>
                    </div>
                `;
            } else {
                activeBox.innerHTML = `
                    <div class="alert alert-warning mb-0 py-2 text-xs fw-semibold">
                        <i class="fas fa-exclamation-triangle me-1"></i> You are currently using Guest Mode (Default Session). Please Sign In or Create an Account below to save your crop data.
                    </div>
                `;
            }

            if (data.demo_accounts && data.demo_accounts.length > 0) {
                demoList.innerHTML = '';
                data.demo_accounts.forEach(acc => {
                    const rowHtml = `
                        <tr>
                            <td class="fw-bold">${acc.name}</td>
                            <td><code>${acc.user_id}</code></td>
                            <td>${acc.email}</td>
                            <td><span class="badge bg-light text-dark border font-mono">${acc.demo_password}</span></td>
                            <td class="text-end">
                                <button class="btn btn-sm btn-outline-emerald rounded-pill px-3 py-1 fw-bold text-xs" onclick="quickLogin('${acc.user_id}', '${acc.demo_password}')">
                                    <i class="fas fa-bolt me-1"></i> Quick Sign In
                                </button>
                            </td>
                        </tr>
                    `;
                    demoList.insertAdjacentHTML('beforeend', rowHtml);
                });
            }
        }
    } catch (err) {
        console.error('Credentials fetch error:', err);
    }

    const modal = new bootstrap.Modal(modalElem);
    modal.show();
}

async function quickLogin(userId, password) {
    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: userId, password: password })
        });
        const data = await res.json();

        if (data.status === 'success' && data.user) {
            currentUser = data.user;
            localStorage.setItem('krishi_user', JSON.stringify(currentUser));
            updateAuthUI(true);

            // Hide credentials modal if open
            const credModalElem = document.getElementById('credentialsModal');
            if (credModalElem) {
                const credModal = bootstrap.Modal.getInstance(credModalElem);
                if (credModal) credModal.hide();
            }

            loadFarmerProfiles();
            showToast(`Signed in as ${currentUser.full_name}! 🎉`, 'info');
        } else {
            showToast(data.message || 'Quick login failed.', 'warning');
        }
    } catch (err) {
        console.error(err);
    }
}

/**
 * Multi-Farmer Profile Manager
 */
async function loadFarmerProfiles() {
    try {
        const headers = {};
        if (currentUser && currentUser.user_id) {
            headers['X-User-Id'] = currentUser.user_id;
        }

        const res = await fetch('/api/farmer-profiles', { headers });
        const data = await res.json();
        if (data.status === 'success' && data.profiles) {
            renderFarmerProfileDropdown(data.profiles, data.active_profile);
        }
    } catch (err) {
        console.error('Farmer profiles load error:', err);
    }
}

function renderFarmerProfileDropdown(profiles, activeProfile) {
    const listElem = document.getElementById('farmer-profiles-menu');
    if (!listElem) return;

    listElem.innerHTML = '';

    if (activeProfile) {
        document.getElementById('profile-name-badge').innerText = activeProfile.name;
        document.getElementById('profile-location-badge').innerText = `${activeProfile.location} (${activeProfile.land_size_acres} Acres)`;
        if (typeof setLanguage === 'function' && activeProfile.preferred_language) {
            setLanguage(activeProfile.preferred_language);
        }
    }

    profiles.forEach(p => {
        const isActive = activeProfile && activeProfile.id === p.id;
        const itemHtml = `
            <li>
                <a class="dropdown-item px-3 py-2 ${isActive ? 'active bg-emerald-600 text-white' : ''}" href="#" onclick="switchFarmerProfile(${p.id})">
                    <div class="fw-bold">${p.name} ${isActive ? '✓' : ''}</div>
                    <small class="d-block ${isActive ? 'text-white-50' : 'text-secondary'}">${p.location} • ${p.land_size_acres} Acres</small>
                </a>
            </li>
        `;
        listElem.insertAdjacentHTML('beforeend', itemHtml);
    });
}

async function switchFarmerProfile(profileId) {
    try {
        const headers = { 'Content-Type': 'application/json' };
        if (currentUser && currentUser.user_id) headers['X-User-Id'] = currentUser.user_id;

        const res = await fetch('/api/farmer-profiles/switch', {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ profile_id: profileId })
        });
        const data = await res.json();
        if (data.status === 'success' && data.active_profile) {
            loadFarmerProfiles();
            const landInput = document.getElementById('land-area');
            if (landInput) landInput.value = data.active_profile.land_size_acres;
        }
    } catch (err) {
        console.error(err);
    }
}

/**
 * Pure JS Universal Tab Switcher
 */
function switchTab(targetId) {
    if (!targetId) return;

    // 1. Remove active state from all tab buttons
    document.querySelectorAll('.nav-pills-custom .nav-link, [data-bs-toggle="pill"]').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-bs-target') === targetId) {
            btn.classList.add('active');
        }
    });

    // 2. Hide all main tab pane containers
    document.querySelectorAll('#mainTabContent > .tab-pane').forEach(pane => {
        pane.classList.remove('show', 'active');
        pane.style.display = 'none';
    });

    // 3. Show target pane container
    const targetPane = document.querySelector(targetId);
    if (targetPane) {
        targetPane.style.display = 'block';
        targetPane.classList.add('active', 'show');
        
        if (targetId === '#tab-market' && typeof fetchMarketData === 'function') {
            fetchMarketData();
        } else if (targetId === '#tab-weather' && typeof fetchWeatherData === 'function') {
            fetchWeatherData();
        }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initTheme() {
    const savedTheme = localStorage.getItem('krishi_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('krishi_theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    if (theme === 'dark') {
        btn.innerHTML = '<i class="fas fa-sun text-amber-400"></i>';
        btn.title = "Switch to Light Mode";
    } else {
        btn.innerHTML = '<i class="fas fa-moon text-slate-600"></i>';
        btn.title = "Switch to Dark Mode";
    }
}

async function calculateFertilizerRequirement(e) {
    if (e && e.preventDefault) e.preventDefault();

    const cropElem = document.getElementById('calc-crop') || document.getElementById('calc-crop-select');
    const acresElem = document.getElementById('calc-acres') || document.getElementById('calc-acres-input');

    const crop = cropElem ? cropElem.value : 'cotton';
    const acres = acresElem ? (parseFloat(acresElem.value) || 1.0) : 1.0;

    try {
        const res = await fetch('/api/calculator', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ crop, acres })
        });
        const data = await res.json();

        if (data.status === 'success' && data.fertilizer_dosage_kg) {
            const dosage = data.fertilizer_dosage_kg;

            const ureaBags = Math.ceil(dosage.urea / 45);
            const dapBags = Math.ceil(dosage.dap / 50);
            const mopBags = Math.ceil(dosage.mop / 50);

            const ureaElem = document.getElementById('res-urea-bags');
            const dapElem = document.getElementById('res-dap-bags');
            const mopElem = document.getElementById('res-mop-bags');
            const zincElem = document.getElementById('res-zinc-kg');
            const boxElem = document.getElementById('calc-results-box');

            if (ureaElem) ureaElem.innerText = `${ureaBags} Bags (${Math.round(dosage.urea)} kg)`;
            if (dapElem) dapElem.innerText = `${dapBags} Bags (${Math.round(dosage.dap)} kg)`;
            if (mopElem) mopElem.innerText = `${mopBags} Bags (${Math.round(dosage.mop)} kg)`;
            if (zincElem) zincElem.innerText = `${Math.round(dosage.zinc)} kg`;

            if (boxElem) {
                boxElem.classList.remove('d-none');
                boxElem.scrollIntoView({ behavior: 'smooth' });
            }

            if (typeof showToast === 'function') {
                showToast(`🧮 Fertilizer dosage calculated for ${acres} Acre(s) of ${crop.toUpperCase()}!`, 'info');
            }
        }
    } catch (err) {
        console.error('Fertilizer calculation error:', err);
        // Fallback offline calculation if backend API unavailable
        const ureaKg = Math.round(120 * acres);
        const dapKg = Math.round(50 * acres);
        const mopKg = Math.round(35 * acres);
        const zincKg = Math.round(10 * acres);

        const ureaElem = document.getElementById('res-urea-bags');
        const dapElem = document.getElementById('res-dap-bags');
        const mopElem = document.getElementById('res-mop-bags');
        const zincElem = document.getElementById('res-zinc-kg');
        const boxElem = document.getElementById('calc-results-box');

        if (ureaElem) ureaElem.innerText = `${Math.ceil(ureaKg / 45)} Bags (${ureaKg} kg)`;
        if (dapElem) dapElem.innerText = `${Math.ceil(dapKg / 50)} Bags (${dapKg} kg)`;
        if (mopElem) mopElem.innerText = `${Math.ceil(mopKg / 50)} Bags (${mopKg} kg)`;
        if (zincElem) zincElem.innerText = `${zincKg} kg`;
        if (boxElem) {
            boxElem.classList.remove('d-none');
            boxElem.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

async function handleFertilizerCalcSubmit(e) {
    return calculateFertilizerRequirement(e);
}

function exportAdvisoryPDF() {
    window.print();
}

/**
 * Automatic Geolocation Detection Service
 */
async function detectUserLocation(silent = false) {
    const locBtns = document.querySelectorAll('.detect-location-btn');
    locBtns.forEach(b => {
        b.disabled = true;
        b.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Detecting...';
    });

    const sendCoordsToBackend = async (lat, lon) => {
        try {
            const headers = { 'Content-Type': 'application/json' };
            if (currentUser && currentUser.user_id) headers['X-User-Id'] = currentUser.user_id;

            const res = await fetch('/api/detect-location', {
                method: 'POST',
                headers: headers,
                body: JSON.stringify({ lat: lat, lon: lon })
            });
            const data = await res.json();
            if (data.status === 'success') {
                const locBadge = document.getElementById('profile-location-badge');
                if (locBadge) {
                    const pAcres = data.active_profile ? data.active_profile.land_size_acres : 3.5;
                    locBadge.innerText = `${data.location} (${pAcres} Acres)`;
                }

                if (typeof fetchWeatherData === 'function') {
                    fetchWeatherData(data.location, data.latitude, data.longitude);
                }
                if (typeof fetchMarketData === 'function') {
                    fetchMarketData();
                }

                if (!silent) {
                    showToast(`📍 Location Auto-Detected: ${data.location} (${data.latitude.toFixed(4)}° N, ${data.longitude.toFixed(4)}° E). All crop advisories updated!`, 'info');
                }
            }
        } catch (err) {
            console.error('Location sync error:', err);
        } finally {
            locBtns.forEach(b => {
                b.disabled = false;
                b.innerHTML = '📍 Auto Detect Location';
            });
        }
    };

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                sendCoordsToBackend(pos.coords.latitude, pos.coords.longitude);
            },
            (err) => {
                console.warn('Browser geolocation declined, using IP fallback:', err.message);
                sendCoordsToBackend(null, null);
            },
            { timeout: 8000, enableHighAccuracy: true }
        );
    } else {
        sendCoordsToBackend(null, null);
    }
}
