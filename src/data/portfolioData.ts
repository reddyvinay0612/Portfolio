export interface Project {
  id: string;
  title: string;
  category: 'n8n Automation' | 'ML & XAI' | 'Full-Stack & AI';
  period: string;
  role?: string;
  metricPill: string;
  image: string;
  description: string;
  problem: string;
  architecture: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  diagramType: 'n8n-gym' | 'n8n-hotel' | 'camps' | 'housing' | 'ecowatt' | 'fintech' | 'skin' | 'resource-hub';
}

export interface TimelineEntry {
  id: string;
  type: 'Education' | 'Training' | 'Visit' | 'Hackathon';
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  details: string[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  partner?: string;
  period: string;
  date?: string;
  credentialId?: string;
  description: string;
  image: string;
  skills: string[];
  verificationBadge: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'VINAYPRAKASH',
    displayName: 'Vinayprakash',
    headline: 'Building full-stack web apps, explainable AI systems, and n8n workflow automations.',
    aboutParagraphs: [
      'I am a final-year B.E. Computer Science & Design student at PES Institute of Technology and Management, Shivamogga (Class of 2027, GPA 7.65 / 10.00), based in Kalaburgi, Karnataka, India.',
      'My engineering work focuses on practical, end-to-end systems: event-driven n8n workflow automations, calibrated machine learning pipelines with TreeSHAP explainability, and clean React, FastAPI, Flask, and Node.js applications.'
    ],
    location: 'Kalaburgi, Karnataka, India',
    email: 'vinayprakashvg@gmail.com',
    phone: '+91 9353642283',
    github: 'https://github.com/reddyvinay0612',
    linkedin: 'https://linkedin.com/in/vinayprakash-gummat-8495b3396',
    spokenLanguages: ['English', 'Kannada', 'Hindi'],
    availability: 'Open to Software & AI/ML Internships · 2027 Grad',
    gpa: '7.65 / 10.00',
  },

  heroStats: [
    { value: '8+', label: 'Shipped Projects' },
    { value: '13', label: 'n8n Production Workflows' },
    { value: '3', label: 'Competitive Hackathons' },
  ],

