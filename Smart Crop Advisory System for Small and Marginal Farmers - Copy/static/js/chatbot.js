/**
 * 🤖 Kisan Sathi Voice AI Chatbot Module
 * Advanced Web Speech API STT (Voice Input), Clean Speech Synthesis TTS (Voice Output),
 * Telugu & Tamil Support, Auto-Read Mode, History Persistence, and Interactive Controls.
 */

let recognition = null;
let isListening = false;
let currentUtterance = null;

document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-input-form');
    const micBtn = document.getElementById('mic-voice-btn');
    const stopTtsBtn = document.getElementById('stop-tts-btn');
    const clearChatBtn = document.getElementById('clear-chat-btn');
    const chatMessagesBox = document.getElementById('chat-messages-box');

    if (chatForm) {
        chatForm.addEventListener('submit', handleChatSubmit);
    }

    if (micBtn) {
        micBtn.addEventListener('click', toggleVoiceRecognition);
    }

    if (stopTtsBtn) {
        stopTtsBtn.addEventListener('click', stopSpeaking);
    }

    if (clearChatBtn) {
        clearChatBtn.addEventListener('click', clearChatHistory);
    }

    // Chat & Voice Language Select listener
    const chatLangSelect = document.getElementById('chat-lang-select');
    if (chatLangSelect) {
        chatLangSelect.addEventListener('change', (e) => {
            const selectedLang = e.target.value;
            if (typeof setLanguage === 'function') {
                setLanguage(selectedLang);
            } else {
                currentLang = selectedLang;
            }
        });
    }

    // Delegated click handler for Speech & Copy buttons inside chat bubbles
    if (chatMessagesBox) {
        chatMessagesBox.addEventListener('click', (e) => {
            const speakBtn = e.target.closest('.btn-speak-voice');
            if (speakBtn) {
                const bubble = speakBtn.closest('.chat-bubble');
                if (bubble) {
                    const textElem = bubble.querySelector('.bubble-text');
                    if (textElem) speakText(textElem.innerText || textElem.textContent);
                }
            }

            const copyBtn = e.target.closest('.btn-copy-text');
            if (copyBtn) {
                const bubble = copyBtn.closest('.chat-bubble');
                if (bubble) {
                    const textElem = bubble.querySelector('.bubble-text');
                    if (textElem) {
                        navigator.clipboard.writeText(textElem.innerText || textElem.textContent);
                        const originalHtml = copyBtn.innerHTML;
                        copyBtn.innerHTML = '<i class="fas fa-check text-emerald-600 me-1"></i> Copied!';
                        setTimeout(() => { copyBtn.innerHTML = originalHtml; }, 2000);
                    }
                }
            }
        });
    }

    initSpeechRecognition();
    loadChatHistory();
});

function getChatLanguage() {
    const chatLangSelect = document.getElementById('chat-lang-select');
    if (chatLangSelect && chatLangSelect.value) {
        return chatLangSelect.value;
    }
    return typeof currentLang !== 'undefined' ? currentLang : 'en';
}

function initSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRec();
        recognition.continuous = false;
        recognition.interimResults = true;

        recognition.onstart = () => {
            isListening = true;
            updateMicUI(true);
        };

        recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }

            const input = document.getElementById('chat-input');
            if (input) {
                if (finalTranscript) {
                    input.value = finalTranscript;
                    sendChatMessage(finalTranscript, true);
                    stopListening();
                } else if (interimTranscript) {
                    input.value = interimTranscript;
                }
            }
        };

        recognition.onerror = (err) => {
            console.warn('Speech recognition error event:', err.error);
            stopListening();

            let msg = 'Voice microphone error.';
            if (err.error === 'not-allowed' || err.error === 'permission-denied') {
                msg = 'Microphone access was denied. Please allow microphone permissions in your browser.';
            } else if (err.error === 'no-speech') {
                msg = 'No voice speech was detected. Please click Speak and try again.';
            }
            showToast(msg, 'warning');
        };

        recognition.onend = () => {
            stopListening();
        };
    }
}

function toggleVoiceRecognition() {
    if (!recognition) {
        alert('Voice input is not supported in your browser. Please use Chrome or Edge.');
        return;
    }

    if (isListening) {
        stopListening();
    } else {
        startListening();
    }
}

function startListening() {
    if (!recognition) return;
    stopSpeaking();

    const lang = getChatLanguage();
    if (lang === 'hi') recognition.lang = 'hi-IN';
    else if (lang === 'ta') recognition.lang = 'ta-IN';
    else if (lang === 'te') recognition.lang = 'te-IN';
    else if (lang === 'ka') recognition.lang = 'kn-IN';
    else recognition.lang = 'en-IN';

    try {
        recognition.start();
    } catch (e) {
        console.error('Failed to start speech recognition:', e);
        stopListening();
    }
}

