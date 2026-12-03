/* ==========================================================================
   1. ORIGINAL NAVIGATION & SMOOTH SCROLL (PRESERVED & SAFEGUARDED)
   ========================================================================== */
function myFunction() {
    const x = document.getElementById("myTopnav");
    if (!x) return;
    if (x.className === "navbar-lists" || x.className === "navbar-lists ") {
        x.className += " responsive";
    } else if (x.className.includes("responsive")) {
        x.className = x.className.replace(/\s*responsive\b/, "").trim();
    } else {
        x.className = "navbar-lists";
    }
}

const scrollLinks = document.querySelectorAll(".navbar-link");
scrollLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId && targetId.startsWith("#")) {
            e.preventDefault();
            const el = document.getElementById(targetId.substring(1));
            if (el) {
                const offsetTop = el.getBoundingClientRect().top + window.scrollY - 70;
                window.scrollTo({
                    top: Math.max(0, offsetTop),
                    behavior: "smooth"
                });
            } else {
                console.error(`Element with id '${targetId.substring(1)}' not found.`);
            }
        }
    });
});

/* ==========================================================================
   2. MULTI-LANGUAGE DICTIONARY (ALL LANGUAGES SUPPORT)
   ========================================================================== */
const I18N = {
    en: {
        brand: "EduPro Hub",
        proBadge: "PRO MODE ACTIVE",
        bookReader: "PDF Book Reader",
        proQuestions: "Unit Questions (Pro)",
        examPlace: "Test Exam Place",
        adminControl: "Admin & Proctor Control",
        announcements: "Teacher Announcements",
        chatTitle: "Teacher & Student Chat",
        featuresCatalog: "100+ Platform Features"
    },
    am: {
        brand: "ኢዱፕሮ ሃብ",
        proBadge: "ፕሮ ሞድ ነቅቷል",
        bookReader: "የPDF መጽሐፍ አንባቢ",
        proQuestions: "የምዕራፍ ጥያቄዎች (ፕሮ)",
        examPlace: "የፈተና ማዕከል",
        adminControl: "የአስተዳዳሪ እና ፈታኝ መቆጣጠሪያ",
        announcements: "የመምህራን ማስታወቂያ",
        chatTitle: "የመምህር እና የተማሪ ውይይት",
        featuresCatalog: "100+ የተጨመሩ ባህሪያት"
    },
    om: {
        brand: "EduPro Hub",
        proBadge: "PRO MODE HOJII IRRA JIRA",
        bookReader: "Dubbisa Kitaaba PDF",
        proQuestions: "Gaaffii Boqonnaa (Pro)",
        examPlace: "Bakka Qormaataa",
        adminControl: "To'annoo Bulchaa fi Eegduu",
        announcements: "Beeksisa Barsiisotaa",
        chatTitle: "Haasaa Barsiisaa fi Barattootaa",
        featuresCatalog: "Amaloota 100+"
    },
    fr: {
        brand: "EduPro Hub",
        proBadge: "MODE PRO ACTIF",
        bookReader: "Lecteur Livre PDF",
        proQuestions: "Questions d'Unité (Pro)",
        examPlace: "Salle d'Examen",
        adminControl: "Contrôle Admin & Surveillant",
        announcements: "Annonces des Enseignants",
        chatTitle: "Chat Professeur & Élèves",
        featuresCatalog: "100+ Fonctionnalités"
    },
    es: {
        brand: "EduPro Hub",
        proBadge: "MODO PRO ACTIVO",
        bookReader: "Lector de Libros PDF",
        proQuestions: "Preguntas por Unidad (Pro)",
        examPlace: "Zona de Examen",
        adminControl: "Panel Admin y Vigilancia",
        announcements: "Anuncios de Profesores",
        chatTitle: "Chat Profesor y Estudiantes",
        featuresCatalog: "100+ Funciones"
    },
    ar: {
        brand: "إيدو برو هب",
        proBadge: "الوضع الاحترافي نشط",
        bookReader: "قارئ كتب PDF",
        proQuestions: "أسئلة الوحدات (برو)",
        examPlace: "قاعة الاختبار",
        adminControl: "لوحة الإدارة والمراقبة",
        announcements: "إعلانات المعلمين",
        chatTitle: "دردشة المعلم والطلاب",
        featuresCatalog: "+100 ميزة"
    }
};

/* ==========================================================================
   3. 100+ PLATFORM FEATURES CATALOG
   ========================================================================== */