  projects: [
    {
      id: 'gym-whatsapp-n8n',
      title: 'Gym WhatsApp Automation System (n8n)',
      category: 'n8n Automation',
      period: 'Nov 2026',
      role: 'Automation & Full-Stack Developer',
      metricPill: '7 n8n Workflows',
      image: '/projects/gym-whatsapp-n8n.jpg',
      diagramType: 'n8n-gym',
      description:
        'Automated gym operations and WhatsApp member retention platform built with 7 modular n8n workflows, Google Sheets schemas, and a React + Vite Command Center UI.',
      problem:
        'Local gyms lose recurring renewals when attendance tracking, expiry follow-ups, and owner reporting rely on manual spreadsheets and ad-hoc messaging.',
      architecture:
        '7 decoupled n8n workflows (form triggers, cron schedules, Google Sheets data store, WhatsApp & Gmail nodes, global Error Trigger) paired with a 6-view React 19 + Vite Command Center UI.',
      technologies: ['n8n', 'React', 'Vite', 'Google Sheets', 'WhatsApp API', 'Webhooks'],
      highlights: [
        '7 modular workflows covering onboarding, check-in expiry warnings, renewal extensions, opt-outs, and global error alerts',
        'Scheduled 19:00 IST retention engine triggering expiry reminders, Day 1/7/21 check-ins, and 7-day absence nudges',
        'Nightly 21:00 IST owner summary email digest with direct tap-to-send wa.me follow-up links',
        'React 19 + Vite Command Center with Dashboard, Members, Front Desk, WhatsApp Queue, Owner Report, and Settings views',
      ],
      githubUrl: 'https://github.com/reddyvinay0612/Gym-WhatsApp-Automation-Using-n8n',
    },
    {
      id: 'smart-hotel-qr-n8n',
      title: 'Smart Hotel QR & Workflow Automation System (n8n)',
      category: 'n8n Automation',
      period: 'Nov 2026',
      role: 'System Architect & Developer',
      metricPill: '6 n8n Workflows',
      image: '/projects/smart-hotel-qr-n8n.jpg',
      diagramType: 'n8n-hotel',
      description:
        'Contactless QR hospitality platform replacing paper registers with 6 event-driven n8n webhook workflows across room bookings, dining, kitchen, billing, and feedback.',
      problem:
        'Small lodges and restaurants struggle with fragmented room-service requests, manual GST billing, split table orders, and delayed escalation of poor guest feedback.',
      architecture:
        'React 19 + QR code generator frontend communicating through a Node.js HMAC-authenticated webhook proxy (server.js) into 6 event-driven n8n workflows with Switch/If routing and SMTP/Gmail dispatch.',
      technologies: ['n8n', 'Node.js', 'React', 'QR Code', 'Webhooks', 'HMAC Auth'],
      highlights: [
        '6 event-driven workflows: booking confirmation, room-service routing, GST billing, feedback escalation, nightly summary, and dining split receipts',
        'Contactless QR ordering for lodge rooms and multi-guest restaurant tables with real-time kitchen & waiter dispatch',
        'Role-gated staff portals (Guest, Reception, Kitchen, Waiter, Admin, Owner) secured by Node.js SHA-256/HMAC sessions',
        'Automated low-rating escalation alerting management immediately while routing happy guests to review links',
      ],
      githubUrl: 'https://github.com/reddyvinay0612/Smart-Hotel-QR-Workflow-Automation-System-Using-n8n',
    },
    {
      id: 'camps-ml',
      title: 'CAMPS-ML — Academic Monitoring & Early-Warning System',
      category: 'ML & XAI',
      period: 'Nov 2026',
      role: 'Lead ML & Backend Engineer',
      metricPill: '98% Test Accuracy',
      image: '/projects/camps-ml.jpg',
      diagramType: 'camps',
      description:
        'Institutional early-warning platform predicting student failure risk with 98% accuracy (XGBoost), forecasting SGPA trajectories (R² = 0.966), and generating TreeSHAP faculty interventions.',
      problem:
        'Technical colleges identify at-risk students only after semester finals, missing early signals across internal assessments (CIE IA1–IA3) and attendance.',
      architecture:
        'Flask 3.0 + SQLAlchemy backend integrating leakage-free SMOTE + XGBoost classification, Gradient Boosting regression, TreeSHAP feature attributions, RBAC portals, Docker, and pytest.',
      technologies: ['Flask 3.0', 'XGBoost', 'TreeSHAP', 'SQLAlchemy', 'Docker', 'pytest'],
      highlights: [
        'XGBoost classifier with leakage-free SMOTE and 5-fold cross-validation achieving 98% test accuracy on early failure detection',
        'Next-semester SGPA trajectory regression engine achieving R² = 0.966 and MAE 0.28',
        'TreeSHAP diagnostics translating model attributions into actionable faculty mentorship remarks',
        'Full role-based access control (Admin, HoD, Faculty Mentor, Student), Docker support, and automated pytest coverage',
      ],
      githubUrl: 'https://github.com/reddyvinay0612/Centralized-Academic-Monitoring-and-Prediction-System-Using-Machine-Learning',
    },
    {
      id: 'house-price-prediction',
      title: 'Bharat House Price Estimator',
      category: 'ML & XAI',
      period: 'Sept 2026',
      role: 'Full-Stack & ML Architect',
      metricPill: 'R² = 98.94%',
      image: '/projects/bharat-house-price.jpg',
      diagramType: 'housing',
      description:
        'Indian real estate valuation platform combining 5-fold cross-validated XGBoost/GB models (R² = 98.94%, RMSE ₹9.73L on 13,320+ records), TreeSHAP waterfalls, and GIS maps.',
      problem:
        'Property valuations often act as opaque black boxes without transparent feature breakdowns, regional context, or financial sensitivity tools.',
      architecture:
        'React 18 + Tailwind CSS frontend consuming a FastAPI inference API backed by Scikit-Learn & XGBoost pipelines, TreeSHAP explainability, and Leaflet choropleth visualization.',
      technologies: ['React 18', 'FastAPI', 'XGBoost', 'Scikit-Learn', 'TreeSHAP', 'GIS Leaflet'],
      highlights: [
        '5-fold cross-validated champion regressor achieving R² = 98.94% and RMSE ₹9.73 Lakh across 13,320+ housing records',
        'TreeSHAP "Why This Price?" waterfall breakdown with Simple and Expert inspection modes',
        'Real-time 300ms debounced What-If sensitivity simulator and buy-vs-rent EMI amortization engine',
        'Interactive state-level GIS choropleth map and automated PDF valuation certificate export',
      ],
      githubUrl: 'https://github.com/reddyvinay0612/House-Price-Prediction',
    },
    {
      id: 'ecowatt-ai',
      title: 'EcoWatt AI — Smart Energy & Carbon Optimization System',
      category: 'ML & XAI',
      period: 'Ongoing Major Project',
      role: 'Full-Stack & Deep Learning',
      metricPill: 'PyTorch CNN-LSTM',
      image: '/projects/ecowatt-ai.jpg',
      diagramType: 'ecowatt',
      description:
        'Residential energy management system tracking live consumption, flagging load anomalies, and forecasting electricity usage using a hybrid PyTorch CNN-LSTM architecture.',
      problem:
        'Households lack real-time visibility into appliance-level load spikes, peak-tariff exposure, and resulting carbon footprints.',
      architecture:
        'FastAPI backend serving trained PyTorch CNN-LSTM sequence models and anomaly checks to a React + Vite + Axios telemetry dashboard.',
      technologies: ['FastAPI', 'PyTorch', 'CNN-LSTM', 'React', 'Vite', 'Keras'],
      highlights: [
        'Hybrid CNN-LSTM architecture capturing both local load patterns and multi-step temporal seasonality',
        'Real-time consumption monitoring with automated anomaly alerts for unexpected demand spikes',
        'Appliance-level carbon footprint estimation and tariff-aware cost reduction insights',
      ],
      githubUrl: 'https://github.com/reddyvinay0612/EcoWatt-Smart-Grid-System',
    },
    {
      id: 'fintech-fraud-prevention',
      title: 'AI-Driven Fraud Prevention | FinTech HackFest',
      category: 'Full-Stack & AI',
      period: 'July 2026',
      role: 'Hackathon Prototype',
      metricPill: '36-Hr National Hack',
      image: '/projects/fintech-fraud-prevention.jpg',
      diagramType: 'fintech',
      description:
        'Proactive pre-transaction security prototype countering Agentic AI mimicking human voice, typing cadence, and navigation to bypass passwords, 2FA, and facial auth.',
      problem:
        'Traditional authentication (passwords, OTP/2FA, static biometrics) is increasingly vulnerable to synthetic mimicry orchestrated by autonomous Agentic AI.',
      architecture:
        'End-to-end hackathon prototype combining behavioral anomaly scoring, backend transaction hold logic, and a monitoring interface that flags spoofed sessions prior to transfer.',
      technologies: ['Python', 'Agentic AI Defense', 'Biometric Analysis', 'FinTech Security'],
      highlights: [
        'Prototyped in a 36-hour national-level hackathon at NMAMIT, Karkala',
        'Pre-transfer risk evaluation layer checking synthetic voice & keystroke cadence signals',
        'Transaction hold & verification workflow designed to stop fraud before funds settle',
      ],
    },
    {
      id: 'skin-analyzer',
      title: 'AI Skin Condition Analyzer & Skincare Recommendations',
      category: 'ML & XAI',
      period: 'Completed',
      role: 'ML & Flask Developer',
      metricPill: '75% CNN Accuracy',
      image: '/projects/skin-analyzer.jpg',
      diagramType: 'skin',
      description:
        'Computer vision web app classifying skin conditions from facial images using TensorFlow/Keras CNNs (75% accuracy), OpenCV, MediaPipe, and Flask.',
      problem:
        'Users often lack accessible preliminary screening to map visible facial skin indicators to structured skincare routines.',
      architecture:
        'OpenCV and MediaPipe facial landmark preprocessing feeding cropped facial regions into a Keras/TensorFlow CNN served through a Flask web application.',
      technologies: ['Python', 'TensorFlow / Keras', 'CNN', 'OpenCV', 'MediaPipe', 'Flask'],
      highlights: [
        'Automated facial landmark & region-of-interest extraction via OpenCV and MediaPipe',
        'Custom-trained TensorFlow/Keras CNN achieving 75% multi-condition classification accuracy',
        'Flask web dashboard delivering predictions alongside tailored skincare recommendations',
      ],
    },
    {
      id: 'student-resource-hub',
      title: 'Student Resource Hub',
      category: 'Full-Stack & AI',
      period: 'Nov 2024',
      role: 'Team Lead (4 Members)',
      metricPill: 'Team Lead',
      image: '/projects/student-resource-hub.jpg',
      diagramType: 'resource-hub',
      description:
        'Collaborative student portal with authentication, categorized study material upload/download, and an integrated AI chatbot for adaptive learning.',
      problem:
        'College peers lacked a centralized, searchable repository for verified notes combined with instant concept explanations.',
      architecture:
        'HTML/CSS/JavaScript frontend connected to SQL-backed authentication and file storage, plus an adaptive AI chatbot endpoint.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'SQL', 'AI Chatbot API'],
      highlights: [
        'Led a 4-member engineering team via GitHub across UI, backend routes, and database schema',
        'Implemented user login, organized study material upload/download, and search filtering',
        'Integrated an interactive AI chatbot adapting explanations to student queries',
      ],
    },
  ] as Project[],

