import { createEmailComposeUrl } from '../utils/contactLinks';

const emailAddress = 'ayushsinghal0703@gmail.com';
const emailComposeUrl = createEmailComposeUrl(emailAddress);

export const portfolioData = {
  site: {
    title: 'Ayush Singhal | AI-ML And Full-Stack Developer',
    siteName: 'Ayush Singhal Portfolio',
    description:
      'Portfolio of Ayush Singhal, an AI-ML and full-stack developer building intelligent web platforms, machine learning models, and data-driven applications.',
    keywords: [
      'Ayush Singhal',
      'AI ML developer',
      'Machine learning developer',
      'Python developer',
      'Flask developer',
      'Full stack developer',
      'TensorFlow',
      'Scikit-learn',
      'React portfolio',
      'Data science',
      'JIIT Noida',
    ],
    author: 'Ayush Singhal',
    defaultImage: '/Profile.webp',
  },
  profile: {
    name: 'Ayush Singhal',
    initials: 'AS',
    role: 'AI/ML Engineer | Full-Stack Developer',
    secondaryRole: 'Integrated CSE Student Building AI-Driven Full-Stack Applications',
    location: 'Delhi, India / JIIT Noida',
    email: emailAddress,
    phone: '+91 9310109974',
    githubUsername: 'Ayush1974-RGB',
    githubUrl: 'https://github.com/Ayush1974-RGB',
    linkedinUrl: 'https://www.linkedin.com/in/aayush-singhal-90011337a',
    instagramUrl: '',
    resumeUrl: '/Final_Resume.pdf',
    profileImage: '/Profile.webp',
    profileImageAvif: '/Profile.avif',
    profileImageFallback: '/Profile.jpg',
  },
  navigation: [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'Approach' },
    { id: 'skills', label: 'Skills' },
    { id: 'security', label: 'AI Focus' },
    { id: 'learning', label: 'Growth' },
    { id: 'projects', label: 'Projects' },
    { id: 'clubs', label: 'Volunteering' },
    { id: 'experience', label: 'Journey' },
  ],
  hero: {
    eyebrow: 'AI/ML Engineer / Full-Stack Developer',
    title: 'Ayush Singhal',
    subtitle: 'AI that moves from model to real-world product.',
    description:
      'I build intelligent, real-time products with Python, TensorFlow, React, and modern APIs.',
    whyMe:
      'From data and models to APIs and UI, I build the whole product.',
    badges: [
      'Python',
      'TensorFlow',
      'TensorFlow.js',
      'Scikit-learn',
      'XGBoost',
      'React',
      'Next.js',
      'Node.js',
      'FastAPI',
      'LangChain',
      'RAG',
    ],
    callouts: [
      {
        label: 'What I build',
        value: 'Real-time AI products connecting models, sensors, APIs, and clean interfaces.',
      },
      {
        label: 'Current focus',
        value: 'Agentic AI, RAG, and real-time ML with LangChain, LangGraph, Ollama, and TensorFlow.js.',
      },
      {
        label: 'Best fit',
        value: 'AI/ML and full-stack roles building useful, intelligent products.',
      },
    ],
  },
  keyHighlights: {
    label: 'Key Highlights',
    title: 'Built to solve. Measured in impact.',
    description:
      'AI projects, platform usage, and technical leadership at a glance.',
    items: [
      {
        value: '05+',
        label: 'Featured AI Projects',
        description: 'Skin analysis, prediction pipelines, and model-backed products.',
      },
      {
        value: '100+',
        label: 'Platform Users',
        description: 'PredictX makes machine learning predictions accessible to everyday users.',
      },
      {
        value: '50+',
        label: 'Concurrent Users',
        description: 'AI Derma delivers fast predictions to concurrent users.',
      },
      {
        value: '200+',
        label: 'Workshop Participants',
        description: 'Technical events, workshops, and student support.',
      },
    ],
  },
  about: {
    label: 'How I Work',
    title: 'I turn AI ideas into useful products.',
    introduction:
      'Models, APIs, and interfaces, designed as one connected experience.',
    mantra:
      'Smart systems. Reliable backends. Interfaces people enjoy using.',
    paragraphs: [
      'I am an Integrated CSE student building at the intersection of AI, machine learning, and full-stack development.',
      'I take ideas from data and model pipelines through APIs and databases to clear, responsive interfaces.',
    ],
    watermark: 'AI + FULL STACK',
    facts: [
      { label: 'Based in', value: 'Delhi, India' },
      { label: 'Core lens', value: 'AI + full-stack product engineering' },
    ],
    strengths: [
      {
        title: 'AI-ML foundations',
        description: 'Building TensorFlow and Scikit-learn models, from data preparation to prediction.',
      },
      {
        title: 'Backend and APIs',
        description: 'Connecting model inference to applications with Flask, FastAPI, and REST APIs.',
      },
      {
        title: 'Frontend delivery',
        description: 'Making complex workflows clear through responsive React interfaces.',
      },
    ],
  },
  securityFocus: {
    label: 'AI Focus',
    title: 'AI systems, from data to product.',
    introduction:
      'I work across models, data, APIs, and user-facing AI.',
    items: [
      {
        eyebrow: '01 / Models',
        title: 'Machine learning and deep learning',
        description:
          'Building prediction and image-analysis workflows with Scikit-learn and TensorFlow.',
      },
      {
        eyebrow: '02 / Data',
        title: 'Preprocessing and feature engineering',
        description: 'Preparing and shaping data through preprocessing and feature engineering.',
      },
      {
        eyebrow: '03 / APIs',
        title: 'Model inference services',
        description: 'Serving model inference through clear, responsive Flask and FastAPI APIs.',
      },
      {
        eyebrow: '04 / Product',
        title: 'Accessible full-stack AI experiences',
        description: 'Turning AI capabilities into accessible, responsive user experiences.',
      },
    ],
  },
  skills: {
    label: 'What I Use',
    categories: [
      {
        index: '01',
        title: 'Programming languages and developer tools',
        description:
          'Languages and everyday tools I use to build applications, experiment with models, and manage development workflows.',
        items: [
          'Python, Java, C, and C++',
          'JavaScript and TypeScript',
          'Git, GitHub, and Linux',
          'Jupyter Notebook',
        ],
      },
      {
        index: '02',
        title: 'AI, machine learning, and data',
        description:
          'Frameworks, libraries, and methods for model development, data preparation, computer vision, and agentic AI.',
        highlighted: true,
        items: [
          'TensorFlow, TensorFlow.js, Scikit-learn, XGBoost, and Random Forest',
          'OpenCV, Pandas, NumPy, Matplotlib, Seaborn, and SciPy',
          'Deep Learning, NLP, CNNs, and Pose Detection',
          'Agentic AI, LangChain, LangGraph, RAG, and Ollama',
        ],
      },
      {
        index: '03',
        title: 'Frontend, backend, and platforms',
        description:
          'Frameworks and services I use to connect responsive interfaces, APIs, real-time communication, and persistent data.',
        items: [
          'React, Next.js, HTML5, CSS3, Three.js, Tailwind CSS, and Streamlit',
          'Node.js, Express.js, Flask, and FastAPI',
          'REST APIs, Socket.IO, and WebSockets',
          'MySQL, SQLite, and MongoDB',
          'Android and Twilio',
        ],
      },
    ],
  },
  currentlyLearning: {
    label: 'Growth',
    title: 'Building what’s next in AI.',
    introduction:
      'Growing through agentic AI, real-time ML, and full-stack systems.',
    highlights: [
      {
        eyebrow: 'AGENTIC AI',
        title: 'LLM agents and orchestration',
        description:
          'Combining LangChain, LangGraph, RAG, and local Ollama models into practical AI workflows.',
      },
      {
        eyebrow: 'REAL-TIME ML',
        title: 'Pose detection and live inference',
        description:
          'Applying TensorFlow.js pose detection with Socket.IO and WebSocket data streaming.',
      },
      {
        eyebrow: 'FULL STACK',
        title: 'Modern application engineering',
        description:
          'Building product flows with React, Next.js, Node.js, Express.js, and FastAPI.',
      },
      {
        eyebrow: 'DATA & INTEGRATION',
        title: 'Connected application workflows',
        description:
          'Connecting MySQL, SQLite, and MongoDB with APIs and integrations like Twilio.',
      },
    ],
    note:
      'My focus: connect models, data, APIs, and interfaces into useful products.',
  },
  clubs: {
    label: 'Volunteer Experience',
    title: 'Leading, organizing, and helping others build.',
    introduction:
      'I support technical events, student learning, and teams that bring ideas to life.',
    overviewTitle: 'Technical leadership, from plan to delivery.',
    overviewDescription:
      'Workshops, coordination, and hands-on support for AI and programming communities.',
    stats: [
      { value: '02+', label: 'Club roles', valueClassName: 'text-foreground' },
      { value: '200+', label: 'Participants supported', valueClassName: 'text-accent' },
      { value: 'Many', label: 'Events volunteered', valueClassName: 'text-foreground' },
    ],
    focusAreas: [
      'Supporting technical events and workshops with setup, troubleshooting, participant guidance, and smooth execution.',
      'Volunteering across management work such as coordination, registrations, on-ground flow, communication, and event operations.',
      'Contributing to both AIML Hub and AI Tronics Hub through AI/programming activities, student support, and digital learning content.',
    ],
    roles: [
       {
        eyebrow: 'Leadership + operations',
        title: 'Chief of Execution',
        org: 'AI Tronics Hub',
        period: '2026- Present',
        location: 'Student technical and management community',
        summary:
          'Leading execution for AI Tronics Hub by coordinating planning, operations, event delivery, volunteer responsibilities, and technical support across club activities.',
        points: [
          'Coordinate event execution from planning to on-ground delivery across technical and management activities',
          'Assign responsibilities, track readiness, and help volunteers stay aligned during events',
          'Support technical workshops, programming sessions, and participant guidance when needed',
          'Contributed to online C++ workshops, practice-based learning, and digital technical content',
          'Worked on communication, logistics, troubleshooting, and post-event follow-up for smoother club operations',
        ],
        tags: ['Chief of Execution', 'Leadership', 'Operations', 'Technical Events', 'Management'],
      },
      {
        eyebrow: 'AI + event execution',
        title: 'AIML Hub Volunteer',
        org: 'AIML Hub',
        period: '2025',
        location: 'Technical and management events',
        summary:
          'Supported AIML Hub across technical sessions and event management work, helping with planning, setup, participant support, and smooth on-ground execution.',
        points: [
          'Volunteered in multiple AI-ML and programming events, workshops, and student activities',
          'Helped manage registrations, coordination, communication, setup, and event flow',
          'Guided participants during technical activities and supported troubleshooting during sessions',
          'Contributed to both technical delivery and management responsibilities so events could run smoothly',
        ],
        tags: ['AI-ML', 'Event Management', 'Workshops', 'Coordination'],
      },
     
    ],
  },
  projects: {
    label: 'Projects',
    title: 'Selected Projects',
    subtitle:
      'AI, real-time, and full-stack projects built for practical use.',
    items: [
      {
        index: '01',
        name: 'AI Derma AI Skin Analyzer',
        summary:
          'AI-powered skin analysis platform that detects common dermatological conditions from webcam and uploaded images.',
        description:
          'Developed an AI-powered skin analysis platform using TensorFlow CNN models, OpenCV, Flask, and React. The system supports webcam and uploaded images, real-time preprocessing, instant API-backed prediction feedback, and voice interaction for accessibility.',
        detail:
          'This project connects image preprocessing, deep learning inference, backend APIs, and a usable frontend into one applied AI workflow.',
        outcome:
          'Improved model accuracy by 12%, reduced inference time by 40%, supported 50+ concurrent users, and achieved low-latency predictions under one second.',
        thumbnail: {
          eyebrow: 'AI Healthcare',
          title: 'Skin Condition Analysis',
          meta: 'TensorFlow CNN with Flask and React',
          tags: ['TensorFlow', 'OpenCV', 'Flask', 'React'],
        },
        caseStudy: {
          problem:
            'Skin-image analysis is difficult for normal users because visual symptoms are hard to compare, manual checking is slow, and most ML demos stay inside notebooks instead of becoming usable tools.',
          solution:
            'Built a full-stack AI workflow where users can upload an image or use the webcam, the backend preprocesses the input, the TensorFlow CNN model performs prediction, and the React interface returns clear feedback quickly.',
          implementation:
            'The project combines OpenCV preprocessing, image resizing and normalization, Flask API endpoints, model inference handling, React upload/webcam flows, and voice interaction through STT/TTS so the experience is more accessible and interactive.',
          impact:
            'Improved model accuracy by 12%, reduced inference time by 40%, supported 50+ concurrent users, and created a more practical AI-healthcare demo with low-latency prediction feedback under one second.',
        },
        role: 'AI-ML & Full-Stack Developer',
        stack: [
          'TensorFlow',
          'CNN',
          'OpenCV',
          'Python',
          'Flask',
          'REST APIs',
          'React',
          'JavaScript',
          'HTML',
          'CSS',
          'Image Preprocessing',
          'STT/TTS',
        ],
        githubUrl: 'https://github.com/Ayush1974-RGB/Aiderma',
        liveUrl: '',
        featured: true,
        availability: 'Project demo / GitHub',
      },
      {
        index: '02',
        name: 'PredictX AI Portal',
        summary:
          'AI-powered web platform that helps users generate predictions without needing machine learning expertise.',
        description:
          'Built an AI-powered prediction portal using Scikit-learn, Python, and Flask. The platform includes multiple ML pipelines such as gold price prediction, credit card fraud detection, spam classification, and rainfall prediction, with modular APIs for inference, preprocessing, and result visualization.',
        outcome:
          'Enabled 100+ users to run predictions, improved model accuracy by up to 15% through feature engineering, and delivered API latency under one second.',
        thumbnail: {
          eyebrow: 'Prediction Platform',
          title: 'Multi-Model AI Portal',
          meta: 'Flask APIs for real-world prediction workflows',
          tags: ['Scikit-learn', 'Python', 'Flask', 'Pandas'],
        },
        caseStudy: {
          problem:
            'Many useful ML models are difficult for non-technical users to try because prediction logic, preprocessing, and evaluation usually remain scattered across notebooks, scripts, or separate demos.',
          solution:
            'Built a multi-model prediction portal with separate workflows for gold price prediction, credit card fraud detection, spam classification, and rainfall prediction, all exposed through a cleaner web interface.',
          implementation:
            'Created modular Flask API routes for preprocessing, feature handling, model loading, prediction responses, and result visualization. Each model pipeline was structured separately so new prediction use cases can be added without rewriting the whole system.',
          impact:
            'Made prediction workflows accessible to 100+ users, improved model accuracy by up to 15% through feature engineering, and kept API responses under one second for a smoother user experience.',
        },
        role: 'Machine Learning & Full-Stack Developer',
        stack: [
          'Scikit-learn',
          'Python',
          'Flask',
          'REST APIs',
          'Pandas',
          'NumPy',
          'Feature Engineering',
          'Model Inference',
          'Classification',
          'Regression',
          'HTML',
          'CSS',
          'JavaScript',
        ],
        githubUrl: 'https://github.com/Ayush1974-RGB/PredictX-AI-Portal',
        liveUrl: 'https://predict-x-ai-portal.vercel.app/login',
        availability: 'Live demo / GitHub',
      },
    ],
  },
  experience: {
    label: 'Why It Matters',
    title: 'Built, led, and learned along the way.',
    introduction:
      'A snapshot of my projects, leadership, education, and technical growth.',
    sidebarTitle: 'Learning meets delivery.',
    sidebarDescription:
      'Key milestones in AI projects, education, and technical leadership.',
    signalStats: [
      { value: '02', label: 'AI builds', valueClassName: 'text-foreground' },
      { value: '04', label: 'Core signals', valueClassName: 'text-accent' },
    ],
    highlights: [
      { value: '02', label: 'AI projects' },
      { value: '02+', label: 'Club roles' },
      { value: '01', label: 'Data science certification' },
    ],
    timeline: [
      {
        type: 'Leadership',
        title: 'Chief of Execution',
        org: 'AI Tronics Hub',
        period: '2026 - Present',
        location: 'Student technical and management community',
        summary:
          'Leading execution responsibilities for AI Tronics Hub by helping plan, coordinate, and deliver club activities across technical events, management tasks, and participant-facing operations.',
        points: [
          'Coordinate event execution from planning, task assignment, setup, live flow, and post-event follow-up',
          'Work with volunteers to manage logistics, communication, participant support, and readiness before sessions',
          'Support technical workshops, programming activities, troubleshooting, and learning-focused event delivery',
          'Bridge technical and management responsibilities so AI Tronics activities run smoothly and feel organized',
        ],
        tags: ['Chief of Execution', 'Leadership', 'AI Tronics Hub', 'Event Operations', 'Management'],
      },
      {
        type: 'Project',
        title: 'Applied AI and full-stack project development',
        org: 'AI Derma + PredictX AI Portal',
        period: 'March 2025 - present',
        location: 'Independent projects',
        summary:
          'Built AI-backed full-stack applications that connect trained models, preprocessing, Flask APIs, React interfaces, and fast prediction feedback.',
        points: [
          'Developed TensorFlow CNN and Scikit-learn workflows for real-world prediction use cases',
          'Integrated model inference with Flask APIs, frontend interfaces, and usable full-stack flows',
          'Improved accuracy, latency, and usability through preprocessing and modular backend design',
        ],
        tags: ['TensorFlow', 'Scikit-learn', 'Flask', 'React', 'Full Stack'],
      },
      {
        type: 'Experience',
        title: 'Technical and management volunteering',
        org: 'AIML Hub + AI Tronics Hub',
        period: '2025',
        location: 'Student communities',
        summary:
          'Supported technical workshops, management work, participant guidance, troubleshooting, C++ learning sessions, and educational content across club activities.',
        points: [
          'Volunteered in multiple technical and management events across AIML Hub and AI Tronics Hub',
          'Helped with coordination, registrations, setup, communication, participant support, and on-ground flow',
          'Supported online C++ workshops, technical troubleshooting, and digital learning content',
        ],
        tags: ['Workshops', 'Management', 'C++', 'Technical Support'],
      },
      {
        type: 'Education',
        title: 'Integrated CSE (B.Tech + M.Tech)',
        org: 'Jaypee Institute of Information Technology (JIIT), Noida',
        period: '2024 - 2029',
        location: 'Noida, India',
        summary:
          'Building computer science foundations while developing practical skills in AI, machine learning, Python, full-stack development, data science, and web-backed model deployment.',
        points: [
          'Studying integrated Computer Science Engineering',
          'Completed Senior Secondary PCM from SBV Senior Secondary School, Delhi in 2024',
          'Learning through coursework, projects, communities, and independent AI practice',
        ],
        tags: ['CSE', 'AI-ML', 'Python', 'Full Stack', 'Data Science'],
      },
    ],
    credentials: [
      'Complete Data Science, Machine Learning, DL, NLP Bootcamp',
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Hands-on projects and mathematical foundations',
    ],
    associations: ['Chief of Execution', 'AIML Hub', 'AI Tronics Hub', 'JIIT Noida', 'AI-ML Developer', 'Full-Stack Developer'],
  },
  contact: {
    label: 'How To Reach Me',
    title: "Let's build something useful.",
    ctaText: 'Have an idea? Let’s make it real.',
    cta: 'Have an idea? Let’s make it real.',
    description:
      'Open to AI/ML and full-stack opportunities. Reach out and let’s talk.',
    note: 'Email is best. Find me on GitHub and LinkedIn, or view my resume.',
    primaryActionLabel: 'Email Me',
    secondaryActionLabel: 'View Resume',
    highlight: 'Open to AI/ML, full-stack, and data-focused roles.',
    availabilityItems: [
      {
        label: 'Based In',
        value: 'Delhi, India / JIIT Noida',
      },
      {
        label: 'Looking For',
        value: 'AI/ML and full-stack opportunities',
      },
      {
        label: 'Response Time',
        value: 'Usually within 24 hours for email and LinkedIn outreach',
      },
    ],
    links: [
      {
        label: 'Email',
        value: emailAddress,
        href: emailComposeUrl,
        description: 'Best for direct outreach, interviews, internships, and project conversations.',
      },
      {
        label: 'GitHub',
        value: 'github.com/Ayush1974-RGB',
        href: 'https://github.com/Ayush1974-RGB',
        description: 'Review projects, source code, and the technical direction behind my AI-ML and full-stack work.',
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/aayush-singhal-90011337a',
        href: 'https://www.linkedin.com/in/aayush-singhal-90011337a',
        description: 'Connect professionally and view my profile in a recruiter-friendly format.',
      },
      {
        label: 'Resume',
        value: 'Preview resume',
        href: '/Final_Resume.pdf',
        description: 'Open my latest resume directly for a quick view of education, projects, skills, and experience.',
      },
    ],
  },
  footer: {
    note: 'Built to present AI-ML development, full-stack development, data science learning, project execution, and a clearer technical identity in one place.',
    socials: [
      { name: 'Email', url: emailComposeUrl },
      { name: 'GitHub', url: 'https://github.com/Ayush1974-RGB' },
      { name: 'LinkedIn', url: 'https://www.linkedin.com/in/aayush-singhal-90011337a' },
      { name: 'Resume', url: '/Final_Resume.pdf' },
    ],
  },
};