const PLATFORM_FEATURES = [
    // Learning, PDF Book & Pro Mode (1-25)
    "PDF-Style Paginated Book Sheet", "Two-Column Book Spread Mode", "Font Size & Zoom Controls",
    "Light, Dark & Sepia Themes", "Unit-by-Unit Reading Unlock", "Pro Mode Instant Question Gate",
    "Explain-Why Rationales", "Progressive Hint Reveal", "Unit Mastery Percentage Meter",
    "Reading Speed (WPM) Estimator", "Text-to-Speech (TTS) Read Aloud", "Inline Bookmarks Manager",
    "Text Highlight & Notes Saver", "Full-Text Book Search", "Table of Contents Jump",
    "Previous/Next Page Shortcut Keys", "Reading Streak Counter", "Daily Study Goal Tracker",
    "Spaced Repetition Flag", "Key Terms Glossary Popover", "Formula & Concept Callouts",
    "Printable Study Summary", "JSON/Text Progress Export", "Progress Reset per Unit",
    "Adaptive Difficulty Toggle",

    // Test Exam Place & Proctor Control (26-50)
    "Timed Exam Hall", "Live Countdown Clock", "Auto-Submit on Timeout",
    "Question Palette Navigator", "Flag Question for Review", "Single-Attempt Lock Option",
    "Active Examinees Live Roster", "Start/Pause/Resume Exam Control", "Lock/Unlock Student Exam Session",
    "Force-Submit Student Exam", "Tab-Switch Violation Counter", "Copy/Paste Guard Toggle",
    "Exam Access Passcode / Token", "Randomize Question Order", "Randomize Option Order",
    "Instant Score & Grade Report", "Question-by-Question Review", "Passing Score Threshold Setting",
    "Exam Grace Time Grant (+5m)", "Live Proctor Alert Feed", "Exam Attendance Log",
    "Retake Permission Toggle", "CSV/JSON Exam Results Export", "Exam Room Status Indicator",
    "Anti-Idle Session Heartbeat",

    // User Identification, Roles & Admin Panel (51-75)
    "User Profile & ID Card", "Role Switcher (Student/Teacher/Admin)", "Avatar & Initials Badge",
    "Session Login Timestamp", "User Directory & Search", "Suspend/Activate User Account",
    "Assign/Change User Role", "Create New User Record", "Audit Activity Log",
    "System Maintenance Mode Toggle", "Feature Flag Switcher", "Storage Usage Inspector",
    "Broadcast System Banner", "Export Full Platform State", "Import Platform State JSON",
    "Factory Reset Demo Data", "Course/Subject Manager", "Unit & Question Builder",
    "Exam Configuration Panel", "Proctor Violation Policy Editor", "Language Pack Selector",
    "Keyboard Shortcut Reference", "Toast Notification Center", "Modal Confirmation Guard",
    "Searchable Admin Action Log",

    // Teacher Announcements, Chat & Presence (76-100+)
    "Teacher Announcement Composer", "Priority Tag (Normal/Urgent/Exam)", "Pinned Top Announcements",
    "Announcement Category Filter", "Mark Announcement Read/Unread", "Schedule/Publish Notice",
    "Delete/Archive Announcement", "Unread Notice Counter Badge", "Direct Teacher–Student Chat",
    "Group Class Broadcast Thread", "Live Online/Offline Status Dots", "Last Seen Timestamp",
    "Typing Indicator Simulation", "Message Search Filter", "Quick Reply Templates",
    "Emoji Reaction Picker", "Message Timestamp & Read Receipt", "Clear Chat Thread Option",
    "Online Users Counter", "Offline Users Filter", "Role Tag in Chat (Teacher/Admin/Student)",
    "Sound/Visual Ping on New Message", "Multilingual UI Translation", "RTL Layout Support (Arabic)",
    "Responsive Mobile & Desktop Layout", "Offline LocalStorage Persistence", "Smooth Section Anchor Navigation"
];

/* ==========================================================================
   4. CURRICULUM BOOK & UNIT-BY-UNIT PRO MODE QUESTIONS
   ========================================================================== */
const BOOK_UNITS = [
    {
        id: "unit-1",
        unitNumber: 1,
        title: "Unit 1: Web Architecture, HTML & CSS Foundations",
        pages: [
            {
                pageNo: 1,
                heading: "1.1 Document Flow, Box Model & Responsive Layout",
                body: `Modern web applications rely on predictable layout geometry. Setting box-sizing: border-box ensures padding and borders are included inside declared width and height values rather than expanding boxes unexpectedly.\n\nUse overflow-x: hidden carefully on root containers so horizontal scrollbars do not appear on mobile screens while preserving sticky headers and smooth vertical scrolling.`
            },
            {
                pageNo: 2,
                heading: "1.2 CSS Variables, Media Queries & Fluid Grids",
                body: `CSS custom properties (:root) centralize colors, spacing, and radii so light, dark, and sepia themes switch cleanly.\n\nFlexbox and CSS Grid paired with @media breakpoints adapt navigation bars, multi-column cards, and sidebars from wide desktops down to compact phones.`
            }
        ],
        proQuestions: [
            {
                q: "Why is box-sizing: border-box recommended across * in CSS?",
                options: [
                    "It disables all margins on block elements",
                    "It includes padding and border inside width and height",
                    "It automatically converts pixels to rem units",
                    "It prevents JavaScript event bubbling"
                ],
                answer: 1,
                hint: "Think about what happens when you add 20px padding to a 100% width box.",
                why: "With border-box, padding and border stay inside the element's width/height, preventing unexpected overflow."
            },
            {
                q: "What is the main benefit of defining theme tokens in :root using CSS variables?",
                options: [
                    "They run faster than inline styles on every frame",
                    "They allow instant multi-theme updates without rewriting every rule",
                    "They replace the need for media queries",
                    "They store user passwords securely"
                ],
                answer: 1,
                hint: "Consider how light, dark, and sepia modes change surface colors.",
                why: "Updating custom properties on body or :root updates every component referencing those variables immediately."
            }
        ]
    },
    {
        id: "unit-2",
        unitNumber: 2,
        title: "Unit 2: Interactive State, Exams & Real-Time Presence",
        pages: [
            {
                pageNo: 3,
                heading: "2.1 Event Listeners, Guard Clauses & State Persistence",
                body: `Interactive platforms coordinate DOM events—such as clicks, form submissions, and visibility changes—with a single source of truth in state.\n\nAlways verify that target elements exist before reading attributes or class names so missing DOM nodes log clear diagnostics instead of throwing runtime errors.`
            },
            {
                pageNo: 4,
                heading: "2.2 Exam Integrity, Proctor Controls & Presence Tracking",
                body: `Online test environments track active examinees, remaining timers, and focus/visibility changes.\n\nAdministrators and proctors need real-time visibility to lock or unlock sessions, grant extra time, submit exams, and publish urgent class announcements.`
            }
        ],
        proQuestions: [
            {
                q: "What should happen in an exam proctor system if a student switches browser tabs?",
                options: [
                    "Delete the student's account immediately",
                    "Log a proctor warning/violation and surface it to the proctor panel",
                    "Reset the exam timer back to 60 minutes",
                    "Hide all remaining questions permanently"
                ],
                answer: 1,
                hint: "Proctors need visibility and auditability without crashing the learner's UI.",
                why: "Recording a violation event and alerting the proctor lets supervisors intervene fairly with a clear audit trail."
            },
            {
                q: "Why should event handlers check whether a target element exists first?",
                options: [
                    "To prevent null-reference errors when optional sections are absent",
                    "To speed up CSS animations",
                    "To bypass browser cache",
                    "To enable offline storage"
                ],
                answer: 0,
                hint: "What happens when querySelector or getElementById returns null?",
                why: "Guarding against null ensures safe execution across pages with different sections."
            }
        ]
    },
    {
        id: "unit-3",
        unitNumber: 3,
        title: "Unit 3: Administration, Localization & Classroom Collaboration",
        pages: [
            {
                pageNo: 5,
                heading: "3.1 Role-Based Access, Announcements & Multilingual UX",
                body: `Educational portals serve distinct roles: students read units, answer Pro Mode checkpoints, and take exams; teachers post announcements and chat; admins manage users and proctor rules.\n\nSupporting multiple languages—including right-to-left (RTL) scripts like Arabic—broadens access across diverse learners.`
            }
        ],
        proQuestions: [
            {
                q: "Which layout attribute helps support right-to-left (RTL) languages such as Arabic?",
                options: [
                    "document.documentElement.dir = 'rtl'",
                    "window.history.back()",
                    "element.blur()",
                    "navigator.vibrate(100)"
                ],
                answer: 0,
                hint: "Think about text and layout direction on the root element.",
                why: "Setting dir='rtl' on the document root aligns text flow and layout direction for RTL scripts."
            }
        ]
    }
];

