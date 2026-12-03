/**
 * ============================================================================
 * PRO LMS ENGINE - JAVASCRIPT CORE
 * ============================================================================
 */

// ==========================================
// 1. DATA LAYER (From Provided PDFs)
// ==========================================
const courseData = [
    {
        id: "unit1",
        title: "Unit 1: Effective Communication",
        pdfSource: "Human Edge Skills",
        content: `
            <h3>1.1 Effective Communication Skills</h3>
            <p>Effective communication is successfully sending and receiving information, ideas, or feelings so that the message is understood by everyone exactly as intended. It's not just talking; it's about connecting.</p>
            <blockquote>"The most important thing in communication is to hear what isn't being said." - Peter Drucker</blockquote>
            <h4>Principles of Effective Communication (The 7 Cs)</h4>
            <ul>
                <li><strong>Clarity:</strong> Be clear and simple in your message.</li>
                <li><strong>Conciseness:</strong> Get to the point. Don't add unnecessary words.</li>
                <li><strong>Correctness:</strong> Ensure your information is accurate.</li>
                <li><strong>Consideration:</strong> Understand your audience's perspective.</li>
                <li><strong>Completeness:</strong> Give all necessary information.</li>
                <li><strong>Courtesy:</strong> Be respectful and polite in your tone.</li>
                <li><strong>Concreteness:</strong> Use specific facts and figures.</li>
            </ul>
            <p><em>Scenario: If Hayat told Ato Lemma, "Your light dinner order is confirmed: a small portion of vegetable soup and bread," and Ato Lemma understood exactly that, it's effective communication.</em></p>
        `,
        quiz: {
            q: "According to Peter Drucker, what is the most important thing in communication?",
            options: ["Speaking loudly", "Hearing what isn't being said", "Using complex words", "Sending emails"],
            answer: 1
        }
    },
    {
        id: "unit2",
        title: "Unit 2: Emotional Intelligence",
        pdfSource: "Human Edge Skills",
        content: `
            <h3>2.1 Emotional Intelligence and Why It Matters</h3>
            <p>Emotional Intelligence (EI) is the ability to recognize, understand, manage, and reason with emotions. It is critical for workplace success and building trust.</p>
            <p>The 5 main components of EI are:</p>
            <ol>
                <li>Self-awareness</li>
                <li>Self-regulation</li>
                <li>Motivation</li>
                <li>Empathy</li>
                <li>Social Skills</li>
            </ol>
        `,
        quiz: {
            q: "Which of the following is NOT a component of Emotional Intelligence?",
            options: ["Self-awareness", "Empathy", "Technical Coding", "Self-regulation"],
            answer: 2
        }
    },
    {
        id: "unit3",
        title: "Unit 3: Teamwork & Leadership",
        pdfSource: "Human Edge Skills",
        content: `
            <h3>3.1 Basics of Teamwork and Leadership</h3>
            <p>Teamwork is the collaborative effort of a group to achieve a common goal or complete a task in the most effective and efficient way. Leadership is the ability to guide and motivate a team.</p>
            <h4>Characteristics of Effective Teams</h4>
            <ul>
                <li>Clear communication</li>
                <li>Defined roles and responsibilities</li>
                <li>Mutual trust and respect</li>
                <li>Conflict resolution mechanisms</li>
            </ul>
        `,
        quiz: {
            q: "What is a key characteristic of an effective team?",
            options: ["Ignoring conflicts", "Clear communication", "One person doing all the work", "Lack of defined roles"],
            answer: 1
        }
    },
    {
        id: "nursing1",
        title: "Nursing Module: Compassionate Service",
        pdfSource: "Nursing Level-III",
        content: `
            <h3>Providing Motivated Competent and Compassionate Service</h3>
            <p>Being polite is so rare these days that its often confused with flirting.</p>
            <p>In nursing, compassionate care is not just a soft skill; it is a clinical intervention. It involves empathy, active listening, and respecting patient dignity.</p>
            <h4>Key Elements:</h4>
            <ul>
                <li><strong>Motivation:</strong> Finding the inner drive to care for others.</li>
                <li><strong>Competence:</strong> Having the technical medical skills required.</li>
                <li><strong>Compassion:</strong> Showing empathy and kindness in every interaction.</li>
            </ul>
        `,
        quiz: {
            q: "True compassionate service in nursing involves:",
            options: ["Just technical skills", "Ignoring patient feelings", "Empathy, active listening, and dignity", "Being polite only when observed"],
            answer: 2
        }
    }
];

// ==========================================
// 2. STATE MANAGEMENT & LOCAL STORAGE
// ==========================================
let appState = {
    currentUnit: 0,
    lang: localStorage.getItem('lang') || 'en',
    theme: localStorage.getItem('theme') || 'light',
    examActive: false,
    examTime: 3600, // 60 mins
    quizPassed: JSON.parse(localStorage.getItem('quizPassed')) || {},
    announcements: JSON.parse(localStorage.getItem('announcements')) || []
};

// ==========================================
// 3. INITIALIZATION & UI UTILITIES
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    loadBook();
    renderAnnouncements();
    setupNavigation();
    setupExamLogic();
    setupChat();
    setupAntiCheat();
    createToastContainer();
});