function stopListening() {
    isListening = false;
    updateMicUI(false);

    if (recognition) {
        try { recognition.stop(); } catch (e) {}
    }
}

function updateMicUI(listening) {
    const micBtn = document.getElementById('mic-voice-btn');
    const statusText = document.getElementById('voice-status-text');
    const waveBox = document.getElementById('mic-wave-box');

    if (micBtn) {
        if (listening) {
            micBtn.classList.remove('btn-outline-emerald');
            micBtn.classList.add('btn-danger', 'animate-pulse');
        } else {
            micBtn.classList.remove('btn-danger', 'animate-pulse');
            micBtn.classList.add('btn-outline-emerald');
        }
    }

    if (statusText) {
        if (listening) statusText.classList.remove('d-none');
        else statusText.classList.add('d-none');
    }

    if (waveBox) {
        if (listening) {
            waveBox.classList.remove('d-none');
            waveBox.classList.add('d-flex');
        } else {
            waveBox.classList.add('d-none');
            waveBox.classList.remove('d-flex');
        }
    }
}

function handleChatSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    input.value = '';
    sendChatMessage(msg, false);
}

function sendQuickPrompt(promptText) {
    if (typeof switchTab === 'function') {
        switchTab('#tab-chatbot');
    }
    const input = document.getElementById('chat-input');
    if (input) input.value = promptText;
    sendChatMessage(promptText, false);
}

async function sendChatMessage(message, wasVoiceInput = false) {
    appendChatBubble(message, 'user');

    const typingId = 'typing-' + Date.now();
    appendTypingBubble(typingId);

    const lang = getChatLanguage();

    const headers = { 'Content-Type': 'application/json' };
    if (typeof currentUser !== 'undefined' && currentUser && currentUser.user_id) {
        headers['X-User-Id'] = currentUser.user_id;
    }

    try {
        const res = await fetch('/api/chatbot', {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ message: message, language: lang })
        });
        const data = await res.json();

        const typingElem = document.getElementById(typingId);
        if (typingElem) typingElem.remove();

        if (data.status === 'success' && data.reply) {
            appendChatBubble(data.reply.answer, 'ai', data.reply.source);

            const autoSpeakToggle = document.getElementById('auto-speak-toggle');
            if (wasVoiceInput || (autoSpeakToggle && autoSpeakToggle.checked)) {
                speakText(data.reply.answer);
            }
        } else {
            const fallbackMsg = getOfflineAgronomistReply(message, lang);
            appendChatBubble(fallbackMsg, 'ai', 'Kisan Sathi Local Agronomist');
        }

    } catch (err) {
        console.error('Chat API network warning:', err);
        const typingElem = document.getElementById(typingId);
        if (typingElem) typingElem.remove();

        const fallbackMsg = getOfflineAgronomistReply(message, lang);
        appendChatBubble(fallbackMsg, 'ai', 'Kisan Sathi Advisory (Offline)');
    }
}