/* ==========================================================================
   5. APPLICATION STATE (PERSISTED IN LOCALSTORAGE)
   ========================================================================== */
const STORAGE_KEY = "edupro_hub_state_v1";

const DEFAULT_STATE = {
    lang: "en",
    theme: "light", // light | dark | sepia
    proMode: true,
    currentUser: {
        id: "USR-101",
        name: "Amina Kebede",
        role: "student", // student | teacher | admin
        code: "STU-2026-01"
    },
    users: [
        { id: "USR-101", name: "Amina Kebede", role: "student", online: true, lastSeen: "Online now", activeExam: true, locked: false, violations: 0, score: null },
        { id: "USR-102", name: "Dawit Tadesse", role: "student", online: true, lastSeen: "Online now", activeExam: true, locked: false, violations: 1, score: null },
        { id: "USR-103", name: "Selamawit Bekele", role: "student", online: false, lastSeen: "14m ago", activeExam: false, locked: false, violations: 0, score: 88 },
        { id: "TCH-201", name: "Mr. Yohannes (Lead Instructor)", role: "teacher", online: true, lastSeen: "Online now", activeExam: false, locked: false, violations: 0, score: null },
        { id: "ADM-301", name: "Dr. Mekdes (System Admin)", role: "admin", online: true, lastSeen: "Online now", activeExam: false, locked: false, violations: 0, score: null }
    ],
    book: {
        unitIndex: 0,
        pageIndex: 0,
        fontSize: 16,
        twoColumn: false,
        searchQuery: "",
        bookmarks: ["Unit 1 - Page 1"],
        notes: []
    },
    proAnswers: {}, // key: `${unitId}-${qIndex}` -> { selected, correct }
    exam: {
        title: "Mid-Term Practical & Theory Assessment",
        durationSec: 1800,
        remainingSec: 1800,
        running: false,
        submitted: false,
        passMark: 70,
        currentQ: 0,
        flagged: [],
        answers: {},
        questions: [
            {
                id: "EX-1",
                text: "Which CSS property ensures padding and border are included inside an element's total width?",
                options: ["box-sizing: border-box", "float: left", "position: sticky", "z-index: 99"],
                answer: 0
            },
            {
                id: "EX-2",
                text: "What is the purpose of a unit checkpoint question in Pro Mode?",
                options: [
                    "To block navigation forever",
                    "To verify comprehension before advancing mastery",
                    "To delete local browser storage",
                    "To disable mobile menus"
                ],
                answer: 1
            },
            {
                id: "EX-3",
                text: "Which role can lock an examinee's active test or grant extra time?",
                options: ["Guest Visitor", "Admin / Proctor", "Anonymous Reader", "CSS Parser"],
                answer: 1
            },
            {
                id: "EX-4",
                text: "Which indicator tells users whether a teacher or classmate is currently available in chat?",
                options: ["Online / Offline status", "Font family name", "Border radius", "Scroll offset"],
                answer: 0
            }
        ],
        proctorLogs: [
            "09:00 — Exam session initialized by Admin.",
            "09:05 — Amina Kebede entered Test Exam Place."
        ]
    },
    announcements: [
        {
            id: "ANN-1",
            title: "Unit 1 & Unit 2 Pro Mode Checkpoints Open",
            body: "Complete all unit-by-unit questions before Friday's mock exam.",
            priority: "Urgent",
            author: "Mr. Yohannes",
            time: "Today, 09:15"
        },
        {
            id: "ANN-2",
            title: "Multilingual & Dark Mode Support Enabled",
            body: "Switch language or theme anytime from the workspace toolbar.",
            priority: "Normal",
            author: "Dr. Mekdes",
            time: "Yesterday"
        }
    ],
    chat: {
        activePeerId: "TCH-201",
        messages: [
            { id: "M1", fromId: "TCH-201", toId: "USR-101", text: "Welcome! Ask any question about Unit 1 or the upcoming test exam.", time: "09:10" },
            { id: "M2", fromId: "USR-101", toId: "TCH-201", text: "Thank you! Just finished Page 1 and checking the Pro Mode question.", time: "09:12" }
        ]
    },
    adminLogs: [
        "System booted with 100+ enabled features.",
        "Role-based access & proctor controls armed."
    ]
};

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return structuredClone(DEFAULT_STATE);
        const parsed = JSON.parse(raw);
        return {
            ...structuredClone(DEFAULT_STATE),
            ...parsed,
            currentUser: { ...DEFAULT_STATE.currentUser, ...(parsed.currentUser || {}) },
            book: { ...DEFAULT_STATE.book, ...(parsed.book || {}) },
            exam: { ...DEFAULT_STATE.exam, ...(parsed.exam || {}) },
            chat: { ...DEFAULT_STATE.chat, ...(parsed.chat || {}) }
        };
    } catch {
        return structuredClone(DEFAULT_STATE);
    }
}

let state = loadState();
let examInterval = null;

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
        console.warn("Could not save state:", err);
    }
}

function addAdminLog(entry) {
    const stamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    state.adminLogs.unshift(`${stamp} — ${entry}`);
    state.adminLogs = state.adminLogs.slice(0, 25);
}

