/* ============================================================
   PROJECT DATA — Dhruvi Mishra Portfolio
   Source: GitHub READMEs + Resume
   ============================================================ */

const PROJECTS = {
  riskradar: {
    id: 'riskradar',
    title: 'RiskRadar',
    emoji: '🛡️',
    category: 'AI/ML Engineering · Full-Stack · FinTech',
    status: 'completed',
    timeline: 'Jul 2026 – Sep 2026',
    github: 'https://github.com/dhruvim-03/RiskRadar',
    live: null,
    overview: 'A real-time financial transaction fraud detection platform that identifies suspicious transactions, provides SHAP-powered prediction explanations, and monitors machine learning model drift over time.',
    shortDesc: 'Real-time fraud detection platform with XGBoost, SHAP explanations, and ML drift monitoring.',
    stack: ['Java 17', 'Spring Boot 3', 'Python', 'FastAPI', 'XGBoost', 'SHAP', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Docker Compose'],
    stackCategories: {
      'Backend': ['Java 17', 'Spring Boot 3', 'JWT Auth', 'RBAC'],
      'ML Service': ['Python', 'FastAPI', 'XGBoost', 'SHAP'],
      'Frontend': ['React', 'TypeScript'],
      'Database': ['PostgreSQL'],
      'DevOps': ['Docker', 'Docker Compose'],
    },
    problem: `Financial fraud detection faces three compounding challenges:

**Imbalanced datasets** — Fraudulent transactions are extremely rare (often <0.1% of transactions), making standard ML classifiers biased toward predicting "legitimate" for everything.

**Limited explainability** — Black-box ML models produce fraud scores without reasoning. Analysts cannot act on predictions they cannot understand, and regulatory compliance often requires explanation.

**Model degradation over time** — Financial patterns shift with seasons, economic events, and evolving fraud tactics. Models trained on historical data silently degrade, producing unreliable scores without any monitoring.`,
    solution: `RiskRadar addresses all three challenges through a multi-service architecture:

- **XGBoost with class-weight balancing** handles imbalanced training data, correctly identifying rare fraud patterns without overwhelming false positives.
- **SHAP (SHapley Additive exPlanations)** wraps every prediction with feature-level attribution scores, translating model internals into human-readable explanations for analysts.
- **PSI (Population Stability Index) drift monitoring** continuously compares current transaction distributions against baseline distributions, triggering retraining alerts when model reliability degrades.
- **Spring Boot** handles authentication, authorization, transaction ingestion, and analyst workflow orchestration.
- **FastAPI** serves the ML inference layer with low latency, isolated from the business logic service.`,
    features: [
      'Real-time fraud scoring via REST API',
      'LOW / MEDIUM / HIGH risk classification',
      'SHAP feature-importance explanations per prediction',
      'Leakage-safe feature engineering pipeline',
      'PSI-based model drift monitoring',
      'JWT authentication with role-based access',
      'Model retraining workflow with version history',
      'Analyst dashboard with transaction explorer',
      'Containerized multi-service deployment',
      'Audit logs for all predictions and analyst actions',
    ],
    architecture: `The system consists of three primary services orchestrated via Docker Compose:

1. **Spring Boot Core Service** — Handles all business logic: user authentication (JWT), role-based access control, transaction ingestion API, analyst dashboard API, model version management, and drift alerts. Acts as the orchestration layer, forwarding transaction feature vectors to the FastAPI ML service.

2. **FastAPI ML Inference Service** — A Python microservice that receives preprocessed feature vectors, runs XGBoost inference, computes SHAP values, and returns structured fraud scores with explanations. Independently deployable and scalable.

3. **React TypeScript Frontend** — An analyst-facing dashboard for reviewing flagged transactions, exploring SHAP explanations, monitoring drift metrics, and managing model versions.

4. **PostgreSQL Database** — Stores transaction records, user accounts, model metadata, drift metrics, and audit logs.`,
    diagrams: [
      {
        title: 'System Architecture',
        code: `graph TB
    subgraph Client["🖥️ Client Layer"]
        React["React + TypeScript Dashboard"]
    end

    subgraph SpringBoot["☕ Spring Boot Core (Java 17)"]
        Auth["JWT Auth & RBAC"]
        TxAPI["Transaction Ingestion API"]
        AnalystAPI["Analyst Dashboard API"]
        DriftMonitor["PSI Drift Monitor"]
        ModelMgr["Model Version Manager"]
        TxService["Transaction Service"]
    end

    subgraph MLService["🐍 FastAPI ML Service (Python)"]
        FeatureEng["Feature Engineering\\n(Leakage-Safe)"]
        XGBoost["XGBoost Classifier"]
        SHAPExplainer["SHAP Explainer"]
        PredAPI["Prediction API /predict"]
    end

    subgraph DB["🗄️ PostgreSQL"]
        TxTable["Transactions"]
        UserTable["Users & Roles"]
        ModelTable["Model Versions"]
        DriftTable["Drift Metrics"]
        AuditTable["Audit Logs"]
    end

    React -->|"REST API"| Auth
    React -->|"Dashboard calls"| AnalystAPI
    Auth --> TxAPI
    TxAPI --> TxService
    TxService -->|"Feature vector"| PredAPI
    PredAPI --> FeatureEng
    FeatureEng --> XGBoost
    XGBoost --> SHAPExplainer
    SHAPExplainer -->|"Score + SHAP values"| TxService
    TxService --> TxTable
    TxService --> AuditTable
    DriftMonitor --> DriftTable
    ModelMgr --> ModelTable
    Auth --> UserTable

    style Client fill:#21223a,stroke:#4a4e69,color:#f0e8e2
    style SpringBoot fill:#1e1f35,stroke:#4a4e69,color:#f0e8e2
    style MLService fill:#1a1b2e,stroke:#9a8c98,color:#f0e8e2
    style DB fill:#21223a,stroke:#4a4e69,color:#f0e8e2`
      },
      {
        title: 'ML Prediction Pipeline',
        code: `sequenceDiagram
    participant A as Analyst/API
    participant SB as Spring Boot
    participant FE as Feature Engineering
    participant XGB as XGBoost Model
    participant SHAP as SHAP Explainer
    participant DB as PostgreSQL

    A->>SB: POST /api/transactions (raw transaction)
    SB->>SB: Validate JWT + RBAC
    SB->>FE: Send transaction features
    FE->>FE: Engineer leakage-safe features
    FE->>XGB: Preprocessed feature vector
    XGB->>XGB: Gradient boosted inference
    XGB->>SHAP: Prediction + model internals
    SHAP->>SHAP: Compute Shapley values
    SHAP-->>SB: {score, risk_level, shap_values}
    SB->>DB: Persist transaction + prediction
    SB->>DB: Write audit log
    SB-->>A: {fraud_score, risk_level, explanations}`
      },
      {
        title: 'Model Drift Monitoring (PSI)',
        code: `flowchart TD
    A["New Transactions Batch"] --> B["Extract Feature Distributions"]
    B --> C["Compare vs Baseline Distribution"]
    C --> D{{"PSI Calculation"}}
    D -->|"PSI < 0.1"| E["✅ Stable — No Action"]
    D -->|"0.1 ≤ PSI < 0.2"| F["⚠️ Moderate Drift — Alert Analyst"]
    D -->|"PSI ≥ 0.2"| G["🚨 Significant Drift — Trigger Retraining"]
    F --> H["Log Drift Event"]
    G --> H
    H --> I["Update Drift Dashboard"]
    G --> J["Initiate Model Retraining Pipeline"]
    J --> K["Evaluate New Model"]
    K --> L{{"Performance Improvement?"}}
    L -->|"Yes"| M["Deploy New Model Version"]
    L -->|"No"| N["Keep Current Model + Alert"]
    M --> O["Update Baseline Distribution"]`
      },
      {
        title: 'README · System Architecture',
        code: `flowchart TB
    U(["Analyst / Admin<br/>(Browser)"])
    subgraph FE["FRONTEND — React + Vite + TypeScript"]
      direction TB
      FE1["Pages: Login · Register · Dashboard<br/>Transactions · Detail · Drift · Admin"]
      FE2["Axios client + JWT interceptors<br/>ProtectedRoute (role guard)"]
    end
    subgraph BE["BACKEND — Spring Boot 3 (Java 17) · PUBLIC"]
      direction TB
      BE1["Controllers<br/>Auth · Transaction · Dashboard · Drift · Model"]
      BE2["Services<br/>FeatureEngineering · MlClient · DriftMonitoring · Model"]
      BE3["Repositories (Spring Data JPA)"]
      BE4["Security: JWT filter · BCrypt · @PreAuthorize"]
      BE1 --> BE2 --> BE3
      BE4 -. protects .-> BE1
    end
    subgraph ML["ML SERVICE — FastAPI · INTERNAL ONLY"]
      direction TB
      ML1["/score · /train · /model/info"]
      ML2["XGBoost model + SHAP TreeExplainer<br/>(loaded in memory at startup)"]
      ML1 --> ML2
    end
    DB[("PostgreSQL 15<br/>users · transactions · fraud_scores<br/>drift_metrics · model_versions")]
    ART[["Model Artifacts<br/>ml-service/models/v{n}/"]]
    U ==>|HTTPS| FE
    FE ==>|REST/JSON + JWT| BE
    BE ==>|REST/JSON + internal API key| ML
    BE3 ==>|JDBC| DB
    ML2 ==>|reads / writes| ART
    ML -.->|"registers new version (callback)"| BE`
      },
      {
        title: 'README · ML Training Pipeline',
        code: `flowchart TB
    A[("ULB Credit Card Fraud<br/>284,807 transactions · 492 fraud")] --> B["Preprocessing"]
    B --> C["Feature engineering<br/>(shared feature_engineering.py)"]
    C --> D["Temporal train / test split<br/>(no shuffling across time)"]
    D --> E["Baseline: Logistic Regression"]
    D --> F["Production: XGBoost<br/>scale_pos_weight tuned via CV"]
    E --> G["Evaluation"]
    F --> G
    G --> H["PR-AUC (primary) · Precision · Recall<br/>Confusion matrix"]
    F --> I["Fit SHAP TreeExplainer"]
    H --> J["Serialize model + explainer"]
    I --> J
    J --> K["models/v{n}/ + model_versions row"]
    K --> L["FastAPI /score<br/>(model held in memory)"]`
      },
      {
        title: 'README · Backend Structure',
        code: `flowchart TB
    C["Controllers<br/>Auth · Transaction · Dashboard · Drift · Model"] --> S["Services<br/>Auth · Transaction · FeatureEngineering<br/>MlClient · Dashboard · DriftMonitoring · Model"]
    S --> R["Repositories<br/>User · Transaction · FraudScore<br/>DriftMetric · ModelVersion"]
    R --> E["Entities<br/>User · Transaction · FraudScore<br/>DriftMetric · ModelVersion"]
    E --> DB[("PostgreSQL")]
    S --> ML["ML Service via MlClient"]
    SEC["Security<br/>JwtAuthFilter · JwtUtil · SecurityConfig"] -.-> C
    EX["GlobalExceptionHandler"] -.-> C`
      }
    ],
    folderStructure: `RiskRadar/
├── backend/                    # Spring Boot (Java 17)
│   ├── src/main/java/com/riskradar/
│   │   ├── controller/         # REST endpoints
│   │   ├── service/            # Business logic + ML client
│   │   ├── model/              # JPA entities
│   │   ├── repository/         # Data access layer
│   │   ├── security/           # JWT + RBAC
│   │   └── drift/              # PSI drift monitoring
│   └── pom.xml
├── ml-service/                 # FastAPI + Python
│   ├── app/
│   │   ├── main.py             # FastAPI entrypoint
│   │   ├── model/              # XGBoost + SHAP inference
│   │   ├── features/           # Feature engineering pipeline
│   │   └── schemas/            # Pydantic request/response models
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/                   # React + TypeScript
│   ├── src/
│   │   ├── components/         # Dashboard components
│   │   ├── pages/              # Analyst views
│   │   └── api/                # API client
│   └── vite.config.ts
├── docker-compose.yml          # Service orchestration
└── README.md`,
    highlights: [
      'Leakage-safe feature engineering prevents data leakage between train/test splits',
      'SHAP Shapley values provide mathematically rigorous, model-agnostic explanations',
      'PSI drift detection works on continuous feature distributions, not just accuracy metrics',
      'Microservices architecture allows independent scaling of ML inference layer',
      'Role-based access control separates analyst, admin, and viewer permissions',
    ],
  },

  routex: {
    id: 'routex',
    title: 'RouteX',
    emoji: '🔀',
    category: 'AI Engineering · LLM Systems',
    status: 'progress',
    timeline: 'Oct 2026 – Present',
    role: 'Building the research agent that finds relevant resources.',
    github: 'https://github.com/dhruvim-03/RouteX--Adaptive-Multi-LLM-Query-Routing-System',
    live: null,
    overview: 'An adaptive multi-LLM query routing system that sends requests to multiple AI providers in parallel, evaluates response quality across latency, accuracy, and cost dimensions, and automatically selects the best answer.',
    shortDesc: 'Adaptive query routing across GPT, Gemini, and Llama with automatic best-response selection.',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis', 'Docker', 'GPT-4o', 'Gemini', 'Llama'],
    stackCategories: {
      'Backend': ['Python', 'FastAPI'],
      'AI Providers': ['GPT-4o', 'Gemini Pro', 'Llama 3'],
      'Frontend': ['React'],
      'Database': ['PostgreSQL', 'Redis'],
      'DevOps': ['Docker'],
    },
    problem: `No single LLM is best for every type of query. GPT-4o excels at reasoning but is expensive. Gemini performs well on factual queries. Llama is cost-efficient for simpler tasks. Users are forced to choose one provider — missing optimal performance or paying unnecessarily for simple queries.

Compound questions that require multiple reasoning steps further complicate single-model routing, as splitting sub-questions across appropriate models can yield significantly better composite answers.`,
    solution: `RouteX implements intelligent multi-provider routing:

1. **Parallel Execution** — Queries are dispatched simultaneously to all configured providers, eliminating sequential wait times.
2. **Multi-dimensional Scoring** — Each response is scored across quality (relevance, completeness, coherence), latency, and cost dimensions, with configurable weighting.
3. **Compound Decomposition** — Complex multi-part questions are automatically decomposed into sub-questions, routed to the best provider per sub-question, and reassembled.
4. **Redis Caching** — Identical or semantically similar queries return cached best-responses, reducing latency and API costs.
5. **Provider Fallback** — If a provider fails or exceeds latency thresholds, its response is excluded from scoring without blocking the overall response.`,
    features: [
      'Parallel multi-provider query execution',
      'GPT-4o, Gemini Pro, and Llama 3 integration',
      'Multi-dimensional response quality scoring',
      'Latency and cost evaluation per provider',
      'Compound question decomposition',
      'Provider failure fallback mechanism',
      'Redis response caching layer',
      'Request analytics and provider comparison',
      'Response comparison dashboard',
      'Configurable scoring weight profiles',
    ],
    architecture: `RouteX is built as a Python FastAPI service with a React analytics dashboard. The routing engine coordinates parallel provider calls, aggregates responses through the scoring pipeline, and selects the optimal answer. Redis provides caching for cost and latency optimization. PostgreSQL stores request analytics, provider performance history, and scoring logs.`,
    diagrams: [
      {
        title: 'Request Routing Flow',
        code: `flowchart TD
    A["User Query"] --> B{{"Is Compound?\\nDecomposer"}}
    B -->|"Simple query"| C["Route to All Providers in Parallel"]
    B -->|"Compound query"| D["Decompose into Sub-Questions"]
    D --> E["Route Each Sub-Question Independently"]
    E --> C

    C --> F["GPT-4o"]
    C --> G["Gemini Pro"]
    C --> H["Llama 3"]

    F --> I["Response Aggregator"]
    G --> I
    H --> I

    I --> J["Multi-Dimensional Scorer"]
    J --> J1["Quality Score\\n(Relevance + Completeness)"]
    J --> J2["Latency Score"]
    J --> J3["Cost Score"]
    J1 --> K["Weighted Composite Score"]
    J2 --> K
    J3 --> K

    K --> L{{"Best Response\\nSelector"}}
    L --> M["Cache in Redis"]
    L --> N["Return to User"]
    M --> N
    L --> O["Log to PostgreSQL Analytics"]`
      },
      {
        title: 'System Architecture',
        code: `graph TB
    subgraph Client["Frontend (React)"]
        UI["Query Interface"]
        Dashboard["Analytics Dashboard"]
        Compare["Response Comparison View"]
    end

    subgraph API["FastAPI Backend"]
        Router["Query Router"]
        Decomposer["Compound Decomposer"]
        Scorer["Response Scorer"]
        Cache["Cache Manager"]
    end

    subgraph Providers["LLM Providers"]
        GPT["OpenAI GPT-4o"]
        Gemini["Google Gemini Pro"]
        Llama["Meta Llama 3"]
    end

    subgraph Storage["Storage Layer"]
        Redis[("Redis Cache")]
        PG[("PostgreSQL Analytics")]
    end

    UI --> Router
    Dashboard --> PG
    Compare --> PG
    Router --> Decomposer
    Router --> Cache
    Cache -->|"Miss"| GPT
    Cache -->|"Miss"| Gemini
    Cache -->|"Miss"| Llama
    GPT --> Scorer
    Gemini --> Scorer
    Llama --> Scorer
    Scorer --> Cache
    Scorer --> PG
    Scorer --> UI`
      }
    ],
    folderStructure: `RouteX/
├── backend/
│   ├── app/
│   │   ├── router/             # Core routing engine
│   │   ├── providers/          # GPT, Gemini, Llama clients
│   │   ├── scoring/            # Multi-dimensional scorer
│   │   ├── decomposer/         # Compound question decomposer
│   │   ├── cache/              # Redis cache manager
│   │   └── analytics/          # Request logging
│   └── main.py
├── frontend/                   # React dashboard
├── docker-compose.yml
└── README.md`,
    highlights: [
      'Research project developed collaboratively at PSIT',
      'Parallel provider execution eliminates sequential latency overhead',
      'Compound decomposition enables better answers on multi-step reasoning tasks',
      'Configurable scoring weights allow cost-first vs. quality-first routing profiles',
    ],
  },

  greenops: {
    id: 'greenops',
    title: 'GreenOps AI',
    emoji: '🌱',
    category: 'AI/ML · Kubernetes · Multi-Cloud Optimization',
    status: 'progress',
    timeline: 'Oct 2026 – Present',
    github: null,
    live: null,
    overview: 'An in-progress Kubernetes controller project that aims to forecast workload demand and optimize scaling and placement across multiple cloud environments, reducing cost while maintaining performance.',
    shortDesc: 'Developing a Python-based Kubernetes controller for ML-driven demand forecasting and multi-cloud workload placement.',
    stack: ['Kubernetes', 'Prometheus', 'Python', 'LSTM', 'Reinforcement Learning', 'Multi-cloud'],
    stackCategories: {
      'Cluster metrics': ['Prometheus'],
      'Demand forecasting': ['Python', 'LSTM'],
      'Scaling and placement': ['Reinforcement Learning', 'Kubernetes', 'Multi-cloud'],
    },
    problem: `Cloud bills can grow when workloads are over-provisioned or placed on a less suitable provider. Threshold-based autoscaling, such as the standard HPA, reacts after demand changes, which can lead to over-provisioning or missed service-level targets. Manual rebalancing across cloud providers does not scale, and idle or oversized resources waste money and energy.`,
    solution: `The planned system combines forecasting, policy learning, and Kubernetes orchestration:

- **Metrics collection** — Prometheus gathers resource and application metrics from the cluster.
- **Demand forecasting** — A Python LSTM model uses historical metrics to predict upcoming workload demand, so scaling decisions can happen ahead of a spike.
- **Decision making** — A reinforcement learning agent learns scaling and placement policies by balancing cost against performance.
- **Kubernetes controller** — A custom controller applies those decisions to the cluster, scaling workloads and steering them across the cloud environments selected for the deployment.
- **Research basis** — The design draws on published work on predictive and attention-based autoscaling.`,
    features: [
      'Prometheus-based collection of cluster resource and application metrics',
      'LSTM forecasting of upcoming workload demand from historical metrics',
      'Reinforcement learning for workload scaling and placement decisions',
      'Cost and performance considered together in policy learning',
      'Kubernetes controller planned to apply scaling and placement decisions',
      'Multi-cloud placement with provider choices left flexible',
    ],
    architecture: `The planned flow begins with Prometheus collecting cluster and application metrics. A Python LSTM model forecasts upcoming demand from the historical metrics. A reinforcement learning agent uses the forecasts to learn scaling and placement policies that balance cost and performance. A custom Kubernetes controller is intended to apply those decisions across the project's selected cloud environments.`,
    diagrams: [
      {
        title: 'Planned System Architecture',
        code: `flowchart LR
    Metrics["Prometheus
Cluster and application metrics"] --> Forecast["Python LSTM
Demand forecast"]
    Forecast --> Policy["Reinforcement learning agent
Scaling and placement policy"]
    Policy --> Controller["Custom Kubernetes controller"]
    Controller --> Workloads["Kubernetes workloads"]
    Controller --> Clouds["Selected cloud environments"]
    Workloads --> Metrics`
      }
    ],
    deploymentNote: 'In development and not yet deployed. Results and a repository link will be added after evaluation.',
    highlights: [
      'Uses historical cluster metrics to forecast upcoming workload demand',
      'Separates LSTM demand forecasting from reinforcement learning policy decisions',
      'Targets workload scaling and placement across a flexible multi-cloud setup',
      'Balances cost and performance in the planned decision policy',
    ],
  },

  scriptaura: {
    id: 'scriptaura',
    title: 'ScriptAura',
    emoji: '📚',
    category: 'Full-Stack Development · MERN · AI Integration',
    status: 'completed',
    timeline: null,
    github: 'https://github.com/dhruvim-03/ScriptAura',
    live: 'https://script-aura.vercel.app/',
    overview: 'A full-stack online bookstore with secure authentication, book discovery, genre filtering, wishlist and cart management, order tracking, an admin dashboard, and an AI-powered book recommendation assistant named Zoiiee.',
    shortDesc: 'Full-stack MERN bookstore with AI recommendation assistant Zoiiee, admin dashboard, and complete e-commerce flow.',
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    stackCategories: {
      'Frontend': ['React 19', 'Vite', 'Tailwind CSS', 'Redux Toolkit'],
      'Backend': ['Node.js', 'Express.js', 'JWT'],
      'Database': ['MongoDB', 'Mongoose'],
      'AI': ['Zoiiee AI Assistant'],
    },
    problem: 'Online bookstores typically lack personalized discovery. Users browse static catalogs without guidance, missing books they would enjoy. Admin management is often cumbersome. The gap between book discovery and purchase is poorly bridged.',
    solution: 'ScriptAura integrates a conversational AI assistant (Zoiiee) trained on the bookstore catalog directly into the shopping experience, guiding users from "I want something like..." to checkout. The admin dashboard provides complete inventory and order management from a single interface.',
    features: [
      'JWT-secured user authentication and registration',
      'Book browsing with genre and category filtering',
      'Wishlist management with persistent state',
      'Shopping cart with quantity management',
      'Order placement and order history',
      'Custom user avatars',
      'Zoiiee — AI-powered book recommendation assistant',
      'Admin dashboard for book and order management',
      'Responsive mobile-first design',
      'Redux Toolkit for global state management',
    ],
    architecture: 'ScriptAura follows a standard MERN architecture. The React 19 frontend manages state through Redux Toolkit and communicates with the Express.js REST API over JWT-authenticated endpoints. MongoDB stores users, books, wishlists, carts, and orders. The AI assistant integrates via the Gemini API.',
    diagrams: [
      {
        title: 'System Architecture',
        code: `graph TD
    subgraph Frontend["React 19 + Vite Frontend"]
        UI["Book Discovery UI"]
        Cart["Cart & Wishlist"]
        Orders["Order Management"]
        Admin["Admin Dashboard"]
        Zoiiee["Zoiiee AI Assistant"]
        Redux["Redux Toolkit Store"]
    end

    subgraph Backend["Node.js + Express.js API"]
        AuthAPI["Auth Endpoints\\n/api/auth"]
        BookAPI["Books API\\n/api/books"]
        CartAPI["Cart API\\n/api/cart"]
        OrderAPI["Orders API\\n/api/orders"]
        AdminAPI["Admin API\\n/api/admin"]
        JWT["JWT Middleware"]
        RBAC["Role-Based Access"]
    end

    subgraph DB["MongoDB (Mongoose)"]
        Users[("Users")]
        Books[("Books")]
        Carts[("Carts")]
        Wishlists[("Wishlists")]
        OrdersDB[("Orders")]
    end

    UI --> Redux
    Cart --> Redux
    Redux -->|"Axios + JWT"| JWT
    JWT --> RBAC
    RBAC --> AuthAPI
    RBAC --> BookAPI
    RBAC --> CartAPI
    RBAC --> OrderAPI
    RBAC --> AdminAPI
    AuthAPI --> Users
    BookAPI --> Books
    CartAPI --> Carts
    CartAPI --> Wishlists
    OrderAPI --> OrdersDB
    Admin -->|"Admin JWT"| AdminAPI`
      },
      {
        title: 'User Flow',
        code: `flowchart TD
    A["User Visits ScriptAura"] --> B{{"Authenticated?"}}
    B -->|"No"| C["Register / Login"]
    C --> D["JWT Issued"]
    D --> B
    B -->|"Yes"| E["Browse Books"]
    E --> F{{"User Action"}}
    F -->|"Filter by genre"| E
    F -->|"Add to Wishlist"| G["Wishlist Updated"]
    F -->|"Add to Cart"| H["Cart Updated"]
    F -->|"Ask Zoiiee"| I["AI Recommendation"]
    I --> E
    H --> J["Review Cart"]
    J --> K["Place Order"]
    K --> L["Order Confirmed"]
    L --> M["Order History Updated"]
    G --> N{{"Ready to Buy?"}}
    N -->|"Yes"| H
    N -->|"No"| E`
      }
    ],
    folderStructure: `ScriptAura/
├── client/                     # React 19 + Vite
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Route-level page components
│   │   ├── store/              # Redux Toolkit slices
│   │   ├── api/                # Axios API client
│   │   └── assets/             # Static assets
│   └── vite.config.js
├── server/                     # Node.js + Express
│   ├── controllers/            # Route handlers
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # API route definitions
│   ├── middleware/             # JWT auth + error handlers
│   └── server.js
└── README.md`,
    highlights: [
      'AI assistant Zoiiee integrated directly into the shopping experience for personalized discovery',
      'Redux Toolkit manages complex cart, wishlist, and order state across the application',
      'Role-based access control separates customer and admin capabilities at the API level',
      'Deployed on Vercel with environment-specific configuration',
    ],
  },

  reetiverse: {
    id: 'reetiverse',
    title: 'ReetiVerse',
    emoji: '🗺️',
    category: 'Full-Stack Development · AI Integration · Cultural Technology',
    status: 'completed',
    timeline: 'Sep 2026',
    github: 'https://github.com/dhruvim-03/ReetiVerse',
    live: 'https://reeti-verse.vercel.app/',
    overview: 'An AI-powered interactive platform for exploring Indian culture through a clickable India map, covering 28 states with festivals, cuisine, traditions, clothing, languages, history, geography, and tourism information — with an AI question-answering assistant.',
    shortDesc: 'Interactive India culture explorer with 28 states, 50+ cultural entries, and an AI-powered Q&A assistant.',
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express.js', 'Gemini API'],
    stackCategories: {
      'Frontend': ['React', 'TypeScript', 'Vite'],
      'Backend': ['Node.js', 'Express.js'],
      'AI': ['Gemini API'],
    },
    problem: 'India\'s cultural diversity across 28 states is rich but difficult to explore in a structured, engaging way. Static Wikipedia-style articles fail to surface connections between regions, and there is no interactive interface that lets users navigate Indian culture geographically.',
    solution: 'ReetiVerse presents India as an interactive map — users click any state to explore its full cultural profile. An AI assistant answers freeform cultural questions, providing context beyond the structured data.',
    features: [
      'Interactive clickable India map (SVG-based)',
      'Complete coverage of all 28 states',
      '50+ detailed cultural database entries',
      'Festivals, cuisine, and traditional clothing',
      'Languages, history, and geography per state',
      'Tourism highlights and cultural traditions',
      'AI-powered cultural question answering',
      'Responsive design for all screen sizes',
      'State search and navigation',
    ],
    architecture: 'ReetiVerse uses a React TypeScript frontend with an interactive SVG India map. State cultural data is served from a Node.js Express API. The Gemini API powers the AI assistant, answering questions in cultural context.',
    diagrams: [
      {
        title: 'System Architecture',
        code: `graph TD
    subgraph Frontend["React + TypeScript (Vite)"]
        Map["Interactive India SVG Map"]
        StateView["State Cultural Profile"]
        AIChat["AI Q&A Assistant"]
        Search["State Search"]
    end

    subgraph Backend["Node.js + Express API"]
        StateAPI["States Data API\\n/api/states"]
        AIAPI["AI Query Endpoint\\n/api/ask"]
    end

    subgraph Data["Data Layer"]
        CulturalDB["Cultural Database\\n(50+ entries)"]
        GeminiAPI["Google Gemini API"]
    end

    Map -->|"State click"| StateView
    StateView -->|"Fetch state data"| StateAPI
    AIChat -->|"Submit question"| AIAPI
    Search --> StateView
    StateAPI --> CulturalDB
    AIAPI --> GeminiAPI
    GeminiAPI -->|"Contextual answer"| AIChat`
      },
      {
        title: 'User Journey',
        code: `journey
    title ReetiVerse User Journey
    section Discovery
      Visit ReetiVerse: 5: User
      View India Map: 5: User
      Browse state highlights: 4: User
    section Exploration
      Click a state on map: 5: User
      Read cultural overview: 5: User
      Explore festivals section: 4: User
      View cuisine and food: 5: User
      Read history and geography: 4: User
    section Deep Dive
      Ask AI assistant a question: 5: User
      Get contextual AI response: 5: AI
      Explore related states: 4: User
      Compare cultural traditions: 3: User
    section Return
      Bookmark favourite states: 4: User
      Share cultural insights: 3: User`
      }
    ],
    folderStructure: `ReetiVerse/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── IndiaMap.tsx       # Interactive SVG map
│   │   │   ├── StateProfile.tsx   # Cultural data display
│   │   │   └── AIAssistant.tsx    # Gemini-powered Q&A
│   │   ├── data/
│   │   │   └── states.ts          # 50+ cultural entries
│   │   └── App.tsx
├── server/
│   ├── routes/
│   │   ├── states.js
│   │   └── ai.js
│   └── server.js
└── README.md`,
    highlights: [
      'Covers all 28 Indian states with structured, accurate cultural data',
      'SVG-based India map allows precise state boundary interaction',
      'Gemini API provides contextually grounded AI answers about Indian culture',
      'TypeScript ensures type-safe cultural data modeling across the application',
    ],
  },

  culturetrails: {
    id: 'culturetrails',
    title: 'Culture Trails',
    emoji: '🎭',
    category: 'Product Engineering · Full-Stack · Accessibility · AI',
    status: 'completed',
    timeline: 'Nov 2026',
    github: 'https://github.com/dhruvim-03/Culture_Trails',
    live: 'https://culture-trails.vercel.app/',
    overview: 'A platform that connects short-form video discovery with structured learning about India\'s regional culture. Users follow curated trails — History, Festivals, Food & Crafts — through chapters with progress tracking, bilingual content, and an AI Ask helper.',
    shortDesc: 'Bilingual cultural learning platform with structured trails, chapter progress, and AI Ask helper. Lighthouse accessibility: 90/100.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'Gemini API'],
    stackCategories: {
      'Frontend': ['HTML5', 'CSS3', 'JavaScript'],
      'Backend': ['Node.js', 'Express.js'],
      'AI': ['Gemini API'],
    },
    problem: `Short-form video platforms surface regional Indian culture in isolated fragments — a Bihu dance clip here, a Warli painting reel there — without context, structure, or a learning pathway. Young users, especially students in Tier 2 and 3 cities, encounter their own regional culture through algorithm-curated fragments rather than structured understanding.

There is a gap between discovery (short-form video) and comprehension (structured cultural knowledge). Existing resources are either academic and inaccessible, or too fragmented to build genuine understanding.`,
    solution: `Culture Trails bridges discovery and comprehension by:
- Organizing cultural content into three structured **Trails**: History, Festivals, and Food & Crafts
- Each Trail contains **Chapters** that build progressively, with chapter completion tracking
- **28 Indian states** covered with region-specific content
- **Bilingual interface** (English and Hindi) making content accessible to a broader audience
- **Creator Discovery** section surfaces regional content creators alongside cultural content
- **AI Ask helper** answers freeform cultural questions using Gemini API, with a rule-based fallback
- **Accessibility-first** design: Lighthouse score 90/100, 18/20 testers read content without assistance

> **Note on Integration Status:** The frontend is deployed independently and currently uses embedded data and rule-based AI functionality. The Node.js/Express backend is built and smoke-tested but is not yet connected to the frontend. This distinction is preserved accurately.`,
    features: [
      '28 Indian states with structured cultural content',
      'Three learning trails: History, Festivals, Food & Crafts',
      'Chapter progress tracking per trail',
      'Bilingual interface: English and Hindi',
      'AI Ask helper with rule-based fallback',
      'Regional creator discovery section',
      'Light and dark theme toggle',
      'Lighthouse accessibility score: 90/100',
      '18/20 testers read content without assistance',
      'Eight usability issues resolved from testing',
      'Fully responsive layout for mobile/tablet/desktop',
    ],
    architecture: 'The deployed frontend uses embedded data with a rule-based cultural Q&A system. The backend (Node.js/Express + Gemini API) is independently built and smoke-tested, designed to connect with the frontend in future iterations.',
    deploymentNote: '⚠️ The frontend is deployed independently and uses embedded cultural data with rule-based fallback functionality. The Node.js/Express backend with Gemini API integration is built and smoke-tested but not yet connected to the frontend deployment.',
    diagrams: [
      {
        title: 'Problem Flowchart',
        code: `flowchart TD
    A["Student encounters Indian culture\\nthrough short-form video"] --> B["Isolated clip — no context"]
    B --> C{{"Can they go deeper?"}}
    C -->|"Search engine"| D["Academic articles —\\ntoo complex"]
    C -->|"More videos"| E["Algorithm shows unrelated content"]
    C -->|"Wikipedia"| F["Dense, unstructured,\\nnot engaging"]
    D --> G["User gives up"]
    E --> G
    F --> G
    G --> H["Cultural knowledge gap persists"]`
      },
      {
        title: 'Solution Architecture',
        code: `flowchart TD
    A["User arrives at Culture Trails"] --> B["Choose language:\\nEnglish / Hindi"]
    B --> C["Select State or Browse"]
    C --> D{{"Choose a Trail"}}
    D -->|"Trail 1"| E["🏛️ History Trail"]
    D -->|"Trail 2"| F["🎉 Festivals Trail"]
    D -->|"Trail 3"| G["🍲 Food & Crafts Trail"]
    E --> H["Chapter 1 → Chapter 2 → Chapter 3"]
    F --> H
    G --> H
    H --> I["Track Chapter Progress"]
    I --> J["Discover Regional Creators"]
    J --> K{{"Have a question?"}}
    K -->|"Yes"| L["AI Ask Helper"]
    L --> M{{"Gemini API Available?"}}
    M -->|"Yes"| N["Gemini API Response"]
    M -->|"No"| O["Rule-based Fallback"]
    N --> P["Answer displayed"]
    O --> P`
      },
      {
        title: 'User Journey',
        code: `journey
    title Culture Trails User Journey
    section Arrival
      Visit Culture Trails: 5: User
      Select preferred language: 5: User
      View state overview: 4: User
    section Learning
      Choose History Trail: 5: User
      Read Chapter 1: 4: User
      Complete Chapter 1: 4: User
      Progress to Chapter 2: 5: User
      Track overall progress: 4: User
    section Discovery
      Browse creator section: 4: User
      Discover regional creator: 5: User
      Follow creator: 3: User
    section AI Interaction
      Ask a cultural question: 5: User
      Receive AI response: 5: AI
      Explore related chapter: 4: User
    section Engagement
      Switch to dark theme: 4: User
      Switch language to Hindi: 4: User
      Return to explore another state: 5: User`
      },
      {
        title: 'System Architecture',
        code: `graph TD
    subgraph Frontend["Frontend (Deployed — culture-trails.vercel.app)"]
        HTML["HTML5 + CSS3 + JS"]
        TrailEngine["Trail & Chapter Engine"]
        ProgressTracker["Progress Tracker\\n(localStorage)"]
        BilingualUI["Bilingual UI Engine\\n(EN / HI)"]
        ThemeToggle["Light / Dark Theme"]
        RuleFallback["Rule-Based Ask Fallback"]
        EmbeddedData["Embedded Cultural Data\\n(28 states)"]
    end

    subgraph Backend["Backend (Built, Smoke-Tested — Not Yet Connected)"]
        ExpressAPI["Node.js + Express API"]
        GeminiAPI["Gemini API Integration"]
        StateDB["State Cultural Database"]
    end

    HTML --> TrailEngine
    TrailEngine --> ProgressTracker
    HTML --> BilingualUI
    HTML --> ThemeToggle
    HTML --> RuleFallback
    TrailEngine --> EmbeddedData

    ExpressAPI -.->|"Planned Connection"| HTML
    ExpressAPI --> GeminiAPI
    ExpressAPI --> StateDB

    style Frontend fill:#1e1f35,stroke:#4a4e69,color:#f0e8e2
    style Backend fill:#21223a,stroke:#9a8c98,color:#9a8c98`
      },
      {
        title: 'AI Ask Helper Workflow',
        code: `flowchart TD
    A["User submits question"] --> B["Sanitize & parse input"]
    B --> C{{"Backend connected?"}}
    C -->|"Yes (future)"| D["Send to Express API"]
    D --> E["Query Gemini API\\nwith cultural context"]
    E --> F["Return AI response"]
    C -->|"No (current)"| G["Rule-based matcher"]
    G --> H{{"Keyword match found?"}}
    H -->|"Yes"| I["Return rule-based answer"]
    H -->|"No"| J["Return generic helpful fallback"]
    F --> K["Display answer to user"]
    I --> K
    J --> K`
      },
      {
        title: 'Accessibility & Success Metrics',
        code: `graph LR
    subgraph Testing["User Testing (20 students)"]
        T1["18/20 read content without assistance"]
        T2["8 usability issues identified & resolved"]
        T3["Bilingual comprehension tested"]
    end

    subgraph Lighthouse["Lighthouse Scores"]
        L1["Accessibility: 90/100 ✅"]
        L2["Performance: Optimized"]
        L3["Best Practices: Met"]
    end

    subgraph Features["Accessibility Features"]
        F1["ARIA labels & roles"]
        F2["Keyboard navigation"]
        F3["Sufficient color contrast"]
        F4["Screen reader compatible"]
        F5["Bilingual content (EN/HI)"]
    end`
      },
      {
        title: 'README · Information Architecture',
        code: `flowchart TD
    Home["Home (#)<br/>landing page"]
    States["States (#states)<br/>search by state or capital"]
    Creator["Creator (#creator)<br/>demo dashboard and opt-in"]
    About["About (#about)<br/>problem, idea, metrics"]
    State["State page (#state-slug)<br/>for example #kerala"]
    Ask["Ask sheet"]
    Home --> State
    Home --> States
    Home --> Creator
    States --> State
    State --> Ask
    State --> Chapters
    subgraph Chapters["Chapters inside a state page"]
      direction LR
      Full["Full trails (3 states):<br/>History, Festivals, Food, Crafts"]
      Info["Info pages (25 states):<br/>Places, Food, Festivals, Crafts"]
    end
    Nav["Bottom navigation:<br/>Home | States | Creator | About"]
    Nav -.-> Home
    Nav -.-> States
    Nav -.-> Creator
    Nav -.-> About`
      },
      {
        title: 'README · Ask Helper Request Sequence',
        code: `sequenceDiagram
    autonumber
    actor V as Viewer
    participant UI as Frontend
    participant API as Express API
    participant G as Gemini (optional)
    participant KB as knowledge.json
    V->>UI: Types a question about Kerala
    UI->>API: POST /api/ask {trailSlug, question, lang}
    API->>API: Rate limit and validate input
    alt Gemini key configured
      API->>G: Prompt with trail context and rules
      G-->>API: JSON {answer, sourceIds}
      API->>API: Resolve sourceIds to trail items
    else No key, or Gemini fails
      API->>KB: Load snippets for the trail
      KB-->>API: Hedged facts
      API->>API: Keyword-score and pick the top 2
    end
    API-->>UI: {answer, sources}
    UI-->>V: Short answer with links to creator videos`
      },
      {
        title: 'README · Data Model (ER Diagram)',
        code: `erDiagram
    TRAIL ||--|{ CHAPTER : has
    CHAPTER ||--|{ ITEM : contains
    TRAIL ||--o{ KNOWLEDGE_SNIPPET : "answers from"
    TRAIL {
      string slug PK
      string name
      string capital
      boolean fullTrail
      string tagline
      string accent
      string emojiMotif
      array languages
    }
    CHAPTER {
      string id
      string title
      string summary
    }
    ITEM {
      string id PK
      string title
      string creatorName
      string creatorHandle
      string language
      string durationLabel
      string type
      string youtubeId
      string searchQuery
    }
    KNOWLEDGE_SNIPPET {
      string chapter
      string text
    }`
      },
      {
        title: 'README · Creator Opt-in State',
        code: `stateDiagram-v2
    [*] --> NotFeatured
    NotFeatured --> Featured: Creator turns the switch ON
    Featured --> NotFeatured: Creator turns the switch OFF
    Featured --> Featured: Viewers open the trail
    note right of Featured
      Video appears in the trail
      Credit shown on every card
      Opens counted on the dashboard
    end note
    note left of NotFeatured
      Video is not promoted in trails
    end note`
      },
      {
        title: 'README · Creator Analytics Flow',
        code: `flowchart LR
    A["Viewer opens trail"] --> B["trail_open event"]
    C["Viewer clicks a video"] --> D["item_click event"]
    E["Viewer asks a question"] --> F["ask event"]
    G["Creator switches ON"] --> H["creator_optin event"]
    B & D & F & H --> I[("Counters")]
    I --> J["GET /api/creator/stats"]
    J --> K["Creator dashboard<br/>demo data"]`
      },
      {
        title: 'README · Success Metrics',
        code: `flowchart LR
    M1["Trail completion rate<br/>share who visit all 4 chapters"]
    M2["Videos watched<br/>per trail session"]
    M3["Share of views to regional<br/>and small creators"]
    M4["Creator opt-in rate"]
    M1 --> G1["Viewers go deeper"]
    M2 --> G1
    M3 --> G2["Creators are discovered"]
    M4 --> G2
    G1 --> Goal["Curiosity becomes<br/>a lasting journey"]
    G2 --> Goal`
      }
    ],
    folderStructure: `Culture_Trails/
├── frontend/                   # Deployed to Vercel
│   ├── index.html
│   ├── css/
│   │   ├── style.css           # Main styles
│   │   └── themes.css          # Light/dark theme vars
│   ├── js/
│   │   ├── app.js              # Core application logic
│   │   ├── trails.js           # Trail & chapter engine
│   │   ├── bilingual.js        # EN/HI language switcher
│   │   ├── progress.js         # localStorage progress tracker
│   │   └── ask.js              # Rule-based Q&A fallback
│   └── data/
│       └── states.js           # Embedded cultural data (28 states)
├── backend/                    # Built & smoke-tested, not yet connected
│   ├── server.js               # Express entry point
│   ├── routes/
│   │   ├── states.js           # Cultural data API
│   │   └── ask.js              # Gemini API integration
│   └── package.json
└── README.md`,
    highlights: [
      'Lighthouse accessibility score of 90/100 achieved through semantic HTML, ARIA roles, and contrast optimization',
      '18/20 student testers successfully read content without assistance — a core usability target met',
      'Eight usability issues identified from testing were resolved before deployment',
      'Bilingual interface (English/Hindi) designed for Tier 2 and Tier 3 city audiences',
      'Rule-based fallback ensures the AI Ask feature always works, even without backend connection',
      'Backend (Express + Gemini API) is production-ready and awaiting frontend integration',
    ],
  },
};

const OTHER_PROJECTS = [
  {
    id: 'bunnyblock',
    title: 'BunnyBlock',
    desc: 'A browser-based game built with HTML, CSS, and JavaScript. Navigate a bunny character through obstacle challenges with smooth controls and progressive difficulty.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/dhruvim-03/BunnyBlock',
    live: null,
  },
  {
    id: 'analogclock',
    title: 'Analog Clock',
    desc: 'A real-time analog clock rendered with pure JavaScript and CSS transforms, displaying live time with smooth sweeping hands and a clean minimalist design.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/dhruvim-03/AnalogClock',
    live: null,
  },
  {
    id: 'rps',
    title: 'Rock Paper Scissors',
    desc: 'An interactive Rock Paper Scissors game against an AI opponent, with score tracking, animated results, and a polished UI.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/dhruvim-03/RockPaperScissor',
    live: null,
  },
];

const FEATURED_ORDER = ['riskradar', 'routex', 'greenops', 'scriptaura', 'reetiverse', 'culturetrails'];