function getOfflineAgronomistReply(query, lang) {
    const q = query.toLowerCase();

    if (lang === 'te') {
        if (q.includes('వరి') || q.includes('అగ్గి')) {
            return "🌾 **వరి పంట సలహా:** అగ్గి తెగులు నివారణకు ట్రైసైక్లజోల్ 0.6 గ్రా/లీటర్ నీటికి కలిపి పిచికారీ చేయండి. యूरियाను 3 దఫాలుగా వేయండి.";
        } else if (q.includes('పత్తి') || q.includes('పురుగు')) {
            return "☁️ **పత్తి పంట సలహా:** గులాబీ రంగు పురుగు నివారణకు ఎకరాకు 4-5 ఫెరమోన్ ఉటకలు (Pheromone Traps) అమర్చండి.";
        } else if (q.includes('మిరప') || q.includes('తామర')) {
            return "🌶️ **మిరప పంట సలహా:** తామర పురుగు నివారణకు ఇమిడాక్లోప్రిడ్ లేదా వేప నూనె 5ml/L పిచికారీ చేయండి.";
        } else {
            return "🌱 **కిసాన్ సాథీ సలహా:** సమతుల్య NPK ఎరువులు వాడండి. ఉదయాన్నే లేదా సాయంత్రం బిందు సేద్యం ద్వారా నీరు అందించండి.";
        }
    } else if (lang === 'ta') {
        if (q.includes('நெல்') || q.includes('நோய்')) {
            return "🌾 **நெல் பயிர் ஆலோசனை:** குலை நோயைக் கட்டுப்படுத்த சூடோமோனாஸ் அல்லது ட்ரைசைக்ளசோல் பயன்படுத்தவும்.";
        } else if (q.includes('தக்காளி') || q.includes('பாசனம்')) {
            return "🍅 **தக்காளி ஆலோசனை:** சொட்டு நீர் பாசனம் சிறந்தது. இலை சுருள் நோயைக் கட்டுப்படுத்த வேப்ப எண்ணெய் தெளிக்கவும்.";
        } else {
            return "🌱 **கிசான் சாதி ஆலோசனை:** NPK 4:2:1 விகிதத்தில் உரங்களை இடவும். காலை அல்லது மாலையில் நீர் பாய்ச்சவும்.";
        }
    } else {
        if (q.includes('tomato') || q.includes('टमाटर')) {
            return "🍅 **Tomato Advisory:** Prefers loamy soil (pH 6.0-7.0) with drip irrigation. Prevent Late Blight with Mancozeb spray (2.5g/L).";
        } else if (q.includes('rice') || q.includes('paddy') || q.includes('धान')) {
            return "🌾 **Paddy/Rice Advisory:** Maintain puddle standing water during tillering. Apply split Nitrogen doses and spray Tricyclazole for Rice Blast.";
        } else if (q.includes('cotton') || q.includes('कपास')) {
            return "☁️ **Cotton Advisory:** Deep black soil. Install Pheromone traps for Pink Bollworm control.";
        } else {
            return "🌿 **Kisan Sathi Agronomist Advice:** Ensure NPK 4:2:1 balanced fertilizations, monitor soil moisture before irrigation, and check under leaf surfaces for early pest detection.";
        }
    }
}

function appendChatBubble(text, sender, source = null) {
    const chatBox = document.getElementById('chat-messages-box');
    if (!chatBox) return;

    const isUser = sender === 'user';
    const bubbleClass = isUser ? 'chat-bubble-user ms-auto bg-emerald-600 text-white' : 'chat-bubble-ai me-auto bg-white dark:bg-slate-800 border border-emerald-100 dark:border-slate-700';
    const icon = isUser ? 'fa-user' : 'fa-robot';

    const formattedText = text
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/^• (.*$)/gim, '• <strong>$1</strong>')
        .replace(/\n/g, '<br>');

    const bubbleHtml = `
        <div class="chat-bubble ${bubbleClass} p-3 rounded-3 mb-3 shadow-sm" style="max-width: 85%;">
            <div class="d-flex align-items-center justify-content-between mb-1 pb-1 border-bottom border-black-10">
                <div class="d-flex align-items-center gap-1.5">
                    <i class="fas ${icon} me-1 ${isUser ? 'text-emerald-200' : 'text-emerald-600'}"></i>
                    <strong class="small">${isUser ? 'You' : 'Kisan Sathi'}</strong>
                    ${source ? `<span class="badge bg-emerald-100 text-emerald-800 text-xs ms-1">${source}</span>` : ''}
                </div>
            </div>
            <div class="bubble-text text-sm leading-relaxed">${formattedText}</div>
            ${!isUser ? `
                <div class="d-flex align-items-center gap-3 mt-2 pt-2 border-top border-slate-100 dark:border-slate-700">
                    <button class="btn btn-sm btn-link btn-speak-voice text-emerald-600 p-0 text-xs text-decoration-none fw-semibold" title="Listen audio response">
                        <i class="fas fa-volume-up me-1"></i> Listen Voice
                    </button>
                    <button class="btn btn-sm btn-link btn-copy-text text-secondary p-0 text-xs text-decoration-none" title="Copy advisory text">
                        <i class="fas fa-copy me-1"></i> Copy
                    </button>
                </div>
            ` : ''}
        </div>
    `;

    chatBox.insertAdjacentHTML('beforeend', bubbleHtml);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function appendTypingBubble(id) {
    const chatBox = document.getElementById('chat-messages-box');
    if (!chatBox) return;

    const html = `
        <div id="${id}" class="chat-bubble chat-bubble-ai me-auto mb-3 p-3 bg-white dark:bg-slate-800 border rounded-3" style="max-width: 60%;">
            <div class="d-flex align-items-center gap-2">
                <i class="fas fa-robot text-emerald-600 me-1"></i>
                <small class="text-secondary fw-medium">Kisan Sathi is thinking...</small>
                <div class="spinner-border spinner-border-sm text-emerald-600" role="status"></div>
            </div>
        </div>
    `;
    chatBox.insertAdjacentHTML('beforeend', html);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function speakText(rawText) {
    if (!('speechSynthesis' in window)) {
        alert('Text-to-speech voice playback is not supported in your browser.');
        return;
    }

    stopSpeaking();

    const cleanText = rawText
        .replace(/<[^>]*>?/gm, '')
        .replace(/\*\*/g, '')
        .replace(/https?:\/\/\S+/g, '')
        .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
        .trim();

    if (!cleanText) return;

    currentUtterance = new SpeechSynthesisUtterance(cleanText);
    const lang = getChatLanguage();

    if (lang === 'hi') currentUtterance.lang = 'hi-IN';
    else if (lang === 'ta') currentUtterance.lang = 'ta-IN';
    else if (lang === 'te') currentUtterance.lang = 'te-IN';
    else if (lang === 'ka') currentUtterance.lang = 'kn-IN';
    else currentUtterance.lang = 'en-IN';

    currentUtterance.rate = 0.95;

    const stopBtn = document.getElementById('stop-tts-btn');

    currentUtterance.onstart = () => {
        if (stopBtn) stopBtn.classList.remove('d-none');
    };

    currentUtterance.onend = () => {
        if (stopBtn) stopBtn.classList.add('d-none');
        currentUtterance = null;
    };

    currentUtterance.onerror = (e) => {
        console.error('Speech synthesis error:', e);
        if (stopBtn) stopBtn.classList.add('d-none');
        currentUtterance = null;
    };

    window.speechSynthesis.speak(currentUtterance);
}

function stopSpeaking() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    const stopBtn = document.getElementById('stop-tts-btn');
    if (stopBtn) stopBtn.classList.add('d-none');
    currentUtterance = null;
}

