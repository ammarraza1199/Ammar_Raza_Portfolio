export const resume = {
  personal: {
    name: "Ammar Raza",
    title: "Full Stack & AI Engineer",
    tagline: "I build production-grade systems — from real-time AI pipelines to scalable frontends — with a focus on measurable impact.",
    location: "Hyderabad, India",
    email: "ammarraza1199@gmail.com",
    linkedin: "https://www.linkedin.com/in/ammar-raza-06346a26b/",
    github: "https://github.com/ammarraza1199",
    phone: "+91-73377-26482",
    downloadUrl: "/resume.pdf",
    summary: "Full-Stack Engineer with 2+ years designing and shipping scalable products across React frontends, Node.js/FastAPI backends, and MongoDB/PostgreSQL databases. Proven impact in healthcare and HR-tech — building real-time AI applications, high-performance APIs, and reusable component libraries."
  },
  focusAreas: [
    {
      title: "Full-Stack Systems",
      desc: "React, Node.js, FastAPI, REST/GraphQL",
      icon: "Code"
    },
    {
      title: "AI-Driven Applications",
      desc: "LLMs, LangChain, multi-agent pipelines",
      icon: "Brain"
    },
    {
      title: "Scalable Backends",
      desc: "Microservices, Docker, CI/CD, PostgreSQL",
      icon: "Server"
    }
  ],
  metrics: [
    { value: 100, suffix: "+", label: "Concurrent AI sessions" },
    { value: 200, prefix: "<", suffix: "ms", label: "P95 API latency" },
    { value: 40, suffix: "%", label: "reduction in UI dev time" },
    { value: 80, suffix: "%", label: "reduction in manual effort" }
  ],
  techStack: {
    Frontend: ["React.js", "Next.js", "TypeScript", "JavaScript ES6+", "HTML5", "CSS3", "Tailwind CSS"],
    "State Management": ["Redux Toolkit", "RTK Query", "React Context API"],
    Backend: ["Node.js (Express)", "Python (FastAPI, Flask)", "REST APIs", "GraphQL", "WebSockets", "Microservices"],
    Testing: ["Jest", "React Testing Library", "Cypress (E2E)", "Pytest"],
    Databases: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Elasticsearch"],
    "DevOps & Build": ["Docker", "GitHub Actions (CI/CD)", "Vite", "Webpack", "AWS (EC2, S3)", "Git", "Linux"],
    Standards: ["WCAG 2.1 AA", "SOLID Principles", "Clean Architecture", "OOP Design Patterns"]
  },
  experience: [
    {
      role: "Full Stack & Embedded AI Developer",
      company: "Zerokost Healthcare",
      duration: "May 2025 – Present",
      location: "Hyderabad",
      contributions: [
        "Architected React + FastAPI dashboards supporting 100+ concurrent real-time AI medical conversations with <200ms P95 latency",
        "Built reusable React + TypeScript + Tailwind component library across 4 internal dashboards — reduced UI dev time by ~40%",
        "Designed RESTful OpenAPI-documented contracts across 3 concurrent feature streams",
        "Configured GitHub Actions CI/CD with Docker — reduced post-release bugs by ~25%",
        "PostgreSQL schema + indexing reduced read latency by 35% under production load"
      ],
      tech: ["React", "TypeScript", "Tailwind", "FastAPI", "PostgreSQL", "MongoDB", "Docker", "GitHub Actions"]
    },
    {
      role: "Research Intern — Full Stack Development",
      company: "RGES India",
      duration: "Dec 2024 – May 2025",
      location: "Belagavi",
      contributions: [
        "FastAPI async backend with Pytest (82% coverage) — improved API response time by 30%",
        "MongoDB compound indexing supporting sub-100ms queries across 50K+ records",
        "PostgreSQL join optimization — reduced report generation time by 45%",
        "Built AI chatbot APIs with JWT auth and role-based route guards consumed by React + Redux frontend",
        "Delivered 8 features across 4 two-week Agile sprints with zero production incidents"
      ],
      tech: ["FastAPI", "Python", "Pytest", "MongoDB", "PostgreSQL", "React", "Redux Toolkit", "JWT"]
    }
  ],
  projects: [
    {
      name: "AI Job Hunter Agent",
      slug: "ai-job-hunter",
      tagline: "Autonomous multi-agent system that discovers, filters, scores, and tracks job opportunities with AI.",
      overview: "The modern job market is fragmented, making manual searching time-consuming. The AI Job Hunter Agent provides a fully automated pipeline that discovers jobs across LinkedIn, Indeed, and Naukri, evaluating them against a candidate's resume using LLaMA 3 (via Groq).",
      problem: "Information overload from hundreds of daily postings, high time sensitivity for applications, and mental fatigue from manually matching resumes to job descriptions.",
      solution: "A modular micro-services architecture in Python using Playwright for stealth scraping and Groq AI for intelligent resume-to-job matching, missing skill identification, and tailored cover letter generation.",
      metrics: [
        "Processes 500+ daily job postings across 3 major platforms",
        "Filters jobs posted within last 24h for maximum leverage",
        "Automated deduplication across platforms and titles",
        "AI-generated match scores (0-100) and resume improvement suggestions",
        "Automated cover letter tailoring per specific job description"
      ],
      architecture: [
        "Intelligence: Groq AI Engine (LLaMA 3-8B-8192) for structured parsing",
        "Scraping: Playwright with stealth masks & session management",
        "Automation: Multi-agent Scraper Orchestrator for LinkedIn/Indeed/Naukri",
        "Persistence: Google Sheets API for real-time application tracking"
      ],
      technical: [
        "Anti-Bot Mastery: Playwright Stealth + cookie session caching",
        "Time Normalization: Custom NLP logic to standardize 'posted' strings",
        "Structured Extraction: AI-powered resume structured JSON parsing",
        "Scalability: Linear pipeline execution with robust retry handling"
      ],
      tech: ["Python", "Groq AI", "Playwright", "Google Sheets API", "LLaMA 3", "NLP"],
      mermaid: {
        architecture: `graph TD
    User([User]) --> CLI[Main CLI Entry]
    CLI --> RP[Resume Parser]
    RP --> Groq[Groq AI Engine]
    
    CLI --> Scrapers[Scraper Orchestrator]
    subgraph Scrapers_Group [Scrapers]
        Scrapers --> LinkedIn[LinkedIn Scraper]
        Scrapers --> Indeed[Indeed Scraper]
        Scrapers --> Naukri[Naukri Scraper]
    end
    
    LinkedIn --> Browser[(Playwright / Stealth)]
    Indeed --> Browser
    Naukri --> Browser
    
    Scrapers --> Processor[Data Processor]
    subgraph Processing [Processing & Analysis]
        Processor --> Filter[Time Filter <24h]
        Filter --> Dedupe[Deduplicator]
        Dedupe --> Matcher[AI Job Matcher]
        Matcher --> Groq
    end
    
    Processing --> Storage[Storage Service]
    Storage --> GSheet[(Google Sheets)]`,
        sequence: `sequenceDiagram
    participant U as User
    participant M as Main (main.py)
    participant RP as ResumeParser
    participant S as Scrapers
    participant JM as JobMatcher
    participant G as Groq AI
    participant GS as Google Sheets

    U->>M: Start (resume, query, loc)
    M->>RP: parse_resume(file)
    RP->>G: Extract structured JSON
    G-->>RP: Resume JSON
    RP-->>M: Resume Data

    M->>S: scrape(query, location)
    S->>S: Run Playwright (LinkedIn, Indeed, Naukri)
    S-->>M: Raw Job List

    M->>JM: process_and_store(resume, jobs)
    JM->>JM: Filter (recent) & Deduplicate
    
    loop For each unique job
        JM->>G: analyze_job(resume, job_desc)
        G-->>JM: Score, Missing Skills, Suggestions, Cover Letter
    end

    JM->>GS: write_jobs(analyzed_jobs)
    GS-->>JM: Success
    JM-->>M: Final Jobs List
    M-->>U: Done (Pipeline Complete)`
      }
    },
    {
      name: "Mock AI — AI Interview Platform",
      slug: "mock-ai",
      tagline: "Production SPA for AI-powered mock interviews with full testing coverage",
      liveDemo: "#",
      overview: "Full-stack interview simulation platform with AI-powered feedback, real-time sessions, and production-grade testing.",
      problem: "Developers lack accessible, realistic AI-driven mock interview tools with immediate, structured feedback.",
      solution: "React SPA with async FastAPI LLM pipeline, comprehensive test coverage, and Redis-based cost optimization.",
      metrics: [
        "38% reduction in initial bundle load time via Webpack code-splitting",
        "81% Jest test coverage across 14 critical UI components",
        "300+ weekly interview sessions handled",
        "30% reduction in LLM API costs via Redis caching",
        "6 regressions caught before production via Cypress E2E"
      ],
      architecture: [
        "Frontend: React Router + Redux Toolkit, Webpack with code-splitting",
        "Backend: FastAPI async LLM pipeline with Pytest integration tests",
        "Caching: Redis for LLM response caching",
        "SEO: Open Graph markup + meta tags"
      ],
      tech: ["React", "Redux Toolkit", "FastAPI", "Jest", "Cypress", "Webpack"]
    },
    {
      name: "HR Automation & AI Recruitment",
      slug: "hr-automation",
      tagline: "End-to-end recruitment automation reducing manual screening by 60%",
      overview: "Recruitment automation platform with AI-powered resume screening, candidate analytics, and interview simulation.",
      problem: "HR teams spend excessive time on manual resume screening and candidate evaluation.",
      solution: "LangChain pipeline with Chain-of-Responsibility pattern + GraphQL analytics layer + real-time Redux dashboard.",
      metrics: [
        "60% reduction in manual resume screening across 200+ weekly evaluations",
        "65% reduction in interviewer evaluation workload",
        "Sub-50ms candidate profile queries via MongoDB text indexing"
      ],
      architecture: [
        "AI Pipeline: OOP-based LangChain Chain-of-Responsibility pattern for LLM evaluation",
        "API Layer: GraphQL for candidate analytics dashboards",
        "State: Redux Toolkit + RTK Query for real-time dashboard updates",
        "DB: MongoDB with text indexing"
      ],
      tech: ["MERN", "Redux Toolkit", "FastAPI", "LangChain", "MongoDB", "Jest"]
    },
    {
      name: "Pharma Document Management",
      slug: "pharma-dms",
      tagline: "WCAG-compliant enterprise DMS with RBAC managing 1,000+ pharma records",
      overview: "Regulatory-compliant document management system for pharmaceutical records with role-based access and full audit trail.",
      problem: "Pharmaceutical teams need a compliant, secure, and auditable system for managing sensitive documents across approval cycles.",
      solution: "Full-stack DMS with RBAC, PostgreSQL full-text search, document versioning, and Jest-tested audit logic.",
      metrics: [
        "1,000+ pharmaceutical records managed",
        "<50ms query response with PostgreSQL full-text indexed metadata search",
        "90% Jest coverage on RBAC logic",
        "40% reduction in document approval cycle time",
        "Full regulatory compliance audit trail"
      ],
      tech: ["MERN", "PostgreSQL", "RBAC", "WCAG", "Jest"]
    },
    {
      name: "Insurance Verification & Automation Platform",
      slug: "insurance-automation",
      tagline: "A high-performance, privacy-first automated medical billing and information extraction platform using Local LLMs and OCR.",
      overview: "This system leverages state-of-the-art open-source OCR and Local LLMs to automate the ingestion of insurance documents, extracting critical ICD-10 diagnosis codes and enriching them with AI-generated CPT procedure descriptions—all while keeping sensitive Patient Health Information (PHI) entirely local.",
      problem: "Traditional medical document processing is slow, error-prone, and often exposes sensitive Patient Health Information (PHI) to third-party cloud services.",
      solution: "A decoupled architecture using EasyOCR and spaCy for local extraction, plus Ollama for local LLM inference—ensuring PHI never leaves the secure local environment while providing AI-grade medical code enrichment.",
      metrics: [
        "High-accuracy automated document ingestion with EasyOCR",
        "Structured data parsing for ICD-10 and patient demographics",
        "Zero-cost local AI insights for CPT descriptions using Ollama (Phi-3)",
        "React 19 interactive dashboard with real-time record filtering",
        "Asynchronous architecture with sub-100ms database reads"
      ],
      architecture: [
        "Backend: FastAPI (Async) + SQLAlchemy 2.0 + asyncpg",
        "Frontend: React 19 + Vite 8 + Modern CSS3",
        "Database: PostgreSQL 16 (Relational)",
        "AI Engine: Ollama (Phi-3) + EasyOCR + spaCy"
      ],
      tech: ["FastAPI", "React 19", "PostgreSQL", "Ollama", "EasyOCR", "spaCy"],
      mermaid: {
        architecture: `graph TD
    A[User / Client] -->|Upload Document| B[React Frontend]
    B -->|API Request| C[FastAPI Backend]
    C -->|Image Data| D[OCR Service - EasyOCR]
    D -->|Raw Text| E[NLP Analysis - spaCy/Regex]
    E -->|ICD-10 / Demographics| C
    C -->|CPT Code| F[LLM Service - Ollama/Phi-3]
    F -->|Medical Description| C
    C -->|Structured Data| G[(PostgreSQL DB)]
    G --> C
    C -->|Response| B`,
        workflow: `flowchart LR
    Start([Start]) --> Upload[Document Upload]
    Upload --> OCR[Text Extraction]
    OCR --> Extraction[Data Parsing & NER]
    Extraction --> AI[AI Context Enrichment]
    AI --> Store[Secure Storage]
    Store --> View[Dashboard Visualization]
    View --> End([End])`,
        sequence: `sequenceDiagram
    participant U as User
    participant F as Frontend (Vite/React)
    participant B as Backend (FastAPI)
    participant O as OCR (EasyOCR)
    participant L as LLM (Ollama)
    participant D as DB (PostgreSQL)

    U->>F: Upload Insurance Card/Form
    F->>B: POST /upload (File)
    B->>O: Extract Text from Image
    O-->>B: Raw Text
    B->>B: Parse ICD-10 & Patient Info
    B->>L: Query CPT Description (Ollama)
    L-->>B: JSON Description
    B->>D: Save Record
    D-->>B: Success
    B-->>F: JSON (Parsed Data + AI Insights)
    F-->>U: Display on Dashboard`
      }
    },
    {
      name: "Large Language of Life Models (LLLMS)",
      slug: "lllms",
      tagline: "In-silico computational biology platform for biological aging analysis and drug discovery.",
      overview: "Large Language of Life Models (LLLMS) is a state-of-the-art computational biology platform designed for in-silico simulation of biological experiments. It leverages Local LLMs and advanced statistical simulation to provide a digital laboratory for biological aging analysis, synthetic data generation, and drug discovery.",
      problem: "Biological research often faces high costs and ethical constraints in wet-lab testing, requiring secure, digital environments for simulating complex omics experiments.",
      solution: "A 'ZeroKost' premium platform featuring a decoupled React + FastAPI architecture. It utilizes local LLM inference (Ollama) to drive LifespanAI age prediction and Clinomics synthetic data generation, ensuring researchers can run sensitive experiments entirely on-premise.",
      metrics: [
        "LifespanAI module predicts biological age with SHAP gene importance analysis",
        "Clinomics Engine generates statistically valid synthetic multi-omics records",
        "Digital Drug Discovery module simulates drug perturbation experiments in-silico",
        "Modern glassmorphic UI with high-performance Framer Motion animations",
        "Sub-100ms API response times for local simulation metadata"
      ],
      architecture: [
        "Frontend: React + Vite + TypeScript (Zustand State Management)",
        "Backend: FastAPI (Python) + MongoDB (NoSQL)",
        "Inference: Local Ollama runtime (Phi-3, Llama 3)",
        "Visualization: Recharts & Plotly for scientific data insights"
      ],
      tech: ["React", "FastAPI", "MongoDB", "Ollama", "Zustand", "TailwindCSS", "Framer Motion"],
      mermaid: {
        architecture: `graph TD
    User["User (Web Browser)"]
    Frontend["Frontend (React + Vite)"]
    Backend["Backend (FastAPI)"]
    LLM["Ollama (phi3/llama3)"]
    DB[("MongoDB (Experiment Data)")]

    User <--> Frontend
    Frontend <--> Backend
    Backend <--> LLM
    Backend <--> DB`,
        layers: `graph BT
    subgraph Frontend_App ["Frontend Application"]
        UI["UI Components (Lucide/Framer Motion)"]
        State["State Management (Zustand/React Query)"]
        API_Client["API Services (Axios)"]
    end

    subgraph Backend_App ["Backend Application"]
        API["API Layer (FastAPI Routers)"]
        Ctrl["Controllers (Orchestration)"]
        Logic["Prompt Engine & Simulation"]
        Interface["LLM Interface (Ollama Client)"]
    end

    API_Client -.-> API
    UI --- State
    State --- API_Client
    API --- Ctrl
    Ctrl --- Logic
    Logic --- Interface`,
        workflow: `flowchart LR
    A[Upload Data] --> B[Configure Parameters]
    B --> C[Select AI Model]
    C --> D[Run Analysis]
    D --> E{LLM Success?}
    E -- Yes --> F[Parse Results]
    E -- No --> G[Simulation Fallback]
    F --> H[Visualize & Export]
    G --> H`,
        sequence: `sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant P as Prompt Engine
    participant L as Ollama (LLM)
    participant D as MongoDB

    U->>F: Submit Experiment
    F->>B: POST /api/p1/predict-age
    B->>D: Create Experiment Record
    B->>P: Build Scientific Prompt
    P-->>B: Prompt String
    B->>L: Generate Response (Ollama)
    L-->>B: Raw JSON Output
    B->>B: Parse & Validate JSON
    B->>D: Update Record (Complete)
    B-->>F: Experiment Results
    F->>U: Display Charts & Insights`
      }
    },
    {
      name: "Hospital Assistant Robot",
      slug: "hospital-robot",
      tagline: "Autonomous edge-AI robotics system for hospital navigation, crowd monitoring, and patient interaction.",
      overview: "A decentralized multi-process robotics system designed for hospital environments. It features real-time vision-based crowd analysis, multilingual NLU interaction, and autonomous motor control to assist patients and staff.",
      problem: "Busy hospital environments suffer from overcrowding, social distancing violations, and information bottlenecks at reception desks—requiring autonomous agents for assistance.",
      solution: "A Raspberry Pi-based robot using a tiered NLU hierarchy (LLaMA 3.1 fallback) and a YOLOv8 computer vision pipeline to autonomously monitor space and interact with patients in multiple languages (English, Hindi, Telugu).",
      metrics: [
        "Real-time YOLOv8 detection for crowd density and social distancing monitoring",
        "Autonomous line/queue detection using SciPy hierarchical clustering",
        "Multi-process orchestration ensures stable <500ms interaction latency",
        "Tiered NLU system with Groq Llama-3.1 for complex medical FAQs",
        "Reliable IPC handling 4 concurrent sub-systems (Vision, Audio, Interaction, Motor)"
      ],
      architecture: [
        "System: Decentralized Multiprocessing Architecture (Python)",
        "Vision: YOLOv8 + SciPy + Picamera2 on Raspberry Pi Edge Hardware",
        "Interaction: gTTS + Google STT + Llama 3.1 (via Groq Cloud API)",
        "Control: Serial over hardware GPIO /dev/ttyAMA0 for motor orchestration"
      ],
      tech: ["Python", "YOLOv8", "FastAPI", "Raspberry Pi", "LLaMA 3.1", "SciPy", "PyTorch"],
      mermaid: {
        architecture: `graph TD
    Start[System Start] --> CheckHealth[Run Health Check against Dependencies]
    CheckHealth -- Pass --> InitIPC[Initialize Queues & Multiprocess Events]
    CheckHealth -- Fail --> Abort[Abort Startup Sequence]
    
    InitIPC --> SpawnProc[Spawn Vision, Interaction, Audio, Motor]
    SpawnProc --> MonitorLoop[Supervision Loop check every 5s]
    
    MonitorLoop --> IsAlive{Are Essential Processes Alive?}
    IsAlive -- Yes --> MonitorLoop
    IsAlive -- No --> TriggerShutdown[Set shutdown_flag Event]
    TriggerShutdown --> Terminate[Gracefully Terminate All Child Processes]`,
        vision: `graph TD
    FrameInput[Picamera2 RGB Frame] --> YOLO[YOLOv8 Detection Engine]
    YOLO --> BBoxes[Extract 'Person' Bounding Boxes]
    BBoxes --> Centroids[Compute Euclidean Centroids x,y]
    
    Centroids --> Distance[Generate Matrix distances]
    Centroids --> Clus[Execute SciPy Clustering]
    BBoxes --> Count[Assess Count Density]
    
    Distance --> SDCheck{Violations Detected?}
    Clus --> QCheck{Cluster > Queue Threshold?}
    Count --> CrowdCheck{Count > Capacity?}
    
    SDCheck -- Yes --> AudioPlayFlag{audio_playing_flag Set?}
    QCheck -- Yes --> AudioPlayFlag
    CrowdCheck -- Yes --> AudioPlayFlag
    
    AudioPlayFlag -- No --> Cooldown{Has Time Cooldown Passed?}
    Cooldown -- Yes --> SendAudioRequest[Put warning mp3 alert in audio_queue]`,
        interaction: `graph TD
    Mic[Microphone Input Audio Buffers] --> SPL[Decibel Spike Check]
    Mic --> STT[Parallel API Request: En/Hi/Te]
    
    SPL -- dB > Threshold --> Cough[Dispatch sudden sound fx]
    
    STT --> Scoring[Aggregate Translation Arrays & Weight Confidence]
    Scoring --> MedCheck{Does it violate Medical Policy?}
    
    MedCheck -- Yes --> Block[Dispatch Local Warning MP3]
    MedCheck -- No --> ExitCheck{Is it a shutdown sequence?}
    
    ExitCheck -- Yes --> Term[Queue Goodbye & Global Terminate]
    ExitCheck -- No --> KBCheck{Does difflib identify FAQ/Dept?}
    
    KBCheck -- Yes --> FormatAns[Extract String Match]
    KBCheck -- No --> LLM[Llama 3.1 Strict Classification Query]
    
    LLM --> VerifyLLM{Did AI output valid ID?}
    VerifyLLM -- Yes --> FormatAns
    VerifyLLM -- No --> Fallback[Safe Unknown Catch]
    
    FormatAns --> TTS[Compile response logic & ping TTS generator]
    Fallback --> TTS
    Block --> TTS
    
    TTS --> QueueA[Drop output hash in audio_queue]
    QueueA --> MotorQ[Dispatch randomized gaze mapping in motor_queue]`,
        nlu: `graph TD
    A[User Speech Input] --> B(Speech-to-Text - STT)
    B --> C{Transcribed Text}

    C --> D{Is it a Medical Query?}
    D -- Yes --> E(Refusal Message - Medical Safety)

    D -- No --> F{Tier 1: Keyword-Based Interactions?}
    F -- Yes (Direct Match) --> G(Pre-defined Response from KB)

    F -- No --> H["Tier 2: Navigational Logic (Departments)?"]
    H -- Yes (Dept. Match) --> I(Location/Doctor Info from KB)

    H -- No --> J{Tier 3: LLM Fallback?}
    J -- Yes --> K(Send to Groq API - Llama 3.1)
    K --> L(Generative Response from LLM)

    G --> M[Formulate Audio Response]
    I --> M
    E --> M
    L --> M

    M --> N(Text-to-Speech - TTS)
    N --> O(Queue Audio for Playback)
    O --> P[Robot Speaks]`,
        workflow: `graph TD
    A[Start Main Process] --> B(Initialize Queues & Events)
    B --> C(Spawn Child Processes)
    C --> D{Process Alive Check}

    D -- All OK --> D
    D -- Essential Process Died --> F[Set Shutdown Flag]

    subgraph Vision Loop
        VP_Start(Vision Process Start) --> VP_Capture(Capture Frame)
        VP_Capture --> VP_Detect(Detect People - YOLOv8)
        VP_Detect --> VP_Analyze(Analyze Crowd/Distancing/Queues)
        VP_Analyze -- Trigger Audio --> Audio_Queue("audio_queue.put(message)")
    end

    subgraph Interaction Loop
        IP_Start(Interaction Process Start) --> IP_Listen(Listen for Speech / Noise)
        IP_Listen -- Noise Detected --> IP_Noise(Process Noise - e.g., cough)
        IP_Noise -- Trigger Audio --> Audio_Queue
        IP_Listen -- Speech Detected --> IP_STT(Speech-to-Text)
        IP_STT --> IP_NLU(Natural Language Understanding)
        IP_NLU -- Determine Response --> IP_TTS(Generate Response / Text-to-Speech)
        IP_TTS -- Trigger Audio --> Audio_Queue
        IP_NLU -- Determine Motor Action --> Motor_Queue("motor_queue.put(command)")
    end

    subgraph Audio Loop
        AP_Start(Audio Player Start) --> AP_Wait(Wait for audio_queue)
        AP_Wait -- Play Request --> AP_Play(Play Audio File)
        AP_Play -- Audio Started --> AP_Flag_Set("audio_playing_flag.set()")
        AP_Play -- Audio Finished --> AP_Flag_Clear("audio_playing_flag.clear()")
        AP_Flag_Clear --> AP_Wait
    end

    subgraph Motor Control Loop
        MC_Start(Motor Control Start) --> MC_Wait(Wait for motor_queue)
        MC_Wait -- Command Received --> MC_Execute(Execute Motor Command)
        MC_Execute --> MC_Wait
    end

    C --- VP_Start
    C --- IP_Start
    C --- AP_Start
    C --- MC_Start

    F --> G(Join Child Processes)
    G --> H(Exit Main Process)`,
        audio: `graph LR
    AQ[Dequeue packet from audio_queue] --> Parse{Determine Command}
    Parse -- play --> MP3Load[Index MP3 File Descriptor]
    Parse -- stop --> StreamClose[Kill active PyAudio Stream Frame]
    
    MP3Load --> Resample[Resample via PyDub to match Device Profile]
    Resample --> WavByte[Export into RAM bound WAV IO]
    WavByte --> StreamWrite[PyAudio writeframes execution chunk]
    
    StreamWrite -- Complete --> FQ[Inform audio_feedback_queue of track kill]
    StreamWrite -- Error --> FQ_Err[Alert audio_feedback_queue of Hardware IO dropout]`,
        motor: `graph TD
    MQ[Dequeue IPC motor_queue] --> ParseMotor[Sub-string parsing on ':']
    ParseMotor --> CheckRate{Check Temporal Delta < 0.5s ?}
    
    CheckRate -- Yes --> BlockRate[Process sleeps dynamically to buffer gap]
    CheckRate -- No --> Evaluate[Process Motor Degrees]
    BlockRate --> Evaluate
    
    Evaluate -- Angle > 5 --> SendR[Serial Encode 'R']
    Evaluate -- Angle < -5 --> SendL[Serial Encode 'L']
    Evaluate -- Base Offset --> SendC[Serial Encode 'C']
    
    SendR --> UpdateTimestamp[Update hardware sync time]
    SendL --> UpdateTimestamp
    SendC --> UpdateTimestamp`
      }
    }
  ],
  education: [
    {
      institution: "Jain College of Engineering (VTU)",
      degree: "B.E. Electronics & Communication Engineering",
      duration: "2021 – 2025",
      location: "Belagavi",
      cgpa: "8.68",
      coursework: "Data Structures & Algorithms, Operating Systems, OOP, Database Systems"
    }
  ],
  achievements: {
    certifications: [
      "Front-End Developer — freeCodeCamp",
      "Jest/RTL Testing — TestingJavaScript.com",
      "Ethical Hacking — NPTEL"
    ],
    awards: [
      "🏆 Patent Filed: IoT-Based Advanced Pet Safety Collar",
      "🥉 3rd Place — AICTE Innovation Exhibition",
      "🏅 SIH Internal Hackathon Winner"
    ]
  }
};