function createToastContainer() {
    if (!document.querySelector('.toast-container')) {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
}

function showToast(message, type = 'info') {
    const container = document.querySelector('.toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas fa-info-circle"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function setupNavigation() {
    // Mobile Menu
    const icon = document.querySelector('.icon');
    if (icon) {
        icon.addEventListener('click', () => {
            document.querySelector('.navbar-lists').classList.toggle('responsive');
        });
    }
    // Smooth Scroll
    document.querySelectorAll('.navbar-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const el = document.querySelector(targetId);
                if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
            }
        });
    });
}

// ==========================================
// 4. THEME & LANGUAGE (i18n)
// ==========================================
function initTheme() {
    document.body.setAttribute('data-theme', appState.theme);
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            appState.theme = appState.theme === 'light' ? 'dark' : 'light';
            document.body.setAttribute('data-theme', appState.theme);
            localStorage.setItem('theme', appState.theme);
        });
    }
}

const translations = {
    en: { home: "Home", library: "Library", exams: "Exams", admin: "Admin", welcome: "Welcome to Pro Mode Learning" },
    am: { home: "መነሻ", library: "ቤተ መጻሕፍት", exams: "ፈተናዎች", admin: "አስተዳዳሪ", welcome: "እንኳን ወደ ፕሮ ሞድ ትምህርት በደህና መጡ" }
};

function initLanguage() {
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.innerText = appState.lang === 'en' ? 'AM' : 'EN';
        langBtn.addEventListener('click', (e) => {
            e.preventDefault();
            appState.lang = appState.lang === 'en' ? 'am' : 'en';
            langBtn.innerText = appState.lang === 'en' ? 'AM' : 'EN';
            localStorage.setItem('lang', appState.lang);
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[appState.lang][key]) el.innerText = translations[appState.lang][key];
            });
            showToast(`Language switched to ${appState.lang.toUpperCase()}`);
        });
    }
}

// ==========================================
// 5. INTERACTIVE BOOK READER (PRO MODE)
// ==========================================
function loadBook() {
    const sidebar = document.getElementById('unit-list');
    const contentArea = document.getElementById('unit-text');
    const titleArea = document.getElementById('unit-title');
    const quizArea = document.getElementById('quiz-area');

    if (!sidebar || !contentArea) return; // Prevent errors if HTML is missing

    // Render Sidebar
    sidebar.innerHTML = courseData.map((unit, index) => `
        <li class="${index === appState.currentUnit ? 'active' : ''}" onclick="changeUnit(${index})">
            <i class="fas fa-book-open"></i> ${unit.title}
        </li>
    `).join('');

    // Render Content
    const unit = courseData[appState.currentUnit];
    titleArea.innerHTML = `${unit.title} <small style="font-size:0.8rem; color:var(--text-muted)">(${unit.pdfSource})</small>`;
    contentArea.innerHTML = unit.content;

    // Handle Quiz (Pro Mode)
    if (appState.quizPassed[unit.id]) {
        quizArea.innerHTML = `<div class="alert success"><i class="fas fa-check-circle"></i> Unit Completed. Proceed to next unit.</div>`;
        document.getElementById('next-unit-btn').style.display = 'block';
    } else {
        quizArea.innerHTML = `
            <h3><i class="fas fa-brain"></i> Pro Mode Check: ${unit.title}</h3>
            <p style="margin: 1rem 0; font-weight: 600;">${unit.quiz.q}</p>
            <div id="quiz-options">
                ${unit.quiz.options.map((opt, i) => `
                    <label class="quiz-option">
                        <input type="radio" name="quiz" value="${i}"> ${opt}
                    </label>
                `).join('')}
            </div>
            <button class="btn primary" onclick="submitQuiz('${unit.id}')">Submit Answer</button>
            <div id="quiz-feedback" style="margin-top: 1rem; font-weight: bold;"></div>
        `;
        document.getElementById('next-unit-btn').style.display = 'none';
    }
}

window.changeUnit = (index) => {
    appState.currentUnit = index;
    loadBook();
}

window.submitQuiz = (unitId) => {
    const selected = document.querySelector('input[name="quiz"]:checked');
    const unit = courseData.find(u => u.id === unitId);
    const feedback = document.getElementById('quiz-feedback');

    if (!selected) return showToast("Please select an answer!", "warning");
    
    const answerIndex = parseInt(selected.value);
    if (answerIndex === unit.quiz.answer) {
        feedback.innerHTML = "✅ Correct! Unit unlocked.";
        feedback.style.color = "var(--success)";
        appState.quizPassed[unitId] = true;
        localStorage.setItem('quizPassed', JSON.stringify(appState.quizPassed));
        setTimeout(() => loadBook(), 1500);
    } else {
        feedback.innerHTML = "❌ Incorrect. Try again.";
        feedback.style.color = "var(--danger)";
    }
}

document.getElementById('next-unit-btn')?.addEventListener('click', () => {
    if (appState.currentUnit < courseData.length - 1) {
        appState.currentUnit++;
        loadBook();
    } else {
        showToast("You have completed all units! Proceed to Exams.", "success");
        document.getElementById('exam')?.scrollIntoView({ behavior: 'smooth' });
    }
});