  timeline: [
    {
      id: 'edu-pesitm',
      type: 'Education',
      title: 'B.E. in Computer Science and Design',
      organization: 'PES Institute of Technology and Management (VTU)',
      location: 'Shivamogga, Karnataka',
      period: '2023 – June 2027 (Expected)',
      summary: 'Final-year undergraduate specializing in software engineering, AI/ML, and human-centered design. GPA: 7.65 / 10.00 (no backlogs).',
      details: [
        'Coursework: Data Structures & Algorithms, Object-Oriented Programming, Object-Oriented Design, DBMS, Web Technologies',
        'Concentrations: Technology and Design',
      ],
    },
    {
      id: 'exp-bosch',
      type: 'Training',
      title: 'Industrial Immersion — Industry 4.0 & IoT',
      organization: 'BOSCH Vocational Center (with V V Technologies)',
      location: 'Bengaluru, Karnataka',
      period: '7 Days Intensive',
      summary: 'Hands-on industrial skill development training in Industry 4.0 connected manufacturing, sensor networks, and smart automation.',
      details: [
        'Analyzed real-time connected industrial automation workflows and IoT telemetry architectures',
      ],
    },
    {
      id: 'exp-iisc',
      type: 'Visit',
      title: 'High-Performance Computing Industrial Visit',
      organization: 'Supercomputer Education and Research Centre (SERC), IISc',
      location: 'Bengaluru, Karnataka',
      period: 'Industrial Visit',
      summary: 'Explored supercomputing cluster architecture, parallel compute infrastructure, and large-scale scientific workloads.',
      details: [
        'Studied HPC hardware topologies and research computing applications',
      ],
    },
    {
      id: 'hack-all',
      type: 'Hackathon',
      title: 'Competitive Hackathons & Team Leadership',
      organization: 'NMAMIT Karkala · MCE Hassan · JNNCE Shivamogga',
      location: 'Karnataka, India',
      period: '2024 – 2026',
      summary: 'Competed across 3 regional & national hackathons and led a 4-member team building full-stack and FinTech AI prototypes under strict sprint deadlines.',
      details: [
        "HackFest 26' (NMAMIT, Karkala — 36-Hr National Hackathon): Prototyped Agentic AI fraud prevention",
        'MCE Hassan State-Level 6-Hr Hackathon (Nov 2024): Rapid sustainability & DevOps prototyping',
        'Student Resource Hub Hackathon (Nov 2024) & Sigma 2024 (JNNCE, Shivamogga): Led 4-person engineering sprint',
      ],
    },
  ] as TimelineEntry[],