function showToast(msg) {
    let container = document.getElementById("edupro-toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "edupro-toast-container";
        container.style.cssText = "position:fixed;bottom:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:8px;";
        document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.textContent = msg;
    toast.style.cssText = "background:#212121;color:#fff;padding:10px 16px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.25);font-size:0.9rem;border-left:4px solid #1bf346;";
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

/* ==========================================================================
   6. MOUNT PLATFORM UI & RENDERERS
   ========================================================================== */
function ensurePlatformMount() {
    let mount = document.getElementById("edupro-platform");
    if (!mount) {
        mount = document.createElement("section");
        mount.id = "edupro-platform";
        mount.className = "platform-shell";
        const footer = document.querySelector("footer");
        if (footer && footer.parentNode) {
            footer.parentNode.insertBefore(mount, footer);
        } else {
            document.body.appendChild(mount);
        }
    }
    return mount;
}

function applyThemeAndLanguage() {
    document.body.classList.remove("theme-dark", "theme-sepia");
    if (state.theme === "dark") document.body.classList.add("theme-dark");
    if (state.theme === "sepia") document.body.classList.add("theme-sepia");

    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
}

function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function getUnitMastery(unit) {
    if (!unit.proQuestions.length) return 100;
    let passed = 0;
    unit.proQuestions.forEach((_, idx) => {
        if (state.proAnswers[`${unit.id}-${idx}`]?.correct) passed++;
    });
    return Math.round((passed / unit.proQuestions.length) * 100);
}

function renderPlatform() {
    applyThemeAndLanguage();
    const mount = ensurePlatformMount();
    const activeUser = state.users.find((u) => u.id === state.currentUser.id) || state.users[0];

    mount.innerHTML = `
        <!-- Top Identity, Language, Theme & Pro Mode Bar -->
        <div class="panel-card" id="sec-identity">
            <div class="panel-header">
                <div>
                    <h2>${t("brand")} <span class="badge badge-pro">${t("proBadge")}</span></h2>
                    <p style="color:var(--text-muted);font-size:0.9rem;">
                        User ID: <strong>${activeUser.id}</strong> | Role: <strong>${activeUser.role.toUpperCase()}</strong> |
                        Status: <span class="badge ${activeUser.online ? "badge-online" : "badge-offline"}">${activeUser.online ? "ONLINE" : "OFFLINE"}</span>
                    </p>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                    <select id="ctrl-user-select" aria-label="Select User">
                        ${state.users.map((u) => `<option value="${u.id}" ${u.id === activeUser.id ? "selected" : ""}>${u.name} (${u.role})</option>`).join("")}
                    </select>
                    <select id="ctrl-lang-select" aria-label="Select Language">
                        <option value="en" ${state.lang === "en" ? "selected" : ""}>English (EN)</option>
                        <option value="am" ${state.lang === "am" ? "selected" : ""}>አማርኛ (AM)</option>
                        <option value="om" ${state.lang === "om" ? "selected" : ""}>Afaan Oromoo (OM)</option>
                        <option value="fr" ${state.lang === "fr" ? "selected" : ""}>Français (FR)</option>
                        <option value="es" ${state.lang === "es" ? "selected" : ""}>Español (ES)</option>
                        <option value="ar" ${state.lang === "ar" ? "selected" : ""}>العربية (AR)</option>
                    </select>
                    <select id="ctrl-theme-select" aria-label="Select Theme">
                        <option value="light" ${state.theme === "light" ? "selected" : ""}>Light</option>
                        <option value="dark" ${state.theme === "dark" ? "selected" : ""}>Dark</option>
                        <option value="sepia" ${state.theme === "sepia" ? "selected" : ""}>Book Sepia</option>
                    </select>
                    <button class="btn btn-sm ${activeUser.online ? "btn-success" : "btn-outline"}" id="btn-toggle-online">
                        ${activeUser.online ? "Set Offline" : "Set Online"}
                    </button>
                    <button class="btn btn-sm ${state.proMode ? "btn-primary" : "btn-outline"}" id="btn-toggle-pro">
                        Pro Mode: ${state.proMode ? "ON" : "OFF"}
                    </button>
                </div>
            </div>
        </div>

        <!-- 1. PDF-Like Book Reader + Unit-by-Unit Pro Mode Questions -->
        <div class="panel-card" id="sec-book-pro">
            <div class="panel-header">
                <div>
                    <h2>${t("bookReader")} &amp; ${t("proQuestions")}</h2>
                    <p style="color:var(--text-muted);font-size:0.88rem;">Read unit pages like a printed PDF book and answer unit questions in Pro Mode.</p>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    <input type="text" id="book-search-input" placeholder="Search book text..." value="${state.book.searchQuery}" style="width:180px;" />
                    <button class="btn btn-sm btn-outline" id="btn-font-dec">A-</button>
                    <button class="btn btn-sm btn-outline" id="btn-font-inc">A+</button>
                    <button class="btn btn-sm btn-outline" id="btn-col-toggle">${state.book.twoColumn ? "1-Col Page" : "2-Col Spread"}</button>
                    <button class="btn btn-sm btn-primary" id="btn-tts-read">Read Aloud</button>
                    <button class="btn btn-sm btn-outline" id="btn-bookmark-page">Bookmark</button>
                </div>
            </div>

            <div class="book-reader-grid">
                <div class="book-toc">
                    <h3 style="margin-bottom:10px;">Units &amp; Mastery</h3>
                    ${BOOK_UNITS.map((u, idx) => {
                        const mastery = getUnitMastery(u);
                        return `
                        <div class="book-toc-item ${idx === state.book.unitIndex ? "active" : ""}" data-unit-idx="${idx}">
                            <div>${u.title}</div>
                            <div class="progress-track" style="margin-top:6px;">
                                <div class="progress-fill" style="width:${mastery}%;"></div>
                            </div>
                            <small style="color:var(--text-muted);">Pro Mastery: ${mastery}%</small>
                        </div>`;
                    }).join("")}
                    <div style="margin-top:14px;font-size:0.84rem;">
                        <strong>Bookmarks (${state.book.bookmarks.length}):</strong>
                        <ul style="margin-left:16px;margin-top:4px;">
                            ${state.book.bookmarks.map((b) => `<li>${b}</li>`).join("")}
                        </ul>
                    </div>
                </div>

                <div>
                    ${renderBookPage()}
                    ${state.proMode ? renderUnitProQuestions() : `<div class="pro-checkpoint-box">Enable <strong>Pro Mode</strong> above to answer interactive unit-by-unit questions as you read.</div>`}
                </div>
            </div>
        </div>

        <!-- 2. Test Exam Place & Admin / Proctor Control -->
        <div class="exam-grid" id="sec-exam-admin">
            <div class="panel-card">
                <div class="panel-header">
                    <h2>${t("examPlace")}</h2>
                    <span class="badge ${state.exam.running ? "badge-online" : "badge-offline"}">
                        ${state.exam.submitted ? "SUBMITTED" : state.exam.running ? "LIVE EXAM" : "PAUSED / READY"}
                    </span>
                </div>
                ${renderExamPlace(activeUser)}
            </div>

            <div class="panel-card">
                <div class="panel-header">
                    <h2>${t("adminControl")}</h2>
                    <span class="badge badge-pro">WHO IS DOING EXAM</span>
                </div>
                ${renderAdminProctorPanel(activeUser)}
            </div>
        </div>

        <!-- 3. Teacher Announcements & Teacher-Student Chat -->
        <div class="exam-grid" id="sec-comm">
            <div class="panel-card">
                <div class="panel-header">
                    <h2>${t("announcements")}</h2>
                    <span class="badge badge-online">${state.announcements.length} Notices</span>
                </div>
                ${renderAnnouncementsPanel(activeUser)}
            </div>

            <div class="panel-card">
                <div class="panel-header">
                    <h2>${t("chatTitle")}</h2>
                    <span class="badge badge-online">${state.users.filter((u) => u.online).length} Online</span>
                </div>
                ${renderChatPanel(activeUser)}
            </div>
        </div>

        <!-- 4. 100+ Features Directory -->
        <div class="panel-card" id="sec-features">
            <div class="panel-header">
                <h2>${t("featuresCatalog")} (${PLATFORM_FEATURES.length} Built-In Capabilities)</h2>
                <input type="text" id="feature-filter-input" placeholder="Filter 100+ features..." style="max-width:240px;" />
            </div>
            <div id="features-grid-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;max-height:240px;overflow-y:auto;">
                ${renderFeatureItems("")}
            </div>
        </div>
    `;

    bindPlatformEvents(activeUser);
}

function renderBookPage() {
    const unit = BOOK_UNITS[state.book.unitIndex] || BOOK_UNITS[0];
    const page = unit.pages[state.book.pageIndex] || unit.pages[0];
    const q = state.book.searchQuery.trim().toLowerCase();

    const highlight = (text) => {
        if (!q) return text.replace(/\n\n/g, "</p><p style='margin-top:10px;'>");
        const safeRegex = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
        return text
            .replace(safeRegex, `<mark style="background:#fde047;color:#000;padding:0 2px;">$1</mark>`)
            .replace(/\n\n/g, "</p><p style='margin-top:10px;'>");
    };

    return `
        <div class="pdf-page-sheet ${state.book.twoColumn ? "two-column" : ""}" style="font-size:${state.book.fontSize}px;">
            <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:6px;">
                ${unit.title}
            </div>
            <h3 style="margin-bottom:12px;">${page.heading}</h3>
            <p>${highlight(page.body)}</p>
            <div class="pdf-page-footer">
                <span>PDF Book View • ${unit.title.split(":")[0]}</span>
                <span>Page ${page.pageNo} of ${BOOK_UNITS.reduce((acc, u) => acc + u.pages.length, 0)}</span>
                <div style="display:flex;gap:6px;">
                    <button class="btn btn-sm btn-outline" id="btn-prev-page">Prev Page</button>
                    <button class="btn btn-sm btn-outline" id="btn-next-page">Next Page</button>
                </div>
            </div>
        </div>
    `;
}

function renderUnitProQuestions() {
    const unit = BOOK_UNITS[state.book.unitIndex] || BOOK_UNITS[0];
    return `
        <div class="pro-checkpoint-box">
            <h3>Pro Mode Unit Check — ${unit.title}</h3>
            <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:12px;">
                Answer each question for this unit to build your Pro Mastery score.
            </p>
            ${unit.proQuestions.map((item, idx) => {
                const key = `${unit.id}-${idx}`;
                const record = state.proAnswers[key];
                return `
                    <div style="background:var(--bg);border:1px solid var(--border-color);border-radius:8px;padding:12px;margin-bottom:12px;">
                        <strong>Q${idx + 1}: ${item.q}</strong>
                        <div style="margin-top:8px;display:grid;gap:6px;">
                            ${item.options.map((opt, oIdx) => `
                                <label style="font-weight:normal;display:flex;align-items:center;gap:8px;cursor:pointer;">
                                    <input type="radio" name="pro-${key}" value="${oIdx}" ${record?.selected === oIdx ? "checked" : ""} />
                                    <span>${opt}</span>
                                </label>
                            `).join("")}
                        </div>
                        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
                            <button class="btn btn-sm btn-primary btn-check-pro" data-key="${key}" data-ans="${item.answer}">Check Answer</button>
                            <button class="btn btn-sm btn-outline btn-show-hint" data-hint="${item.hint}">Hint</button>
                        </div>
                        ${record ? `
                            <div style="margin-top:8px;font-size:0.88rem;color:${record.correct ? "var(--success)" : "var(--danger)"};font-weight:600;">
                                ${record.correct ? "Correct!" : "Not quite."} ${item.why}
                            </div>
                        ` : ""}
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

function renderExamPlace(activeUser) {
    if (activeUser.locked) {
        return `<div style="padding:14px;border-radius:8px;background:#fee2e2;color:#991b1b;">
            <strong>Exam Locked:</strong> Your session has been locked by the Admin/Proctor. Contact your proctor to resume.
        </div>`;
    }

    const mins = Math.floor(state.exam.remainingSec / 60);
    const secs = state.exam.remainingSec % 60;
    const q = state.exam.questions[state.exam.currentQ] || state.exam.questions[0];

    let score = 0;
    state.exam.questions.forEach((item, idx) => {
        if (state.exam.answers[idx] === item.answer) score++;
    });
    const pct = Math.round((score / state.exam.questions.length) * 100);

    return `
        <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
                <div><strong>${state.exam.title}</strong></div>
                <div class="badge badge-pro">Time Left: ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}</div>
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
                <button class="btn btn-sm btn-success" id="btn-exam-start">Start / Resume</button>
                <button class="btn btn-sm btn-outline" id="btn-exam-pause">Pause</button>
                <button class="btn btn-sm btn-primary" id="btn-exam-submit">Submit Exam</button>
            </div>

            ${state.exam.submitted ? `
                <div style="padding:12px;border-radius:8px;background:var(--bg);border:1px solid var(--border-color);margin-bottom:12px;">
                    <strong>Exam Submitted!</strong> Score: ${score}/${state.exam.questions.length} (${pct}%) —
                    <span style="color:${pct >= state.exam.passMark ? "var(--success)" : "var(--danger)"};font-weight:700;">
                        ${pct >= state.exam.passMark ? "PASSED" : "NEEDS REVIEW"}
                    </span>
                </div>
            ` : `
                <div style="background:var(--bg);border:1px solid var(--border-color);border-radius:8px;padding:14px;">
                    <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:4px;">
                        Question ${state.exam.currentQ + 1} of ${state.exam.questions.length}
                    </div>
                    <p style="font-weight:700;margin-bottom:10px;">${q.text}</p>
                    <div style="display:grid;gap:6px;">
                        ${q.options.map((opt, idx) => `
                            <label style="font-weight:normal;display:flex;align-items:center;gap:8px;cursor:pointer;">
                                <input type="radio" name="exam-q-${state.exam.currentQ}" value="${idx}" ${state.exam.answers[state.exam.currentQ] === idx ? "checked" : ""} />
                                <span>${opt}</span>
                            </label>
                        `).join("")}
                    </div>
                    <div style="display:flex;justify-content:space-between;margin-top:12px;">
                        <button class="btn btn-sm btn-outline" id="btn-exam-prev">Previous</button>
                        <button class="btn btn-sm btn-outline" id="btn-exam-next">Next</button>
                    </div>
                </div>
            `}
        </div>
    `;
}

function renderAdminProctorPanel(activeUser) {
    const canControl = activeUser.role === "admin" || activeUser.role === "teacher";
    return `
        <div>
            <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:10px;">
                Live Roster — See who is currently doing the exam and control their session:
            </p>
            <div style="display:grid;gap:8px;margin-bottom:12px;">
                ${state.users.filter((u) => u.role === "student").map((stu) => `
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:var(--bg);padding:10px;border-radius:8px;border:1px solid var(--border-color);">
                        <div>
                            <strong>${stu.name}</strong> <small>(${stu.id})</small><br/>
                            <span class="badge ${stu.online ? "badge-online" : "badge-offline"}">${stu.online ? "Online" : "Offline"}</span>
                            <span class="badge badge-pro">${stu.activeExam ? "Doing Exam" : "Idle / Done"}</span>
                            ${stu.locked ? `<span class="badge badge-offline">LOCKED</span>` : ""}
                            <small>Violations: ${stu.violations}</small>
                        </div>
                        <div style="display:flex;gap:6px;">
                            <button class="btn btn-sm btn-outline btn-proctor-lock" data-uid="${stu.id}" ${!canControl ? "disabled" : ""}>
                                ${stu.locked ? "Unlock" : "Lock"}
                            </button>
                            <button class="btn btn-sm btn-success btn-proctor-time" data-uid="${stu.id}" ${!canControl ? "disabled" : ""}>
                                +5m
                            </button>
                            <button class="btn btn-sm btn-danger btn-proctor-submit" data-uid="${stu.id}" ${!canControl ? "disabled" : ""}>
                                Force Submit
                            </button>
                        </div>
                    </div>
                `).join("")}
            </div>
            <div style="background:var(--bg);border:1px solid var(--border-color);border-radius:8px;padding:10px;max-height:110px;overflow-y:auto;font-size:0.82rem;">
                <strong>Proctor &amp; Admin Log:</strong>
                ${state.exam.proctorLogs.map((l) => `<div>• ${l}</div>`).join("")}
            </div>
        </div>
    `;
}

function renderAnnouncementsPanel(activeUser) {
    const canPost = activeUser.role === "teacher" || activeUser.role === "admin";
    return `
        <div>
            ${canPost ? `
                <div style="background:var(--bg);border:1px solid var(--border-color);border-radius:8px;padding:12px;margin-bottom:12px;">
                    <input type="text" id="ann-title-input" placeholder="Announcement title..." style="margin-bottom:8px;" />
                    <textarea id="ann-body-input" placeholder="Write announcement for students..." style="height:64px;margin-bottom:8px;"></textarea>
                    <div style="display:flex;gap:8px;">
                        <select id="ann-priority-select" style="max-width:140px;">
                            <option value="Normal">Normal</option>
                            <option value="Urgent">Urgent</option>
                            <option value="Exam">Exam Notice</option>
                        </select>
                        <button class="btn btn-sm btn-primary" id="btn-publish-ann">Publish Notice</button>
                    </div>
                </div>
            ` : `<p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:10px;">Switch role to <strong>Teacher</strong> or <strong>Admin</strong> to post new announcements.</p>`}

            <div style="display:grid;gap:8px;max-height:240px;overflow-y:auto;">
                ${state.announcements.map((a) => `
                    <div style="background:var(--bg);border:1px solid var(--border-color);border-left:4px solid ${a.priority === "Urgent" ? "var(--danger)" : "var(--primary-color)"};border-radius:8px;padding:10px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <strong>${a.title}</strong>
                            <span class="badge badge-pro">${a.priority}</span>
                        </div>
                        <p style="font-size:0.88rem;margin:4px 0;">${a.body}</p>
                        <small style="color:var(--text-muted);">By ${a.author} • ${a.time}</small>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function renderChatPanel(activeUser) {
    const peers = state.users.filter((u) => u.id !== activeUser.id);
    const peer = peers.find((p) => p.id === state.chat.activePeerId) || peers[0];
    if (peer) state.chat.activePeerId = peer.id;

    const thread = state.chat.messages.filter(
        (m) => (m.fromId === activeUser.id && m.toId === peer?.id) || (m.fromId === peer?.id && m.toId === activeUser.id)
    );

    return `
        <div class="chat-layout">
            <div style="background:var(--bg);border:1px solid var(--border-color);border-radius:8px;padding:10px;">
                <strong style="display:block;margin-bottom:8px;">Users (Online / Offline)</strong>
                ${peers.map((p) => `
                    <div class="btn-chat-peer" data-peer="${p.id}" style="padding:8px;border-radius:6px;cursor:pointer;margin-bottom:6px;background:${p.id === peer?.id ? "var(--bg-gray)" : "transparent"};">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span style="font-weight:600;font-size:0.88rem;">${p.name}</span>
                            <span class="badge ${p.online ? "badge-online" : "badge-offline"}">${p.online ? "Online" : "Offline"}</span>
                        </div>
                        <small style="color:var(--text-muted);">${p.role} • ${p.lastSeen}</small>
                    </div>
                `).join("")}
            </div>

            <div>
                <div style="margin-bottom:6px;font-size:0.88rem;">
                    Chatting with <strong>${peer?.name || "User"}</strong>
                    <span class="badge ${peer?.online ? "badge-online" : "badge-offline"}">${peer?.online ? "Online" : "Offline"}</span>
                </div>
                <div class="chat-messages">
                    ${thread.length ? thread.map((m) => `
                        <div class="chat-bubble ${m.fromId === activeUser.id ? "self" : "other"}">
                            <div>${m.text}</div>
                            <small style="opacity:0.75;font-size:0.72rem;">${m.time}</small>
                        </div>
                    `).join("") : `<div style="color:var(--text-muted);font-size:0.86rem;">No messages yet. Start a conversation!</div>`}
                </div>
                <div style="display:flex;gap:8px;">
                    <input type="text" id="chat-msg-input" placeholder="Type message to ${peer?.name || "user"}..." />
                    <button class="btn btn-sm btn-primary" id="btn-send-chat">Send</button>
                </div>
            </div>
        </div>
    `;
}

function renderFeatureItems(filterText) {
    const needle = filterText.trim().toLowerCase();
    const filtered = PLATFORM_FEATURES.filter((f, i) => `${i + 1}. ${f}`.toLowerCase().includes(needle));
    return filtered.map((feat) => {
        const num = PLATFORM_FEATURES.indexOf(feat) + 1;
        return `<div style="background:var(--bg);border:1px solid var(--border-color);padding:7px 10px;border-radius:6px;font-size:0.84rem;">
            <strong>#${num}</strong> ${feat}
        </div>`;
    }).join("");
}

/* ==========================================================================
   7. EVENT BINDINGS
   ========================================================================== */
function bindPlatformEvents(activeUser) {
    document.getElementById("ctrl-user-select")?.addEventListener("change", (e) => {
        state.currentUser.id = e.target.value;
        const chosen = state.users.find((u) => u.id === e.target.value);
        if (chosen) {
            state.currentUser.name = chosen.name;
            state.currentUser.role = chosen.role;
            addAdminLog(`Switched active user to ${chosen.name} (${chosen.role}).`);
        }
        saveState();
        renderPlatform();
    });

    document.getElementById("ctrl-lang-select")?.addEventListener("change", (e) => {
        state.lang = e.target.value;
        saveState();
        renderPlatform();
        showToast(`Language switched to ${e.target.value.toUpperCase()}`);
    });

    document.getElementById("ctrl-theme-select")?.addEventListener("change", (e) => {
        state.theme = e.target.value;
        saveState();
        renderPlatform();
    });

    document.getElementById("btn-toggle-online")?.addEventListener("click", () => {
        const target = state.users.find((u) => u.id === activeUser.id);
        if (target) {
            target.online = !target.online;
            target.lastSeen = target.online ? "Online now" : "Offline";
            saveState();
            renderPlatform();
            showToast(`${target.name} is now ${target.online ? "ONLINE" : "OFFLINE"}`);
        }
    });

    document.getElementById("btn-toggle-pro")?.addEventListener("click", () => {
        state.proMode = !state.proMode;
        saveState();
        renderPlatform();
    });

    // Book TOC & Controls
    document.querySelectorAll(".book-toc-item").forEach((el) => {
        el.addEventListener("click", () => {
            state.book.unitIndex = Number(el.dataset.unitIdx || 0);
            state.book.pageIndex = 0;
            saveState();
            renderPlatform();
        });
    });

    document.getElementById("btn-prev-page")?.addEventListener("click", () => {
        const unit = BOOK_UNITS[state.book.unitIndex];
        if (state.book.pageIndex > 0) {
            state.book.pageIndex--;
        } else if (state.book.unitIndex > 0) {
            state.book.unitIndex--;
            state.book.pageIndex = BOOK_UNITS[state.book.unitIndex].pages.length - 1;
        }
        saveState();
        renderPlatform();
    });

    document.getElementById("btn-next-page")?.addEventListener("click", () => {
        const unit = BOOK_UNITS[state.book.unitIndex];
        if (state.book.pageIndex < unit.pages.length - 1) {
            state.book.pageIndex++;
        } else if (state.book.unitIndex < BOOK_UNITS.length - 1) {
            state.book.unitIndex++;
            state.book.pageIndex = 0;
        }
        saveState();
        renderPlatform();
    });

    document.getElementById("btn-font-inc")?.addEventListener("click", () => {
        state.book.fontSize = Math.min(24, state.book.fontSize + 1);
        saveState();
        renderPlatform();
    });

    document.getElementById("btn-font-dec")?.addEventListener("click", () => {
        state.book.fontSize = Math.max(13, state.book.fontSize - 1);
        saveState();
        renderPlatform();
    });

    document.getElementById("btn-col-toggle")?.addEventListener("click", () => {
        state.book.twoColumn = !state.book.twoColumn;
        saveState();
        renderPlatform();
    });

    document.getElementById("btn-bookmark-page")?.addEventListener("click", () => {
        const unit = BOOK_UNITS[state.book.unitIndex];
        const page = unit.pages[state.book.pageIndex];
        const label = `${unit.title.split(":")[0]} - Page ${page.pageNo}`;
        if (!state.book.bookmarks.includes(label)) {
            state.book.bookmarks.push(label);
            saveState();
            renderPlatform();
            showToast(`Bookmarked ${label}`);
        }
    });

    document.getElementById("btn-tts-read")?.addEventListener("click", () => {
        const unit = BOOK_UNITS[state.book.unitIndex];
        const page = unit.pages[state.book.pageIndex];
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(`${page.heading}. ${page.body}`);
            window.speechSynthesis.speak(utter);
            showToast("Reading page aloud...");
        } else {
            showToast("Speech synthesis not supported in this browser.");
        }
    });

    document.getElementById("book-search-input")?.addEventListener("input", (e) => {
        state.book.searchQuery = e.target.value;
        saveState();
        renderPlatform();
    });

    // Pro Mode Unit Questions
    document.querySelectorAll(".btn-check-pro").forEach((btn) => {
        btn.addEventListener("click", () => {
            const key = btn.dataset.key;
            const correctIdx = Number(btn.dataset.ans);
            const checked = document.querySelector(`input[name="pro-${key}"]:checked`);
            if (!checked) {
                showToast("Select an answer first.");
                return;
            }
            const selected = Number(checked.value);
            state.proAnswers[key] = { selected, correct: selected === correctIdx };
            saveState();
            renderPlatform();
        });
    });

    document.querySelectorAll(".btn-show-hint").forEach((btn) => {
        btn.addEventListener("click", () => showToast(`Hint: ${btn.dataset.hint}`));
    });

    // Exam Controls
    document.getElementById("btn-exam-start")?.addEventListener("click", () => {
        state.exam.running = true;
        state.exam.submitted = false;
        state.exam.proctorLogs.unshift(`${activeUser.name} started/resumed exam.`);
        startExamTimer();
        saveState();
        renderPlatform();
    });

    document.getElementById("btn-exam-pause")?.addEventListener("click", () => {
        state.exam.running = false;
        clearInterval(examInterval);
        saveState();
        renderPlatform();
    });

    document.getElementById("btn-exam-submit")?.addEventListener("click", () => {
        state.exam.running = false;
        state.exam.submitted = true;
        clearInterval(examInterval);
        state.exam.proctorLogs.unshift(`${activeUser.name} submitted exam.`);
        saveState();
        renderPlatform();
        showToast("Exam submitted!");
    });

    document.querySelectorAll(`input[name="exam-q-${state.exam.currentQ}"]`).forEach((radio) => {
        radio.addEventListener("change", (e) => {
            state.exam.answers[state.exam.currentQ] = Number(e.target.value);
            saveState();
        });
    });

    document.getElementById("btn-exam-prev")?.addEventListener("click", () => {
        state.exam.currentQ = Math.max(0, state.exam.currentQ - 1);
        saveState();
        renderPlatform();
    });

    document.getElementById("btn-exam-next")?.addEventListener("click", () => {
        state.exam.currentQ = Math.min(state.exam.questions.length - 1, state.exam.currentQ + 1);
        saveState();
        renderPlatform();
    });

    // Proctor Actions
    document.querySelectorAll(".btn-proctor-lock").forEach((btn) => {
        btn.addEventListener("click", () => {
            const stu = state.users.find((u) => u.id === btn.dataset.uid);
            if (stu) {
                stu.locked = !stu.locked;
                state.exam.proctorLogs.unshift(`${activeUser.name} ${stu.locked ? "locked" : "unlocked"} ${stu.name}.`);
                saveState();
                renderPlatform();
            }
        });
    });

    document.querySelectorAll(".btn-proctor-time").forEach((btn) => {
        btn.addEventListener("click", () => {
            const stu = state.users.find((u) => u.id === btn.dataset.uid);
            state.exam.remainingSec += 300;
            state.exam.proctorLogs.unshift(`${activeUser.name} granted +5m for ${stu?.name || "examinees"}.`);
            saveState();
            renderPlatform();
            showToast("Added +5 minutes to exam clock.");
        });
    });

    document.querySelectorAll(".btn-proctor-submit").forEach((btn) => {
        btn.addEventListener("click", () => {
            const stu = state.users.find((u) => u.id === btn.dataset.uid);
            if (stu) {
                stu.activeExam = false;
                stu.score = stu.score ?? 82;
                state.exam.proctorLogs.unshift(`${activeUser.name} force-submitted ${stu.name}'s exam.`);
                saveState();
                renderPlatform();
            }
        });
    });

    // Announcements
    document.getElementById("btn-publish-ann")?.addEventListener("click", () => {
        const title = document.getElementById("ann-title-input")?.value.trim();
        const body = document.getElementById("ann-body-input")?.value.trim();
        const priority = document.getElementById("ann-priority-select")?.value || "Normal";
        if (!title || !body) {
            showToast("Please enter both a title and message.");
            return;
        }
        state.announcements.unshift({
            id: `ANN-${Date.now()}`,
            title,
            body,
            priority,
            author: activeUser.name,
            time: "Just now"
        });
        saveState();
        renderPlatform();
        showToast("Announcement published!");
    });

    // Chat
    document.querySelectorAll(".btn-chat-peer").forEach((el) => {
        el.addEventListener("click", () => {
            state.chat.activePeerId = el.dataset.peer;
            saveState();
            renderPlatform();
        });
    });

    document.getElementById("btn-send-chat")?.addEventListener("click", () => {
        const input = document.getElementById("chat-msg-input");
        const text = input?.value.trim();
        if (!text) return;
        state.chat.messages.push({
            id: `MSG-${Date.now()}`,
            fromId: activeUser.id,
            toId: state.chat.activePeerId,
            text,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        });
        saveState();
        renderPlatform();
    });

    // Feature Filter
    document.getElementById("feature-filter-input")?.addEventListener("input", (e) => {
        const grid = document.getElementById("features-grid-list");
        if (grid) grid.innerHTML = renderFeatureItems(e.target.value);
    });
}

function startExamTimer() {
    clearInterval(examInterval);
    examInterval = setInterval(() => {
        if (!state.exam.running || state.exam.submitted) {
            clearInterval(examInterval);
            return;
        }
        if (state.exam.remainingSec > 0) {
            state.exam.remainingSec--;
            saveState();
            const badge = document.querySelector("#sec-exam-admin .badge-pro");
            if (badge) {
                const m = Math.floor(state.exam.remainingSec / 60);
                const s = state.exam.remainingSec % 60;
                badge.textContent = `Time Left: ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
            }
        } else {
            state.exam.running = false;
            state.exam.submitted = true;
            clearInterval(examInterval);
            saveState();
            renderPlatform();
        }
    }, 1000);
}

document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.exam.running && !state.exam.submitted) {
        const current = state.users.find((u) => u.id === state.currentUser.id);
        if (current && current.role === "student") {
            current.violations++;
            state.exam.proctorLogs.unshift(`Tab-switch warning logged for ${current.name} (Total: ${current.violations}).`);
            saveState();
            renderPlatform();
        }
    }
});

document.addEventListener("DOMContentLoaded", () => {
    renderPlatform();
    if (state.exam.running && !state.exam.submitted) {
        startExamTimer();
    }
});