// ==========================================
// 6. EXAM ENGINE & ANTI-CHEAT
// ==========================================
let examInterval;

window.startExam = () => {
    if (appState.examActive) return;
    appState.examActive = true;
    appState.examTime = 3600; // 1 hour
    showToast("Exam Started. Anti-Cheat Enabled.", "success");
    document.getElementById('timer').classList.add('exam-timer');
    
    examInterval = setInterval(() => {
        appState.examTime--;
        const m = Math.floor(appState.examTime / 60);
        const s = appState.examTime % 60;
        document.getElementById('timer').innerText = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        
        if (appState.examTime <= 0) {
            clearInterval(examInterval);
            appState.examActive = false;
            showToast("Time is up! Exam auto-submitted.", "error");
            document.getElementById('timer').innerText = "00:00";
        }
    }, 1000);
};

function setupAntiCheat() {
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && appState.examActive) {
            // User switched tabs
            const overlay = document.createElement('div');
            overlay.className = 'anti-cheat-overlay';
            overlay.innerHTML = `
                <h1><i class="fas fa-exclamation-triangle"></i> WARNING</h1>
                <p>You have switched tabs during the exam. This activity has been logged and reported to the Admin.</p>
                <button class="btn primary" onclick="this.parentElement.remove()">Resume Exam</button>
            `;
            document.body.appendChild(overlay);
            showToast("Anti-Cheat: Tab switch detected!", "error");
            // In a real app, send a fetch() request to the backend here
        }
    });
}

// ==========================================
// 7. ADMIN PANEL LOGIC
// ==========================================
window.postAnnouncement = () => {
    const input = document.getElementById('announcement-text');
    if (!input || !input.value.trim()) return showToast("Announcement cannot be empty", "warning");
    
    const newAnn = {
        text: input.value,
        time: new Date().toLocaleTimeString()
    };
    
    appState.announcements.unshift(newAnn);
    localStorage.setItem('announcements', JSON.stringify(appState.announcements));
    input.value = '';
    renderAnnouncements();
    showToast("Announcement posted!", "success");
};

function renderAnnouncements() {
    const list = document.getElementById('announcement-list');
    if (!list) return;
    list.innerHTML = appState.announcements.map(a => `
        <li style="padding: 10px; border-bottom: 1px solid var(--border);">
            <strong>Admin (${a.time}):</strong><br> ${a.text}
        </li>
    `).join('');
}

// Mock Live Monitor simulation
setInterval(() => {
    const table = document.querySelector('.monitor-table');
    if (table && Math.random() > 0.7) {
        const statuses = ["Taking Exam", "Submitted", "Flagged (Tab Switch)"];
        const randomRow = Math.floor(Math.random() * (table.rows.length - 1)) + 1;
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        table.rows[randomRow].cells[1].innerHTML = `<span class="status ${randomStatus === 'Taking Exam' ? 'online' : 'offline'}">${randomStatus}</span>`;
    }
}, 5000);

// ==========================================
// 8. CHAT SYSTEM (STUDENT / TEACHER)
// ==========================================
function setupChat() {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
}

window.toggleChat = () => {
    const widget = document.getElementById('chat-widget');
    if (widget) widget.classList.toggle('minimized');
};

window.sendMessage = () => {
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');
    if (!input || !input.value.trim()) return;

    const msgText = input.value;
    input.value = '';

    // Add User Message
    const userMsg = document.createElement('div');
    userMsg.className = 'msg sent';
    userMsg.innerText = msgText;
    messages.appendChild(userMsg);
    messages.scrollTop = messages.scrollHeight;

    // Simulate Typing Indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(typingIndicator);
    messages.scrollTop = messages.scrollHeight;

    // Simulate Teacher/Bot Reply
    setTimeout(() => {
        typingIndicator.remove();
        const botMsg = document.createElement('div');
        botMsg.className = 'msg received';
        
        // Simple NLP simulation
        let reply = "I see. Let's discuss that in the next class.";
        if (msgText.toLowerCase().includes("exam")) reply = "The exam timer is strict. Make sure to finish on time!";
        if (msgText.toLowerCase().includes("hello") || msgText.toLowerCase().includes("hi")) reply = "Hello! How can I assist you with your studies today?";
        if (msgText.toLowerCase().includes("pdf") || msgText.toLowerCase().includes("book")) reply = "You can find the PDFs in the Library section. Read unit by unit and answer the Pro Mode questions!";
        
        botMsg.innerText = `[Instructor]: ${reply}`;
        messages.appendChild(botMsg);
        messages.scrollTop = messages.scrollHeight;
    }, 2000);
};

// ==========================================
// 9. DATA EXPORT (CSV)
// ==========================================
window.exportToCSV = () => {
    const rows = [
        ["Student Name", "Status", "Score"],
        ["Abebe K.", "Completed", "95%"],
        ["Sara M.", "Completed", "88%"],
        ["John D.", "Flagged", "0%"]
    ];
    
    let csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "exam_results.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast("Data exported to CSV!", "success");
};