  skillGroups: [
    {
      title: 'Languages',
      skills: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript', 'HTML5 / CSS3'],
    },
    {
      title: 'Frontend',
      skills: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Bootstrap'],
    },
    {
      title: 'Backend & APIs',
      skills: ['Node.js', 'FastAPI', 'Flask', 'Express.js', 'REST APIs', 'SQLAlchemy'],
    },
    {
      title: 'Automation',
      skills: [
        'n8n Workflow Automation',
        'Webhooks',
        'Scheduled Cron Workflows',
        'Google Sheets & WhatsApp',
      ],
    },
    {
      title: 'AI / ML & Vision',
      skills: [
        'PyTorch',
        'TensorFlow / Keras',
        'XGBoost',
        'Scikit-Learn',
        'TreeSHAP (XAI)',
        'CNN-LSTM',
        'OpenCV',
        'MediaPipe',
        'Pandas & NumPy',
      ],
    },
    {
      title: 'Databases & Tooling',
      skills: ['MySQL', 'SQLite', 'MongoDB', 'Docker', 'Git', 'GitHub', 'pytest', 'VS Code', 'Figma'],
    },
  ] as SkillGroup[],

  certifications: [
    {
      id: 'bosch-industry-iot',
      title: 'Industrial Immersion on I4.0 Solutions & IoT',
      issuer: 'Bosch Limited',
      partner: 'V V Technologies • Bosch Vocational Center',
      period: '7 Days Intensive',
      date: 'Nov 2024',
      description:
        'Skill Development Training in Industrial immersion on Industry 4.0 solutions and IoT at Bosch Vocational Center, Bengaluru.',
      image: '/certificates/cert-bosch-iot.jpg',
      skills: ['Industry 4.0', 'Industrial IoT', 'Smart Automation', 'Embedded Sensors'],
      verificationBadge: 'Verified by Bosch L&D',
    },
    {
      id: 'fullstack-mindenious',
      title: 'Full Stack Web Development',
      issuer: 'Mindenious',
      partner: '#startupindia • ISO 9001:2015 • MSME • Wipro DICE ID',
      period: '05-Apr-2025 to 04-May-2025',
      date: 'May 2025',
      credentialId: 'MIND-TRN-25E086',
      description:
        'Intensive training across modern React interfaces, Node.js/Express REST APIs, and SQL database connectivity.',
      image: '/certificates/cert-mindenious-fullstack.jpg',
      skills: ['React.js', 'Node.js', 'Express', 'REST APIs', 'SQL'],
      verificationBadge: 'Verified by Wipro DICE ID',
    },
    {
      id: 'nitte-hackfest',
      title: "HackFest 26' (36-Hour National Hackathon)",
      issuer: 'NMAM Institute of Technology',
      partner: 'NITTE Deemed to be University • Finite Loop Club',
      period: '17–19 April 2026',
      date: 'Apr 2026',
      description:
        "36-hour national-level hackathon sprint building real-time engineering solutions under rapid team execution.",
      image: '/certificates/cert-nitte-hackfest.jpg',
      skills: ['FinTech Hackathon', 'Rapid Prototyping', 'Team Collaboration'],
      verificationBadge: 'Verified by NMAMIT & Finite Loop',
    },
    {
      id: 'mce-hackathon',
      title: 'State-Level 6-Hour Hackathon',
      issuer: 'Malnad College of Engineering (MCE Hassan)',
      partner: 'Team DevOps • Affiliated to VTU Belagavi',
      period: '22 November 2024',
      date: 'Nov 2024',
      description:
        'State-level 6-hour sprint conducted by Team DevOps targeting rapid algorithmic and DevOps prototyping.',
      image: '/certificates/cert-malnad-hackathon.jpg',
      skills: ['Hackathon Sprint', 'DevOps Integration', 'Rapid Prototyping'],
      verificationBadge: 'Verified by MCE Hassan',
    },
    {
      id: 'pesitm-java-enterprise',
      title: 'Java for Enterprise: Developing Robust Solutions',
      issuer: 'PES Institute of Technology & Management',
      partner: 'PraloTech Solutions LLP, Bangalore',
      period: '24–26 October 2024',
      date: 'Oct 2024',
      description:
        '3-day Student Development Program covering enterprise Java patterns, OOP architecture, and scalable backends.',
      image: '/certificates/cert-pesitm-java.jpg',
      skills: ['Java Enterprise', 'OOP Principles', 'Backend Systems'],
      verificationBadge: 'Verified by PESITM & PraloTech',
    },
    {
      id: 'pesitm-cybersecurity',
      title: 'Unlocking Cybersecurity: Basics to Advanced Techniques',
      issuer: 'PES Institute of Technology & Management',
      partner: 'Cybersena (R&D) India Pvt Ltd, Belagavi',
      period: '28–29 April 2025',
      date: 'Apr 2025',
      credentialId: 'USN: 4PM23CG058',
      description:
        '2-day Student Development Program covering network defense fundamentals, vulnerability scanning, and threat mitigation.',
      image: '/certificates/cert-pesitm-cybersecurity.jpg',
      skills: ['Cybersecurity', 'Network Defense', 'Threat Mitigation'],
      verificationBadge: 'Verified by Cybersena R&D',
    },
  ] as Certification[],
};
