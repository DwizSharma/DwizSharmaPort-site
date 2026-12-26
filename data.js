/* EDIT ME. Everything written on the site comes from this file. No rebuild needed. */
window.PORTFOLIO = {
  name: "Dwiz Sharma",
  role: "Software Developer",
  tagline: "Building real-time systems and thoughtful digital products.",
  education: "B.Tech, CSE(R)",
  year: "3rd year",
  about: "Computer science student who likes systems that have to react right now: multiplayer rooms, concurrent threads, live alerts, and models that read the ocean.",
  // Empty values are hidden on the site.
  email: "sharmadwiz00@gmail.com",
  linkedin: "",
  resume: "Dwiz_Sharma_Resume.pdf",               // e.g. "resume.pdf" placed next to index.html
  github: "https://github.com/DwizSharma",
  portfolio: "https://dwizsharma.github.io/DwizSharmaPort-site/",

  projects: [
    { id:"arenax", name:"ArenaX", accent:"#ffb347", element:"Server rack + 50 player nodes",
      kicker:"Real-time multiplayer", headline:["50 players.","One clock."],
      summary:"A live aptitude and logical reasoning arena for campus placement practice, built to hold up to 50 players in one room.",
      problem:"Placement practice is usually solo and static. A shared live room adds real time pressure, and forces the system to keep every screen in step.",
      built:["Room-based play over STOMP WebSockets","Spring Boot 3 backend with JPA persistence","PostgreSQL for records, Redis or in-memory store for live room state","Next.js App Router front end with TypeScript, Tailwind and Framer Motion","Designed for a 50-player load test"],
      stack:["Java","Spring Boot","WebSocket","STOMP","PostgreSQL","Redis","Next.js","TypeScript","Tailwind","Framer Motion"],
      facts:[["50","players per room, design target"]], status:"In development", repo:"https://github.com/DwizSharma/arena-x-multiplayer", live:"",
      arch:[["Next.js client","Renders the question, timer and leaderboard."],["STOMP WebSocket","Two-way channel: answers go up, room events come down."],["Spring Boot","Owns the room lifecycle and scores on the server, so clients cannot fake points."],["Redis / memory","Fast live state for the current round."],["PostgreSQL","Durable questions, users and results."]] },

    { id:"ocean", name:"OceanEmbed", accent:"#4fd8ff", element:"Globe + depth column",
      kicker:"Deep learning for ocean data", headline:["See below","the surface."],
      summary:"Learns compact daily embeddings of the ocean state, then extends to predicting subsurface temperature from what satellites can see. Team OXIDANE, SIH26066.",
      problem:"Satellites observe the sea surface. What happens hundreds of metres down is measured only sparsely, by floats and ships.",
      built:["Convformer (convolution + self-attention) autoencoder on GLORYS reanalysis data","Embedding analysis with PCA and t-SNE","Surface-to-depth model design: SST, salinity, sea height, currents and winds in; temperature at 15 depths (0 to 1000 m) out","ARGO float validation step","3D globe and dashboard for exploring results"],
      stack:["Python","Deep Learning","Convformer","Copernicus Marine","Google Colab","ARGO"],
      facts:[["0.27 °C","temperature reconstruction RMSE, test"],["0.17 °C","temperature reconstruction MAE, test"],["90 days","Jan–Mar 2021, 60–95°E, 5–25°N"]],
      status:"Autoencoder trained (150 epochs)", repo:"https://github.com/DwizSharma/Ocean-temperature-model", live:"",
      credit:"Repository forked from ashishk15678/Ocean-temperature-model. The figures are autoencoder reconstruction scores, not surface-to-depth prediction scores.",
      arch:[["Ocean data","GLORYS daily reanalysis fields from Copernicus Marine."],["Preprocess","Regional crop and normalisation of 18 channels."],["Conv + attention","Convolutions read local structure; self-attention links distant regions."],["Embedding","A compact vector describing one day of ocean state."],["Decoder / head","Reconstructs the state, or regresses temperature by depth."]] },

    { id:"race", name:"Race Predictor", accent:"#ff4d5e", element:"Twin CPU cores + lock",
      kicker:"Concurrency analysis", headline:["Catch the race","before it runs."],
      summary:"A dynamic race condition and deadlock predictor for Python code using asyncio, threading or multiprocessing.",
      problem:"Concurrency bugs depend on timing, so a test can pass a thousand times and fail in production.",
      built:["Runtime instrumentation of threading.Lock, Event and shared memory access","Pure-Python vector clock engine (FastTrack family)","Flags reads and writes with no happens-before relation","Lock-order graph with cycle detection for potential deadlocks"],
      stack:["Python","threading","asyncio","Vector Clocks","FastTrack","NetworkX","Graph Algorithms"],
      facts:[], status:"Course / personal project", repo:"", live:"",
      arch:[["Target program","Your Python code, run as usual."],["Instrumentation","Wraps locks and shared accesses to emit events."],["Vector clocks","Track which events happen before which."],["Lock graph","An edge A→B means B was taken while holding A. A cycle is a deadlock risk."],["Report","Lists the conflicting accesses and lock cycles."]] },

    { id:"devflow", name:"DevFlow", accent:"#b69cff", element:"Alert storm funnelled into one screen",
      kicker:"Developer command center", headline:["Silence the","noise."],
      summary:"One command center for developers that tackles context switching and alert fatigue.",
      problem:"Alerts from many tools break concentration, and rebuilding your context after each one costs more than the alert was worth.",
      built:["Unified view of work across tools","Focus mode with smart batching of notifications","Workspace restorer that brings back where you left off"],
      stack:["Product Design","Notification Batching","State Restore"],
      facts:[], status:"Problem-statement project", repo:"https://github.com/DwizSharma/devflow", live:"",
      arch:[["Sources","Code review, chat, CI and monitoring events."],["Triage","Separates urgent from can-wait."],["Batcher","Holds non-urgent items during focus."],["Command center","One place to act."],["Restorer","Saves and reopens your working context."]] },

    { id:"finance", name:"Finance Manager", accent:"#67e8a5", element:"Database platters + ledger",
      kicker:"Full-stack Java", headline:["Every rupee,","accounted."],
      summary:"A Spring Boot personal finance manager for tracking income, expenses and budgets.",
      problem:"Spreadsheets record spending after the fact. A budget is useful only if it warns you in time.",
      built:["Create, edit and delete income, expenses and budgets","Spring Security with session authentication","Spring Data JPA persistence and Thymeleaf views","Roadmap: budget breach alerts, savings goals, UPI simulator, PDF and CSV export"],
      stack:["Java","Spring Boot","Spring Security","JPA","MySQL","Thymeleaf"],
      facts:[["3","core entities: income, expense, budget"]], status:"Core built, features in progress", repo:"https://github.com/DwizSharma/Clarify_personal_finance_AJP", live:"",
      arch:[["Browser","Server-rendered Thymeleaf pages."],["Security","Session login and route protection."],["Controllers","Validate requests."],["Services","Budget and ledger rules."],["JPA + MySQL","Stores each user's records."]] },
    {"id": "jarvis", "name": "Jarvis for Linux", "accent": "#5eead4", "element": "Jarvis for Linux", "kicker": "Offline voice assistant", "headline": ["Speak.", "It acts."], "summary": "A headless, fully offline voice assistant that operates the Linux desktop.", "problem": "Voice control usually means sending audio to a cloud.", "built": ["Offline speech recognition with Vosk", "English, Hindi and Hinglish commands", "Desktop control through the AT-SPI accessibility bus", "Spoken replies through Speech Dispatcher"], "stack": ["Python", "Vosk", "AT-SPI", "Linux"], "facts": [], "status": "Public on GitHub", "repo": "https://github.com/DwizSharma/jarvis-linux", "live": "", "arch": [["Wake phrase", "Listens locally."], ["Vosk", "Turns speech into text on the machine."], ["AT-SPI", "Operates apps without screen coordinates."], ["Speech reply", "Answers aloud."]]},
    {"id": "triage", "name": "Issue Triage", "accent": "#f472b6", "element": "Issue Triage", "kicker": "Agentic ML pipeline", "headline": ["One report.", "A full trail."], "summary": "Turns a raw GitHub bug report into an evidence-backed triage trail.", "problem": "Maintainers spend hours sorting bugs before anyone can fix them.", "built": ["Severity classification", "Duplicate detection with vector search", "Bug localisation with BM25 plus dense retrieval", "Suspect commit and assignee suggestions, plus a repro test"], "stack": ["Python", "FastAPI", "LangGraph", "Qdrant", "Docker"], "facts": [], "status": "Public on GitHub", "repo": "https://github.com/DwizSharma/agentic-issue-triage", "live": "", "arch": [["Issue", "A raw bug report arrives."], ["Classify", "Severity is scored."], ["Retrieve", "Duplicates and likely files are found."], ["Blame", "Commits are scored against the report."], ["Trail", "Evidence is assembled."]]},
    {"id": "url", "name": "URL Shortener", "accent": "#93c5fd", "element": "URL Shortener", "kicker": "Backend API", "headline": ["Long link in.", "Short one out."], "summary": "An Express and MongoDB API that turns long URLs into short ones.", "problem": "A small public endpoint still needs protection from abuse.", "built": ["Route and controller separation", "Helmet security headers", "Rate limiting per IP", "Structured logging with Winston"], "stack": ["Node.js", "Express", "MongoDB"], "facts": [], "status": "Public on GitHub", "repo": "https://github.com/DwizSharma/CodeAlpha_URL_Shortner", "live": "", "arch": [["Request", "A long URL."], ["Rate limit", "Blocks abuse."], ["Controller", "Creates the short code."], ["MongoDB", "Stores the mapping."]]},
    {"id": "reddit", "name": "Reddit-Lite", "accent": "#ff8a5c", "element": "Threads", "kicker": "Web technology", "headline": ["Reply.", "Go deeper."], "summary": "A threaded discussion platform with unlimited-depth comments.", "problem": "Nested conversation needs a data model that can recurse without losing order.", "built": ["XML and SQLite data model for nested comments", "Server-side rendering in PHP", "Session-based sign in", "Role-based posting permissions"], "stack": ["PHP", "XML", "SQLite", "Bootstrap 5", "JavaScript"], "facts": [], "status": "Public on GitHub", "repo": "https://github.com/DwizSharma/web-tech-project", "live": "", "credit": "This repository is a fork.", "arch": [["Browser", "Reads and posts."], ["PHP", "Renders threads and checks sessions."], ["Storage", "XML and SQLite hold posts and replies."]]}
  ],

  skills: ["Java","Python","TypeScript","Spring Boot","Next.js","React","WebSocket","PostgreSQL","MySQL","Redis","Tailwind","JPA","Deep Learning","asyncio","Git"]
};
