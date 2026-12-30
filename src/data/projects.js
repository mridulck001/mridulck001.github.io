export const projects = [
  {
    slug: 'sightline',
    featured: true,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    title: 'SightLine — Assistive Vision System',
    subtitle: 'Edge Vision-Language & Audio Hazard Alert System',
    domain: 'Edge AI · Computer Vision',
    categories: ['ai-ml', 'cv', 'iot-edge'],
    tech: ['Python', 'Florence-2', 'OpenCV', 'Piper TTS', 'Jetson Orin Nano'],
    summary:
      'Assistive vision pipeline for visually impaired users combining vision-language scene understanding with low-latency audio hazard alerts.',
    highlights: [
      'Multi-cue scene-change filtering (perceptual hashing, color histograms, spatial ROI)',
      '84.2% redundant inference suppression in evaluated test runs',
      '100% hazard recall on tested obstacle events',
      '~53% estimated battery runtime gain on Jetson Orin Nano',
    ],
    links: [
      { label: 'Live Demo', url: 'https://lovnishverma-imagecaptioningai.hf.space/', primary: true },
    ],
    caseStudy: {
      problem:
        'Running heavy vision-language models continuously on battery-powered edge devices drains power rapidly and floods users with repetitive audio descriptions when the scene has not changed.',
      goal:
        'Suppress redundant VLM calls while preserving rapid detection of approaching hazards and delivering concise offline speech feedback.',
      architecture:
        'Incoming camera frames pass through a lightweight OpenCV gating stage (perceptual hash delta, histogram shift, and central spatial ROI motion). Only significant frame changes trigger Florence-2 captioning and Piper TTS synthesis.',
      evaluation:
        'Evaluated across recorded indoor/outdoor navigation sequences: 84.2% redundant inference suppression, 100% recall on tested hazard events, and ~53% estimated battery improvement on Jetson Orin Nano.',
      limitations:
        'Evaluated on controlled test clips rather than large-scale clinical trials; lighting extremes and rapid camera shake still require threshold tuning.',
    },
  },
  {
    slug: 'dgsp',
    featured: true,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    title: 'Digital Gram Samadhan Portal',
    subtitle: 'Multilingual Rural E-Governance & Grievance Platform',
    domain: 'Applied AI · Backend Systems',
    categories: ['ai-ml', 'backend'],
    tech: ['Python', 'Flask', 'MongoDB', 'Sarvam AI', 'Socket.IO', 'JavaScript'],
    summary:
      'Multimodal rural e-governance platform featuring voice-to-text grievance registration across nine regional languages and automated SLA escalation.',
    highlights: [
      'Voice-based grievance registration across 9 regional languages via Sarvam AI',
      'Strict Role-Based Access Control (Citizen, Officer, Admin)',
      'Automated 7-day SLA escalation workflow',
      'Real-time Socket.IO status updates & media attachments',
    ],
    links: [
      { label: 'Live Demo', url: 'https://mridulck001-dgsp.hf.space/', primary: true },
      { label: 'GitHub', url: 'https://github.com/mridulck001/dgsp', primary: false },
    ],
    caseStudy: {
      problem:
        'Citizens in rural areas often face literacy and language barriers when submitting structured text grievances on conventional e-governance portals.',
      goal:
        'Enable regional voice-first complaint submission backed by accountable officer routing and SLA tracking.',
      architecture:
        'Flask backend with MongoDB persistence, Sarvam AI speech-to-text integration for 9 languages, RBAC middleware, Socket.IO event rooms, and an automated 7-day escalation scheduler.',
      evaluation:
        'Deployed as a working prototype on Hugging Face Spaces with end-to-end role workflows and real-time ticket lifecycle tracking.',
      limitations:
        'Speech transcription accuracy depends on background noise and external Sarvam AI API availability.',
    },
  },
  {
    slug: 'proctorpy',
    featured: true,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
    title: 'ProctorPy (proctorpy-vision-mridul)',
    subtitle: 'Published PyPI Library for OpenCV Proctoring & Privacy',
    domain: 'Open Source · PyPI Package',
    categories: ['cv', 'ai-ml'],
    tech: ['Python', 'OpenCV', 'NumPy', 'Haar Cascades', 'PyPI'],
    summary:
      'Open-source Python package on PyPI wrapping OpenCV into a clean ProctorVision API for gaze tracking, blink liveness, and privacy face blurring.',
    highlights: [
      'Installable via pip install proctorpy-vision-mridul',
      'Gaze direction & state-machine blink liveness detection',
      'Configurable Gaussian face blurring for privacy workflows',
      'Context-managed ProctorVision API with clean resource cleanup',
    ],
    links: [
      { label: 'PyPI Package', url: 'https://pypi.org/project/proctorpy-vision-mridul/', primary: true },
      { label: 'GitHub', url: 'https://github.com/mridulck001/proctorpy-opencv', primary: false },
    ],
    caseStudy: {
      problem:
        'Computer-vision proctoring and privacy prototypes often duplicate boilerplate OpenCV webcam loops, Haar cascade loading, and blink-counting logic.',
      goal:
        'Package reusable, lightweight CV primitives into a pip-installable Python library with minimal dependencies.',
      architecture:
        'Modular Python package exposing a context-managed ProctorVision class over OpenCV and NumPy, implementing state-machine blink tracking, gaze estimation heuristics, and ROI Gaussian blurring.',
      evaluation:
        'Published and installable from PyPI; verified across standard webcam streams with deterministic resource release.',
      limitations:
        'Uses Haar cascades for lightweight CPU execution, which is more sensitive to extreme head pose and poor lighting than deep landmark models.',
    },
  },
  {
    slug: 'smart-entry',
    featured: true,
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=900&q=80',
    title: 'NIELIT Smart Entry System',
    subtitle: 'QR-Code Access Control & Visitor Management',
    domain: 'Computer Vision · Dockerized App',
    categories: ['cv', 'backend', 'iot-edge'],
    tech: ['Python', 'Flask', 'Computer Vision', 'QR Code', 'Docker', 'Gunicorn'],
    summary:
      'QR-code facility access control and visitor management web system built for NIELIT Ropar with live camera verification and CSV reporting.',
    highlights: [
      'Live camera-based QR verification for IN/OUT tracking',
      'Role-based access control for security & admin staff',
      'Automated day-wise CSV attendance exports',
      'Containerized with Docker and Gunicorn',
    ],
    links: [
      { label: 'Live Demo', url: 'https://smart-entry-production-1.onrender.com/', primary: true },
      { label: 'GitHub', url: 'https://github.com/mridulck001/SMART-ENTRY-PRODUCTION', primary: false },
    ],
    caseStudy: {
      problem:
        'Manual paper-based visitor and trainee entry logs at training campuses are slow to audit and prone to transcription errors.',
      goal:
        'Provide a fast, camera-driven QR check-in/check-out workflow with exportable daily attendance records.',
      architecture:
        'Flask application served via Gunicorn inside Docker, handling QR payload validation, timestamped IN/OUT state transitions, RBAC, and CSV report generation.',
      evaluation:
        'Deployed on Render with live QR scanning and CSV export workflows.',
      limitations:
        'Free-tier cloud hosting may experience cold-start latency on initial requests.',
    },
  },
  {
    slug: 'multicrop-disease',
    featured: true,
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=900&q=80',
    title: 'Multi-Crop Disease Detection',
    subtitle: 'Transfer Learning Agricultural Diagnostics',
    domain: 'Deep Learning · Computer Vision',
    categories: ['ai-ml', 'cv'],
    tech: ['Python', 'TensorFlow', 'EfficientNet B0/B2/B3', 'Scikit-learn', 'Flask'],
    summary:
      'Computer-vision crop disease classifier covering eight regional crops (Apple, Corn, Peach, Pea, Plum, Potato, Strawberry, Tomato) with a Flask web interface.',
    highlights: [
      'Transfer learning experiments across EfficientNet B0, B2, and B3',
      'Class imbalance handling using computed class weights',
      '~80–90% validation accuracy across selected crop/model evaluations',
      'Flask + JavaScript diagnostic upload interface',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/mridulck001/Multidisease_classification', primary: true },
    ],
    caseStudy: {
      problem:
        'Early identification of foliar diseases across diverse regional crops is difficult without domain specialists.',
      goal:
        'Build a multi-crop image classification pipeline and lightweight web interface suitable for regional crop varieties.',
      architecture:
        'TensorFlow/Keras transfer learning pipeline comparing EfficientNet B0/B2/B3 backbones with class-weight balancing, served through a Flask inference endpoint.',
      evaluation:
        'Achieved ~80–90% accuracy across selected crop evaluation splits.',
      limitations:
        'Dataset-trained classifications are experimental decision-support aids and not clinically validated agronomic prescriptions.',
    },
  },
  {
    slug: 'mission-raftaar',
    featured: false,
    image: '/assets/mission-raftaar/practicals-1.webp',
    title: 'Mission RAFTAAR — AIoT & Electronics',
    subtitle: 'AI & IoT Intern · NIELIT Ropar & Govt. of Punjab',
    domain: 'IoT · Embedded Systems',
    categories: ['iot-edge'],
    tech: ['Arduino', 'ESP32 / ESP8266', 'Embedded C/C++', 'Sensors', 'Electronics'],
    summary:
      'Contributed to the Mission RAFTAAR initiative supporting AIoT and digital electronics practicals, Arduino/ESP32 testbeds, manuals, and teacher training.',
    highlights: [
      'Designed and tested Arduino & ESP32 sensor/actuator practicals',
      'Maintained Mission RAFTAAR portal content & technical documentation',
      'Supported hands-on AI/IoT practical sessions for teachers in Punjab',
    ],
    links: [
      { label: 'Official Website', url: 'https://www.missionraftaar.org/', primary: true },
    ],
  },
  {
    slug: 'smart-vision-attendance',
    featured: false,
    image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=900&q=80',
    title: 'Smart Vision Attendance System',
    subtitle: 'Multi-Face Recognition Access Control',
    domain: 'Computer Vision · Flask',
    categories: ['cv', 'backend'],
    tech: ['Python', 'OpenCV', 'Face Recognition', 'Flask', 'SQLite'],
    summary:
      'Camera-based gate scanner and attendance system supporting multi-face recognition, visitor ID logging, and CSV exports.',
    highlights: [
      'Simultaneous multi-face recognition in live video streams',
      'Gate scanner terminal with IN/OUT state logging',
      'SQLite persistence & day-wise CSV reports',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/mridulck001/SMART-VISION-ATTENDANCE-SYSTEM', primary: true },
    ],
  },
  {
    slug: 'proctored-exam',
    featured: false,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    title: 'AI-Powered Proctored Exam Platform',
    subtitle: 'Server-Side Computer Vision Proctoring',
    domain: 'Computer Vision · Thin-Client',
    categories: ['cv', 'ai-ml'],
    tech: ['Python', 'Flask', 'OpenCV', 'MediaPipe', 'Socket.IO'],
    summary:
      'Server-side CV proctoring architecture designed for low-spec 4 GB RAM client machines by offloading gaze and impersonation checks to Flask.',
    highlights: [
      'Gaze deviation & impersonation monitoring via MediaPipe/OpenCV',
      '94% gaze deviation accuracy reported on controlled test setup',
      'Thin-client Socket.IO frame streaming',
      'Transparently scoped for lighting & false-positive limitations',
    ],
    statusNote: 'Local Archive · Controlled Evaluation',
  },
  {
    slug: 'sms-guard',
    featured: false,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
    title: 'SMS Guard',
    subtitle: 'SMS Fraud & Scam Classification',
    domain: 'Applied ML · Mobile',
    categories: ['ai-ml'],
    tech: ['Python', 'XGBoost', 'Scikit-learn', 'Flutter', 'Dart'],
    summary:
      'Six-class SMS scam classification workflow (account-block, benign, fake-payment, impersonation, KYC scam, phishing) paired with a Flutter interface.',
    highlights: [
      '6-class threat taxonomy using XGBoost & Scikit-learn',
      '92.51% reported evaluation accuracy on test split',
      'Flutter & Dart mobile UI prototype',
    ],
    statusNote: 'Local Build · Prototype Archive',
  },
  {
    slug: 'face-grouping',
    featured: false,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
    title: 'Automatic Face Grouping',
    subtitle: 'Unsupervised DBSCAN Face Clustering',
    domain: 'Computer Vision · Unsupervised ML',
    categories: ['cv', 'ai-ml'],
    tech: ['Python', 'Flask', 'OpenCV', 'dlib', 'Scikit-learn', 'DBSCAN'],
    summary:
      'Flask application that detects, embeds, and clusters faces across photo collections and video frames without manual labeling.',
    highlights: [
      'Unsupervised DBSCAN clustering over facial embeddings',
      'Multi-person photo & sampled video frame extraction',
      'Identity-grouped web gallery output',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/nielitropar/unsupervised-face-clustering', primary: true },
    ],
  },
  {
    slug: 'sales-forecasting',
    featured: false,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    title: 'Retail Sales Forecasting & BigMart',
    subtitle: 'Regression Analytics & Flask Dashboard',
    domain: 'Data Science · Regression',
    categories: ['ai-ml', 'backend'],
    tech: ['Python', 'SQL', 'XGBoost', 'Random Forest', 'Scikit-learn', 'Flask', 'Plotly'],
    summary:
      'Retail demand forecasting workflows combining SQL extraction, seasonal EDA, and Random Forest / XGBoost regression models.',
    highlights: [
      'SQL extraction, outlier handling & seasonal EDA',
      'Model comparison across Linear Regression, Random Forest & XGBoost',
      'Interactive Flask + Plotly visualization dashboard',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/mridulck001/Sales-Forecasting-for-Retail-Chain', primary: true },
    ],
  },
  {
    slug: 'teacher-dashboard',
    featured: false,
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=900&q=80',
    title: 'Teacher Training Analytics Dashboard',
    subtitle: 'Statewide AI Lab & Training Telemetry',
    domain: 'Data Visualization · Web',
    categories: ['backend'],
    tech: ['Python', 'Flask', 'SQLite', 'Chart.js', 'Leaflet.js'],
    summary:
      'Interactive analytics dashboard tracking AI training cohorts across 23 districts with geospatial mapping and attendance exports.',
    highlights: [
      'District-level Leaflet.js geospatial visualization',
      'Cohort attendance & demographic charts via Chart.js',
      'Searchable records table with CSV export',
    ],
    links: [
      { label: 'Live Demo', url: 'https://aimlnielitropar.github.io/jan26/', primary: true },
    ],
  },
]