async function loadChatHistory() {
    try {
        const headers = {};
        if (typeof currentUser !== 'undefined' && currentUser && currentUser.user_id) {
            headers['X-User-Id'] = currentUser.user_id;
        }

        const res = await fetch('/api/chat-history', { headers });
        const data = await res.json();
        if (data.status === 'success' && data.messages && data.messages.length > 0) {
            const chatBox = document.getElementById('chat-messages-box');
            if (chatBox) chatBox.innerHTML = '';

            data.messages.forEach(msg => {
                appendChatBubble(msg.message, msg.sender === 'user' ? 'user' : 'ai');
            });
        }
    } catch (err) {
        console.error('Load chat history error:', err);
    }
}

async function clearChatHistory() {
    if (!confirm('Are you sure you want to clear your chat history?')) return;

    stopSpeaking();
    try {
        const headers = {};
        if (typeof currentUser !== 'undefined' && currentUser && currentUser.user_id) {
            headers['X-User-Id'] = currentUser.user_id;
        }

        const res = await fetch('/api/chat-history/clear', { method: 'POST', headers: headers });
        const data = await res.json();
        if (data.status === 'success') {
            const chatBox = document.getElementById('chat-messages-box');
            if (chatBox) {
                chatBox.innerHTML = `
                    <div class="chat-bubble chat-bubble-ai me-auto shadow-sm mb-3">
                        <div class="d-flex align-items-center mb-1">
                            <i class="fas fa-robot text-emerald-600 me-2"></i>
                            <strong class="small">Kisan Sathi</strong>
                            <span class="badge bg-emerald-100 text-emerald-800 text-xs ms-2">Agronomist AI</span>
                        </div>
                        <div>Namaste! 🙏 Chat history cleared. How can I assist you with your crops, soil health, or mandi prices today?</div>
                    </div>
                `;
            }
            showToast('Chat history cleared.', 'info');
        }
    } catch (err) {
        console.error('Clear chat error:', err);
    }
}

function showToast(message, type = 'info') {
    const toastBox = document.getElementById('toast-container');
    if (!toastBox) {
        const div = document.createElement('div');
        div.id = 'toast-container';
        div.className = 'position-fixed bottom-0 end-0 p-3';
        div.style.zIndex = '9999';
        document.body.appendChild(div);
    }
    const container = document.getElementById('toast-container');
    const toastId = 'toast-' + Date.now();
    const bgClass = type === 'warning' ? 'bg-amber-600' : 'bg-emerald-600';

    const html = `
        <div id="${toastId}" class="toast align-items-center text-white ${bgClass} border-0 show shadow-lg mb-2" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body small fw-medium px-3 py-2">
                    <i class="fas fa-info-circle me-1"></i> ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" onclick="document.getElementById('${toastId}').remove()"></button>
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', html);
    setTimeout(() => {
        const elem = document.getElementById(toastId);
        if (elem) elem.remove();
    }, 4000);
}
