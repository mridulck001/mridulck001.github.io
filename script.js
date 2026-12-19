// ============================================
// ORBITING AI + HARDWARE ICONS
// ============================================

function initOrbitingIcons() {
    const container = document.getElementById('rotatingIcons');
    if (!container) return;

    const svgBadge = (markup) =>
        `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${markup}</svg>`;

    const orbitNodes = [
        { type: 'img', src: 'assets/python.png', label: 'Python' },
        { type: 'svg', label: 'Arduino', svg: svgBadge('<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="8.5" cy="12" r="2.2"/><circle cx="15.5" cy="12" r="2.2"/><path d="M8.5 12h0M14.5 12h2M15.5 11v2"/>') },
        { type: 'svg', label: 'ESP32 / IoT', svg: svgBadge('<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="19" r="1"/><rect x="8" y="3" width="8" height="5" rx="1"/>') },
        { type: 'svg', label: 'Computer Vision', svg: svgBadge('<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>') },
        { type: 'img', src: 'assets/flask.png', label: 'Flask' },
        { type: 'svg', label: 'Edge AI', svg: svgBadge('<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>') },
        { type: 'img', src: 'assets/javascript.png', label: 'JavaScript' },
        { type: 'svg', label: 'Docker', svg: svgBadge('<rect x="3" y="10" width="4" height="4"/><rect x="8" y="10" width="4" height="4"/><rect x="13" y="10" width="4" height="4"/><rect x="8" y="5" width="4" height="4"/><path d="M2 15h19a3 3 0 0 1-3 4H6a4 4 0 0 1-4-4Z"/>') }
    ];

    const orbitItems = orbitNodes.map((node, index) => {
        const el = document.createElement('div');
        el.className = 'orbiting-icon';
        el.title = node.label;

        if (node.type === 'img') {
            const img = document.createElement('img');
            img.src = node.src;
            img.alt = node.label;
            img.onerror = function () {
                this.onerror = null;
                this.replaceWith(document.createTextNode(node.label.slice(0, 2).toUpperCase()));
            };
            el.appendChild(img);
        } else {
            el.style.color = 'var(--accent-primary)';
            el.innerHTML = node.svg;
        }

        container.appendChild(el);
        return {
            element: el,
            baseAngle: (Math.PI * 2 * index) / orbitNodes.length
        };
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getRadius = () => (window.innerWidth <= 768 ? 124 : 162);

    const renderOrbit = (elapsedSeconds) => {
        const radius = getRadius();
        const spin = elapsedSeconds * 0.45;

        orbitItems.forEach((item) => {
            const angle = item.baseAngle + spin;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const depth = (Math.sin(angle) + 1) / 2;
            const scale = 0.84 + depth * 0.24;
            const opacity = 0.6 + depth * 0.4;

            item.element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
            item.element.style.opacity = opacity.toFixed(2);
            item.element.style.zIndex = String(Math.round(depth * 10) + 1);
        });
    };

    if (reduceMotion) {
        renderOrbit(0);
        return;
    }

    const start = performance.now();
    const animate = (now) => {
        renderOrbit((now - start) / 1000);
        requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
}

// ============================================
// AI + IOT ARCHITECTURE INTERACTIVE LAYERS
// ============================================

const aiotLayers = {
    sensors: {
        kicker: 'Layer 01 · Physical Interface',
        title: 'Sensors, Circuits & Actuators',
        desc: 'Designing and wiring digital I/O circuits, sensor modules, motor controllers, and benchtop prototypes using simulation tools and physical testbeds before firmware deployment.',
        tags: ['Digital Electronics', 'Sensors & Actuators', 'Motor Controllers', 'Circuit Prototyping', 'Tinkercad', 'Wokwi'],
        applied: 'Mission RAFTAAR AIoT & Electronics Practicals, Hardware Robotics Prototypes'
    },
    embedded: {
        kicker: 'Layer 02 · Microcontroller Control',
        title: 'Embedded Firmware & IoT Telemetry',
        desc: 'Writing and debugging C/C++ firmware on microcontrollers and single-board computers to read real-time sensor streams, drive actuators, and transmit telemetry over Wi-Fi or serial interfaces.',
        tags: ['Arduino', 'ESP32 / ESP8266', 'Raspberry Pi', 'Embedded C/C++', 'Arduino IDE', 'IoT Automation'],
        applied: 'Mission RAFTAAR Arduino/ESP32 Practicals, NIELIT Ropar AIoT Hardware Systems'
    },
    edgeai: {
        kicker: 'Layer 03 · Perception at the Edge',
        title: 'Edge AI & Real-Time Computer Vision',
        desc: 'Running vision-language and computer vision pipelines close to the sensor, using lightweight scene-change filtering and spatial ROI analysis to minimize redundant inference and extend battery runtime.',
        tags: ['NVIDIA Jetson Orin Nano', 'Florence-2', 'OpenCV', 'MediaPipe', 'Piper TTS', 'Perceptual Hashing'],
        applied: 'SightLine Assistive Vision System, NIELIT Smart Entry QR Scanner, ProctorPy OpenCV'
    },
    software: {
        kicker: 'Layer 04 · Intelligence & Applications',
        title: 'Applied ML Pipelines & Web Backends',
        desc: 'Training classification, clustering, and forecasting models in Python and exposing them through secure Flask/FastAPI services, real-time dashboards, and containerized deployments.',
        tags: ['Python', 'TensorFlow / Keras', 'PyTorch', 'Scikit-learn', 'XGBoost', 'Flask', 'FastAPI', 'MongoDB', 'Docker'],
        applied: 'Digital Gram Samadhan Portal, Multi-Crop Disease Platform, HybridStack-MLP Research'
    }
};

function initAIoTArchitecture() {
    const nodes = document.querySelectorAll('.arch-node');
    const panel = document.getElementById('archDetailPanel');
    if (!nodes.length || !panel) return;

    const kickerEl = panel.querySelector('.arch-detail-kicker');
    const titleEl = document.getElementById('archDetailTitle');
    const descEl = document.getElementById('archDetailDesc');
    const tagsEl = document.getElementById('archDetailTags');
    const appliedEl = document.getElementById('archDetailProjects');

    const selectLayer = (key) => {
        const layer = aiotLayers[key];
        if (!layer) return;

        nodes.forEach((btn) => {
            const isMatch = btn.dataset.layer === key;
            btn.classList.toggle('active', isMatch);
            btn.setAttribute('aria-selected', String(isMatch));
        });

        kickerEl.textContent = layer.kicker;
        titleEl.textContent = layer.title;
        descEl.textContent = layer.desc;
        tagsEl.innerHTML = layer.tags.map((tag) => `<span>${tag}</span>`).join('');
        appliedEl.textContent = layer.applied;
    };

    nodes.forEach((btn) => {
        btn.addEventListener('click', () => selectLayer(btn.dataset.layer));
    });
}

// ============================================
// PROJECTS DATA & MULTI-DOMAIN FILTERING
// ============================================

const projects = [
    {
        id: 'sightline',
        spotlightOnly: true,
        title: 'SightLine – AI-Powered Assistive Vision System',
        subtitle: 'Edge Vision-Language & Audio Hazard Alert System',
        domainLabel: 'Edge AI · Computer Vision',
        categories: ['aiot-edge', 'computer-vision', 'ml-ai'],
        tech: ['Python', 'Florence-2', 'OpenCV', 'Piper TTS', 'NVIDIA Jetson Orin Nano'],
        description: 'AI-powered assistive vision system for visually impaired individuals combining vision-language scene understanding with audio hazard alerts.',
        features: [
            'Perceptual hashing, color histograms & spatial ROI filtering',
            '84.2% redundant inference suppression',
            '100% hazard recall on tested events',
            '~53% estimated battery runtime gain on Jetson Orin Nano'
        ],
        links: [
            { label: 'Live Demo', url: 'https://lovnishverma-imagecaptioningai.hf.space/', primary: true }
        ]
    },
    {
        id: 'raftaar',
        spotlightOnly: true,
        title: 'Mission RAFTAAR – AIoT & Electronics',
        subtitle: 'Technical Assistant · Govt. of Punjab & NIELIT Ropar',
        domainLabel: 'IoT · Embedded Systems',
        categories: ['aiot-edge'],
        tech: ['Arduino', 'ESP32 / ESP8266', 'Embedded C/C++', 'Sensors', 'Electronics'],
        description: 'Contributed as Technical Assistant supporting AIoT and electronics practicals, Arduino/ESP32 hardware setups, documentation, and teacher training sessions.',
        features: [
            'Arduino & ESP32 digital I/O and sensor integration practicals',
            'Electronics demonstrations & technical documentation',
            'Organized practical manuals and project resources',
            'Supported hands-on teacher training sessions'
        ],
        links: [
            { label: 'Official Website', url: 'https://www.missionraftaar.org/', primary: true }
        ]
    },
    {
        id: 'dgsp',
        spotlightOnly: false,
        title: 'Digital Gram Samadhan Portal',
        subtitle: 'Multilingual Rural E-Governance Platform',
        domainLabel: 'Applied AI · Backend Systems',
        categories: ['ml-ai', 'web-data'],
        tech: ['Python', 'Flask', 'MongoDB', 'Sarvam AI', 'Socket.IO', 'JavaScript'],
        description: 'Multimodal rural e-governance platform featuring AI-powered voice-to-text grievance registration across nine regional languages.',
        features: [
            'Multilingual voice-based grievance registration (9 languages)',
            'Strict Role-Based Access Control (RBAC)',
            'Automated 7-day SLA escalation workflow',
            'Socket.IO real-time dashboards & Cloudinary media storage'
        ],
        links: [
            { label: 'Live Demo', url: 'https://mridulck001-dgsp.hf.space/', primary: true },
            { label: 'GitHub', url: 'https://github.com/mridulck001/dgsp', primary: false }
        ]
    },
    {
        id: 'smart-entry',
        spotlightOnly: false,
        title: 'NIELIT Smart Entry System',
        subtitle: 'QR-Code Access Control & Visitor Management',
        domainLabel: 'Computer Vision · Dockerized App',
        categories: ['computer-vision', 'aiot-edge', 'web-data'],
        tech: ['Python', 'Flask', 'Computer Vision', 'QR Code', 'Docker', 'JavaScript'],
        description: 'QR-code-based facility access control and visitor management system engineered for NIELIT Ropar with live camera verification.',
        features: [
            'Live camera-based QR code verification',
            'Real-time visitor IN/OUT tracking & role-based access',
            'Automated day-wise CSV attendance exports',
            'Docker and Gunicorn production deployment'
        ],
        links: [
            { label: 'Live Demo', url: 'https://smart-entry-production-1.onrender.com/', primary: true },
            { label: 'GitHub', url: 'https://github.com/mridulck001/SMART-ENTRY-PRODUCTION', primary: false }
        ]
    },
    {
        id: 'multicrop',
        spotlightOnly: false,
        title: 'Multi-Crop Disease Detection & Advisory',
        subtitle: 'Transfer Learning Agricultural Diagnostics',
        domainLabel: 'Deep Learning · Computer Vision',
        categories: ['ml-ai', 'computer-vision'],
        tech: ['Python', 'TensorFlow', 'EfficientNet B0/B2/B3', 'Scikit-learn', 'Flask'],
        description: 'AI-based crop disease detection and advisory platform covering eight regional crops with lightweight web diagnosis.',
        features: [
            'Transfer learning across EfficientNet B0, B2, and B3',
            'Class imbalance handling via computed class weights',
            '~80–90% accuracy across selected model/crop evaluations',
            'Instant Flask + JS diagnostic and advisory interface'
        ],
        links: [
            { label: 'View Code', url: 'https://github.com/mridulck001/Multidisease_classification', primary: true }
        ]
    },
    {
        id: 'smart-vision-attendance',
        spotlightOnly: false,
        title: 'Smart Vision Attendance System',
        subtitle: 'Multi-Face Recognition Access Control',
        domainLabel: 'Computer Vision · Flask',
        categories: ['computer-vision', 'web-data'],
        tech: ['Python', 'OpenCV', 'Face Recognition', 'Flask', 'SQLite'],
        description: 'Camera-based attendance and gate access system supporting simultaneous multi-face recognition and visitor logging.',
        features: [
            'Simultaneous multi-face recognition in real time',
            'Gate scanner terminal & IN/OUT tracking',
            'Manual visitor logging with ID proof capture',
            'Admin dashboard with day-wise CSV exports'
        ],
        links: [
            { label: 'View Code', url: 'https://github.com/mridulck001/SMART-VISION-ATTENDANCE-SYSTEM', primary: true }
        ]
    },
    {
        id: 'proctorpy',
        spotlightOnly: false,
        title: 'ProctorPy (proctorpy-vision-mridul)',
        subtitle: 'Published PyPI Library for OpenCV Proctoring & Security',
        domainLabel: 'Published PyPI Package · Open Source',
        categories: ['computer-vision', 'ml-ai'],
        tech: ['Python', 'OpenCV', 'NumPy', 'Haar Cascades', 'PyPI'],
        description: 'Lightweight open-source Python library published on PyPI that wraps OpenCV into a clean ProctorVision API for gaze tracking, blink liveness detection, and privacy face blurring.',
        features: [
            'Installable via pip install proctorpy-vision-mridul',
            'Gaze direction & state-machine blink liveness detection',
            'Configurable Gaussian face blurring for privacy workflows',
            'Context-managed ProctorVision API & robust error handling'
        ],
        links: [
            { label: 'PyPI Package', url: 'https://pypi.org/project/proctorpy-vision-mridul/', primary: true },
            { label: 'GitHub', url: 'https://github.com/mridulck001/proctorpy-opencv', primary: false }
        ]
    },
    {
        id: 'proctoring',
        spotlightOnly: false,
        title: 'AI-Powered Proctored Exam Platform',
        subtitle: 'Server-Side Computer Vision Proctoring',
        domainLabel: 'Computer Vision · Edge-Friendly',
        categories: ['computer-vision', 'ml-ai'],
        tech: ['Python', 'Flask', 'OpenCV', 'MediaPipe', 'Socket.IO'],
        description: 'Server-side AI proctoring architecture optimized for low-resource client machines (4 GB RAM) by offloading CV inference to the backend.',
        features: [
            '94% accuracy in gaze deviation detection',
            'Impersonation & blink tracking via MediaPipe/OpenCV',
            'Thin-client Socket.IO streaming for low-spec hardware',
            'Real-time violation alerts and exam analytics'
        ],
        statusNote: 'Server-Side CV System · Local Archive'
    },
    {
        id: 'sms-guard',
        spotlightOnly: false,
        title: 'SMS Guard',
        subtitle: 'On-Device SMS Fraud Detection App',
        domainLabel: 'On-Device ML · Mobile',
        categories: ['ml-ai', 'aiot-edge'],
        tech: ['Python', 'XGBoost', 'Scikit-learn', 'Flutter', 'Dart'],
        description: 'Android application performing 100% on-device SMS fraud classification across six threat categories without external network calls.',
        features: [
            '92.51% classification accuracy across 6 fraud types',
            '100% on-device inference (zero network dependency)',
            'Custom semantic feature engineering pipeline',
            'Real-time threat alerts and live dashboard'
        ],
        statusNote: 'On-Device Mobile Build · Local Archive'
    },
    {
        id: 'orion',
        spotlightOnly: false,
        title: 'Orion — Agentic Voice Assistant',
        subtitle: 'Local LLM & System Automation Interface',
        domainLabel: 'Applied AI · Automation',
        categories: ['ml-ai', 'aiot-edge'],
        tech: ['Python', 'Local LLMs', 'LAM', 'STT / TTS', 'System APIs'],
        description: 'Voice-activated AI assistant leveraging local language models and Large Action Model workflows for real-time speech interaction and system automation.',
        features: [
            'Real-time speech-to-text & text-to-speech pipeline',
            'Voice-triggered system-level task execution',
            'Local LLM support for privacy-preserving commands',
            'Modular, extensible tool-calling architecture'
        ],
        statusNote: 'Local System Build · Private Repository'
    },
    {
        id: 'face-grouping',
        spotlightOnly: false,
        title: 'Automatic Face Grouping',
        subtitle: 'Unsupervised DBSCAN Face Clustering',
        domainLabel: 'Computer Vision · Unsupervised ML',
        categories: ['computer-vision', 'ml-ai'],
        tech: ['Python', 'Flask', 'OpenCV', 'dlib', 'Scikit-learn', 'DBSCAN'],
        description: 'Flask application that automatically detects, clusters, and organizes faces across photos and video frames without manual labeling.',
        features: [
            'Unsupervised DBSCAN face clustering (no training labels)',
            'Multi-person group photo face extraction',
            'Automated video frame sampling & clustering',
            'Clean web gallery grouping by identity cluster'
        ],
        links: [
            { label: 'View Code', url: 'https://github.com/nielitropar/unsupervised-face-clustering', primary: true }
        ]
    },
    {
        id: 'teacher-dashboard',
        spotlightOnly: false,
        title: 'Teacher Training Analytics Dashboard',
        subtitle: 'Statewide AI Lab & Training Telemetry',
        domainLabel: 'Data Visualization · Web',
        categories: ['web-data'],
        tech: ['Python', 'Flask', 'SQLite', 'Chart.js', 'Leaflet.js'],
        description: 'Interactive analytics dashboard tracking AI training programs across 23 districts with geospatial mapping and attendance monitoring.',
        features: [
            'Interactive Punjab district-level Leaflet.js map',
            'Attendance & performance tracking across cohorts',
            'Demographic breakdown charts via Chart.js',
            'Searchable records table with CSV export'
        ],
        links: [
            { label: 'Live Demo', url: 'https://aimlnielitropar.github.io/jan26/', primary: true }
        ]
    },
    {
        id: 'sales-forecasting',
        spotlightOnly: false,
        title: 'Retail Sales Forecasting System',
        subtitle: 'Predictive Analytics & Flask Dashboard',
        domainLabel: 'Data Science · Regression',
        categories: ['web-data', 'ml-ai'],
        tech: ['Python', 'SQL', 'XGBoost', 'Scikit-learn', 'Plotly', 'Flask'],
        description: 'End-to-end retail demand forecasting workflow combining SQL extraction, exploratory trend analysis, and regression models.',
        features: [
            'SQL data extraction & Python seasonal EDA',
            'Linear Regression, Random Forest & XGBoost models',
            'Interactive Flask + Plotly forecasting dashboard',
            'Model performance comparison metrics'
        ],
        links: [
            { label: 'View Code', url: 'https://github.com/mridulck001/Sales-Forecasting-for-Retail-Chain', primary: true }
        ]
    },
    {
        id: 'house-price',
        spotlightOnly: false,
        title: 'Indian House Price Prediction',
        subtitle: 'Machine Learning Valuation Pipeline',
        domainLabel: 'Data Science · ML',
        categories: ['web-data', 'ml-ai'],
        tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask'],
        description: 'Machine learning regression web application estimating Indian real estate prices using engineered location and structural features.',
        features: [
            'Feature engineering & outlier preprocessing pipeline',
            'Random Forest & regression model evaluation',
            'Interactive web prediction interface',
            'Market trend and valuation insights'
        ],
        links: [
            { label: 'View Code', url: 'https://github.com/mridulck001/Indian_House_Price_Prediction_Machine-Learning', primary: true }
        ]
    }
];

function renderProjects(filterCategory = 'all') {
    const container = document.getElementById('projectsContainer');
    const countEl = document.getElementById('projectCount');
    if (!container) return;

    const filtered = projects.filter((project) => {
        if (filterCategory === 'all') {
            return !project.spotlightOnly;
        }
        return project.categories.includes(filterCategory);
    });

    if (countEl) {
        const label = filtered.length === 1 ? 'project' : 'projects';
        countEl.textContent = `${filtered.length} ${label}`;
    }

    container.innerHTML = '';

    filtered.forEach((project) => {
        const card = document.createElement('article');
        card.className = 'project-card';

        const footerContent = project.links && project.links.length
            ? project.links
                  .map(
                      (link) =>
                          `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="project-link ${link.primary ? '' : 'secondary'}">${link.label} →</a>`
                  )
                  .join('')
            : `<span class="project-status-note">${project.statusNote || 'Engineering Build'}</span>`;

        card.innerHTML = `
            <div class="project-header">
                <div class="project-meta-row">
                    <span class="project-domain">${project.domainLabel}</span>
                </div>
                <h4 class="project-title">${project.title}</h4>
                <p class="project-subtitle">${project.subtitle}</p>
                <div class="tech-tags">
                    ${project.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
                </div>
            </div>
            <div class="project-body">
                <p class="project-description">${project.description}</p>
                <div>
                    <div class="features-title">Technical Highlights</div>
                    <ul class="feature-list">
                        ${project.features.map((f) => `<li>${f}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div class="project-footer">
                ${footerContent}
            </div>
        `;

        container.appendChild(card);
    });
}

function setupProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!filterBtns.length) return;

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });
}

// ============================================
// THEME TOGGLE (DARK DEFAULT, LIGHT SUPPORTED)
// ============================================

function setupThemeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) return;

    const iconEl = toggleBtn.querySelector('.theme-icon');
    const labelEl = toggleBtn.querySelector('.theme-label');

    const sunSvg = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>';
    const moonSvg = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>';

    const applyTheme = (theme) => {
        const isDark = theme === 'dark';
        document.documentElement.dataset.theme = theme;
        localStorage.setItem('theme', theme);
        toggleBtn.setAttribute('aria-pressed', String(isDark));
        toggleBtn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
        if (iconEl) iconEl.innerHTML = isDark ? sunSvg : moonSvg;
        if (labelEl) labelEl.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    };

    const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    applyTheme(current);

    toggleBtn.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    });
}

// ============================================
// NAVIGATION, MOBILE MENU & SCROLL SPY
// ============================================

function setupNavigation() {
    const header = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-links a[href^="#"]');

    const closeMenu = () => {
        if (!navLinks || !navToggle) return;
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    };

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });
    }

    links.forEach((link) => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            closeMenu();
        });
    });

    const sections = Array.from(links)
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    const onScroll = () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 36);
        }

        const scrollPos = window.scrollY + 130;
        let currentId = sections[0] ? sections[0].id : 'home';
        for (const sec of sections) {
            if (sec.offsetTop <= scrollPos) {
                currentId = sec.id;
            }
        }

        links.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ============================================
// COPY EMAIL & TOAST NOTIFICATION
// ============================================

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
        toast.classList.remove('visible');
    }, 2600);
}

function setupContactActions() {
    const copyBtn = document.getElementById('copyEmailBtn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email || 'mridulku225@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
            showToast(`Copied ${email} to clipboard`);
        } catch {
            showToast(`Email: ${email}`);
        }
    });
}

// ============================================
// SUBTLE ENTRANCE ANIMATIONS
// ============================================

function initAnimations() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof window.gsap === 'undefined') return;

    if (typeof window.ScrollTrigger !== 'undefined') {
        window.gsap.registerPlugin(window.ScrollTrigger);
    }

    window.gsap.from('.hero-text > *', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
    });
}

// ============================================
// INITIALIZE APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initOrbitingIcons();
    initAIoTArchitecture();
    renderProjects('all');
    setupProjectFilters();
    setupThemeToggle();
    setupNavigation();
    setupContactActions();
    initAnimations();
});
