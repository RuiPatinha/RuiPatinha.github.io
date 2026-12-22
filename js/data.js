/*
 * ─────────────────────────────────────────────────────────────
 *  Site content.
 *  All text, links and projects shown on the site come from here.
 *  An empty value ("") hides that item.
 * ─────────────────────────────────────────────────────────────
 */
const PROFILE = {
  name: "Rui Patinha",
  role: "Junior software developer",
  tagline: "I turn ideas into full-stack web apps: Java and Spring on the back end, clean REST APIs in between, and tests that prove it all works.",
  location: "Aveiro, Portugal",

  // Profile photo. Empty = show initials instead.
  photo: "img/rui.webp",

  status: "Open to software development roles",

  // Contact & links
  github: "RuiPatinha", // GitHub username
  linkedin: "https://www.linkedin.com/in/rui-patinha-8193152b0",
  email: "ruipatinhawork@hotmail.com",
  cv: "Rui_Patinha_CV.pdf",

  // The Java class card next to the profile.
  code: {
    languages: ["Java", "Python", "JavaScript", "SQL"],
    frameworks: ["Spring", "Hibernate", "Spring AI"],
    tools: ["PostgreSQL", "Maven", "JUnit", "Git"],
    note: "graduated: Code for All_ bootcamp, Dec 2026",
  },

  // The "About me" card: short paragraphs, then strengths.
  about: {
    paragraphs: [
      "I'm a junior software developer and a graduate of the Code for All_ Software Engineering & AI Bootcamp in Porto, completed in December 2026. I build full-stack web apps with Java, Spring MVC, PostgreSQL and REST APIs, test them with JUnit and Mockito, and I've started adding generative AI to them with Spring AI.",
      "I came to software from science. I studied Biology and Geology at the Universidade de Aveiro, worked in geophysical fieldwork, and still teach secondary-school science. That path taught me to work through problems with method and to explain complex things simply.",
    ],
    strengths: [
      {
        title: "Clear communication",
        text: "Years of teaching teenagers have taught me to explain complex ideas simply, to classmates, clients or a code reviewer.",
      },
      {
        title: "Methodical problem-solving",
        text: "Science trained me to collect evidence, test one idea at a time and check the results: the same loop as debugging.",
      },
      {
        title: "Built to work in teams",
        text: "Team and pair projects with Git and GitHub, code reviews, and years of coordinating staff in a busy workplace.",
      },
    ],
  },

  // "Right now" card
  now: {
    learning: "Spring Boot and Docker",
    building: "This portfolio",
    languages: "Portuguese (native), English (C1), Spanish (A2)",
  },

  // Tech stack. "icon" is the Devicon name (https://devicon.dev).
  // Leave icon as "" for things with no logo: they show as text.
  stack: [
    {
      group: "Back end",
      items: [
        { name: "Java", icon: "java" },
        { name: "Python", icon: "python" },
        { name: "Spring", icon: "spring" },
        { name: "Hibernate", icon: "hibernate" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Maven", icon: "maven" },
        { name: "Tomcat", icon: "tomcat" },
      ],
    },
    {
      group: "Front end & AI",
      items: [
        { name: "JavaScript", icon: "javascript" },
        { name: "HTML", icon: "html5" },
        { name: "CSS", icon: "css3" },
        { name: "Thymeleaf", icon: "thymeleaf" },
        { name: "Spring AI", icon: "" },
        { name: "RAG", icon: "" },
      ],
    },
    {
      group: "Testing & tools",
      items: [
        { name: "JUnit", icon: "junit" },
        { name: "Mockito", icon: "" },
        { name: "Postman", icon: "postman" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "IntelliJ", icon: "intellij" },
        { name: "Linux", icon: "linux" },
      ],
    },
  ],

  // The "Latest project" on the home page, by "id" (from the two lists below).
  latest: { id: "youth-football" },

  /*
   * PROJECTS
   * Each project:
   *   id       short name, used by "latest" above and in links
   *   title    the project's name
   *   summary  one sentence (shown on the home page)
   *   text     a short paragraph (shown on the project pages)
   *   points   features, one line each
   *   tags     technologies
   *   repo     repository name on YOUR GitHub; "" = no code link yet
   *   demo     a live link, if it has one; "" = none
   *   download a file people can download and run on Windows. Leave it out if there is none
   *   image    a preview picture, e.g. "img/projects/name.webp" (16:9). Leave it out to use
   *            the first picture in the repository's README, or a drawn cover if it has none
   *   imageAlt what the picture shows, for screen readers
   *   badge    a small label, e.g. "Team project" or "In progress"; "" = none
   */

  // Shown on personal.html
  personalProjects: [
    {
      id: "youth-football",
      title: "Youth football club manager",
      summary: "A management platform for youth football academies: teams, players, training, matches and parent portals.",
      text: "A platform built for how a real academy works, with roles for directors, coaches, medical staff, players and parents. The data belongs to minors, so privacy rules are strict from the start.",
      why: "This is my biggest project, and the one where I go furthest beyond the bootcamp. I wanted to learn Spring Boot, Spring Security and database migrations by building something with real users, real roles and real rules. It's also where I practise what a professional project needs: a written specification, architecture decisions, tests against a real database and a roadmap built in phases.",
      points: [
        "Back end in Java 25 and Spring Boot, with Spring Security and JWT login",
        "PostgreSQL database with versioned Flyway migrations",
        "REST API documented with Swagger",
        "Tests with JUnit, Mockito and Testcontainers against a real database",
        "Planned: a React and TypeScript front end, installable on phone and PC",
      ],
      tags: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Testcontainers"],
      repo: "Youth-Football-Club-Management-System",
      demo: "",
      image: "img/projects/youth-football.webp",
      imageAlt: "The app's Swagger page, listing the REST endpoints for teams and age groups",
      badge: "In progress",
    },
    {
      id: "megan-guardian",
      title: "M3GAN Guardian",
      summary: "A family safety app that helps parents follow their children's locations, routines and journeys, with alerts when something needs attention.",
      text: "It started as my team's final project at Code for All_. Now I'm taking my own copy further, turning a working demo into an app that could run for real families.",
      why: "We built the first version as a team of five in three weeks, and I built its safe zones back end. When the bootcamp ended, I didn't want to leave it as a demo: the idea is useful, and the gaps are exactly what I want to learn next. Locations are simulated and the data lives in memory, so there's real work left in storing data safely, adding login and tracking real positions.",
      points: [
        "Already working: family dashboard, interactive maps and safe zones, arrival and departure detection, delay alerts and SOS notifications",
        "Spring Boot REST API with a single-page front end in plain JavaScript and Leaflet maps",
        "Planned: a PostgreSQL database instead of in-memory data",
        "Planned: accounts and login with Spring Security, so each family sees only its own children",
        "Planned: real locations from the phone instead of simulated ones",
      ],
      tags: ["Java", "Spring Boot", "REST API", "JavaScript", "Leaflet"],
      repo: "Megan-Guardian",
      demo: "",
      image: "img/projects/megan-guardian.webp",
      imageAlt: "Family overview dashboard with an SOS alert, two children and a map of their locations",
      badge: "In progress",
    },
    {
      id: "wildfire",
      title: "Wildfire & ecosystem simulation",
      summary: "A small living world in Java and JavaFX: rabbits graze, foxes hunt them, and wildfires sweep through the forests with the wind.",
      text: "Click on the map to start a fire and watch the animals run from it. Nobody controls them: the number of rabbits and foxes rises and falls because of a few simple rules, and the forest slowly grows back after each fire.",
      why: "This project joins my two worlds: the ecology I studied and taught, and the object-oriented design I was learning in Java. I wanted to see whether I could model a living system with classes that each have one clear job, and learn JavaFX along the way. I started with the fire and I'm building it one version at a time. It's now at version 0.7, with eagles next.",
      points: [
        "Fire spreads cell by cell and follows the wind; trees burn longer than grass, and rocks stop it",
        "Rabbits eat grass, hide among the trees, have babies and run from foxes and fire",
        "Foxes hunt when they are hungry, so each species depends on the other",
        "A live graph shows how the foxes follow the rabbits with a delay",
        "A settings menu to choose the wind and the number of animals, or start with random ones",
        "JUnit tests that run automatically on GitHub after every push",
        "Planned: eagles, changing weather, statistics, and saving a world",
      ],
      tags: ["Java", "JavaFX", "JUnit", "OOP", "Simulation"],
      repo: "2D-ecosystem-wildfire-simulation",
      demo: "",
      download: "https://github.com/RuiPatinha/2D-ecosystem-wildfire-simulation/releases/latest/download/EcosystemWildfireSimulator-windows.zip",
      image: "img/projects/wildfire.webp",
      imageAlt: "A wildfire burning through a forest with rabbits and foxes, and a live graph of both populations",
      badge: "In progress",
    },
    {
      id: "finance-manager",
      title: "Finance manager",
      summary: "A personal finance app in its early stages, starting with income and expense categories.",
      text: "The goal is an app for seeing where money goes: record transactions, sort them into categories and compare months. Categories are the first piece, and the rest will build on them.",
      why: "A practice ground for the basics every back-end developer uses daily: modelling data, building create, read, update and delete operations, filtering and summarising records. I planned the features first and I'm building them one at a time, leaving user accounts and security for last, the way a real product grows.",
      points: [
        "In progress: listing, creating and deleting income and expense categories",
        "Spring Boot in layers (controller, service, repository), with Thymeleaf pages and a PostgreSQL database",
        "Planned: create, edit, delete and list transactions",
        "Planned: a dashboard with balance, income, expenses and monthly summaries",
        "Planned: reports filtered by date and category",
        "Planned: user accounts, so each person sees only their own data",
      ],
      tags: ["Java", "Spring Boot", "Thymeleaf", "PostgreSQL"],
      repo: "finance-manager",
      demo: "",
      badge: "In progress",
    },
  ],

  // Shown on code-for-all.html. Fill in "repo" once the project is on GitHub.
  codeForAllProjects: [
    {
      id: "javabank",
      title: "JavaBank",
      summary: "A banking web app with a Spring MVC back end, a REST API, a PostgreSQL database and an AI search feature.",
      text: "Built over 10 weeks in 11 iterations: it started on the Jakarta Servlet API and JSP, moved to Spring MVC, and ended with a REST API, a JavaScript front end and an AI feature.",
      points: [
        "Customer list, customer details and new-customer pages, first with Servlets and JSP, then refactored to Spring MVC with Thymeleaf",
        "PostgreSQL database designed from scratch and connected with JDBC, then Hibernate/JPA and the DAO pattern",
        "REST API with JSON for customer create, read, update and delete, with input validation, tested with Postman",
        "Unit tests with JUnit 5 and Mockito for critical paths, edge cases and errors",
        "A context-aware AI assistant (RAG) using Spring AI, the OpenAI API and a vector database",
        "Mobile-first front end in HTML, CSS and JavaScript that calls the REST API with Fetch",
      ],
      tags: ["Java", "Spring MVC", "Thymeleaf", "Hibernate/JPA", "PostgreSQL", "Tomcat", "Maven", "REST API", "JUnit", "Mockito", "Spring AI"],
      repo: "",
      demo: "",
      badge: "10 weeks",
    },
    {
      id: "final-project",
      title: "M3GAN Guardian (final project)",
      summary: "A family safety app that helps parents follow their children's locations, routines and journeys, with alerts when something needs attention.",
      text: "The bootcamp's final project, built by a team of five in 3 weeks: a Spring Boot REST API with a single-page front end in plain JavaScript and interactive maps. I built the safe zones back end: the Zone model, its service and the REST endpoints for managing zones and assigning children to them. I'm now improving my own copy as a personal project.",
      points: [
        "Family dashboard, interactive maps and safe zones",
        "Automatic arrival and departure detection, journey history and delay alerts",
        "Weekly schedules, SOS notifications, and light, dark and auto themes",
        "Spring Boot REST API with a documented API contract, tested with JUnit",
      ],
      tags: ["Java", "Spring Boot", "REST API", "JavaScript", "Leaflet", "HTML", "CSS", "Git"],
      repo: "Megan-Guardian",
      demo: "",
      image: "img/projects/megan-guardian.webp",
      imageAlt: "Family overview dashboard with an SOS alert, two children and a map of their locations",
      badge: "Team · 3 weeks",
    },
    {
      id: "tcp-chat",
      title: "Multi-client chat server",
      summary: "A chat server where many people can talk at once, built on TCP sockets and threads.",
      text: "A server that handles many chat clients at the same time without one slow client blocking the others.",
      points: [
        "TCP sockets for the client–server connection",
        "One thread per client, so input and output never block the others",
        "Built and packaged with Maven",
      ],
      tags: ["Java", "TCP sockets", "Multithreading", "Maven"],
      repo: "",
      demo: "",
      badge: "1 week",
    },
    {
      id: "group-game",
      title: "Java Game & Better Game",
      summary: "An original 2D game built by a team in one week, then improved after code review.",
      text: "A 2D game with graphics, sound and high scores that are kept between plays. After a code review, we used the feedback to refactor it into a better version.",
      points: [
        "Built with SimpleGraphics, with keyboard and mouse input",
        "Refactored using code-review feedback, then added a sound library and cheat codes",
        "High scores saved with Java I/O, so they stay between plays",
        "Packaged as an executable JAR",
      ],
      tags: ["Java", "OOP", "Design patterns", "Java I/O", "Git"],
      repo: "",
      demo: "",
      badge: "Team · 1 week",
    },
    {
      id: "web-server",
      title: "Web server & FTP client–server",
      summary: "A web server written from scratch in plain Java, plus a client and server for uploading and downloading files.",
      text: "Built without frameworks, to understand what happens underneath HTTP and file transfer.",
      points: [
        "Web server that answers HTTP GET requests",
        "Client and server for uploading and downloading files over TCP",
        "Uses the Java Socket API directly",
      ],
      tags: ["Java", "HTTP", "TCP/IP", "Sockets", "Maven"],
      repo: "",
      demo: "",
      badge: "1 week",
    },
    {
      id: "collections",
      title: "Custom collections & file analyser",
      summary: "My own List, Set and Queue implementations, and a tool that analyses text files.",
      text: "Rebuilding Java's core collections to understand how they work inside, then using lambdas and Streams on real text.",
      points: [
        "Custom List, Set and Queue implementations using generics",
        "Text-analysis tool built with lambdas, Streams and regular expressions",
        "Reads files with Java I/O",
      ],
      tags: ["Java", "Generics", "Lambdas", "Streams", "Regex"],
      repo: "",
      demo: "",
      badge: "",
    },
    {
      id: "oop-sims",
      title: "Hotel, Java Lamp & Car Crash",
      summary: "Small simulations for practising object-oriented design.",
      text: "Exercises that each focus on one part of object-oriented programming.",
      points: [
        "Inheritance, polymorphism and composition",
        "Abstract classes, interfaces and enums",
      ],
      tags: ["Java", "OOP"],
      repo: "",
      demo: "",
      badge: "",
    },
    {
      id: "java-vs-tests",
      title: "Java vs Tests",
      summary: "Problem-solving exercises checked by JUnit tests, using both recursion and iteration.",
      text: "Each exercise comes with JUnit tests, and the goal is to make them pass.",
      points: [
        "Solutions written with recursion and with loops",
        "Every solution checked by JUnit tests",
      ],
      tags: ["Java", "JUnit", "Recursion"],
      repo: "",
      demo: "",
      badge: "",
    },
  ],

  // The curriculum card at the top of code-for-all.html
  codeForAll: {
    // The "My experience" card, one paragraph per item
    experience: [
      "From June to December 2026 I took part in the Code for All_ Software Engineering & AI Bootcamp in Porto. I arrived as a science teacher who liked to code. I left as a developer.",
      "We built from the ground up. First Java, object-oriented design, algorithms and data structures. Then networking and concurrency, where I wrote servers with raw sockets and threads. Then databases, the web, Spring, testing and, to finish, generative AI with Spring AI.",
      "Along the way I kept building. JavaBank grew with me for 10 weeks, from Servlets and JSP to a Spring REST API with an AI assistant. I made a game and servers with classmates, learned to give and take code reviews, pair-programmed, and finished the bootcamp with a full-stack team project.",
      "The biggest lesson wasn't a framework. It was learning how to learn: when I meet a new tool now, I know which questions to ask.",
    ],
    heading: "What the bootcamp covered",
    areas: [
      {
        title: "Software development",
        text: "Most of the course was about solving problems and building small and large software systems in a way that doesn't depend on the language. Working through classic programming and industry problems gave me a way of thinking I can bring to any programming problem.",
        stack: ["Java", "Spring", "Hibernate", "JUnit", "Mockito", "Git", "PostgreSQL", "Maven"],
      },
      {
        title: "Web technologies",
        text: "Building complete web apps: interactive, working interfaces, and the back ends that support them.",
        stack: ["HTML", "CSS", "JavaScript", "Spring MVC", "Tomcat", "Thymeleaf"],
      },
      {
        title: "Ready for any platform",
        text: "Solid foundations in algorithms, the internet and the web, concurrency and databases. When I meet a new technology or tool, I know which questions to ask.",
        stack: ["Hibernate", "Tomcat", "Spring Framework"],
      },
      {
        title: "Artificial intelligence",
        text: "First steps into AI: supervised and unsupervised learning, prompt engineering, and adding generative AI features to my own apps.",
        stack: ["Spring AI"],
      },
    ],
  },

  // The "What's next" page (future.html)
  future: {
    nextStep: {
      title: "The next step: my first developer role",
      paragraphs: [
        "The bootcamp is done. Now I want to write code that real people rely on.",
        "I'm looking for my first role as a software developer, in a team that ships, reviews each other's code and isn't afraid of hard problems. Back end, full-stack or something new: I care more about the people and the problems than the job title.",
        "What I bring: a scientist's method, a teacher's patience, and six months of intensive Java behind me. Give me a codebase and a first ticket, and I'll learn fast, ask the right questions and deliver.",
      ],
    },
    building: [
      {
        title: "Youth football club manager",
        text: "Finish the back end, then build the React and TypeScript front end so coaches, players and parents can use it on their phones.",
        status: "In progress",
      },
      {
        title: "M3GAN Guardian",
        text: "Take my team's final project further: a PostgreSQL database, login with Spring Security, and real locations from the phone.",
        status: "In progress",
      },
      {
        title: "Finance manager",
        text: "Finish the categories, then add transactions, monthly summaries and reports, with private user accounts last.",
        status: "In progress",
      },
      {
        title: "Code for All_ projects on GitHub",
        text: "Clean up my bootcamp projects, write a README for each one and publish them, starting with JavaBank.",
        status: "Next",
      },
    ],
    learning: ["Spring Boot", "React", "TypeScript", "Docker", "Spring AI"],
  },

  // Education and experience, newest first.
  timeline: [
    {
      when: "Jun – Dec 2026",
      title: "Software Engineering & AI Bootcamp",
      place: "Code for All_, Porto",
      text: "Completed on 15 December 2026. Intensive training in Java, algorithms, databases, concurrency, web technologies, REST APIs and generative AI.",
    },
    {
      when: "May 2025 – now",
      title: "Biology and Geology teacher",
      place: "Externato Luís de Camões, Ovar",
      text: "Teach 10th–12th grade classes and bring software and AI tools into the classroom.",
    },
    {
      when: "May – Nov 2024",
      title: "Geology technician",
      place: "GeoAviz, Aveiro",
      text: "Collected and analysed geophysical field data.",
    },
    {
      when: "2020 – 2024",
      title: "Bachelor's in Biology and Geology Education",
      place: "Universidade de Aveiro",
      text: "Scientific research methods, sample collection, and data analysis and interpretation.",
    },
  ],
};
