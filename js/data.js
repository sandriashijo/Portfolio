/* ============================================================
   EDIT THIS FILE to change what the portfolio page says.
   Save, push to GitHub, and the site updates itself.
   ============================================================ */
window.SITE = {
  // Contact form. See README.txt for how to get a free access key (2 minutes).
  contactEmail: "sandriashijo@karunya.edu.in",
  web3formsKey: "56d6b48f-88ca-4af1-ad97-7086aad10451",
  formSubject: "New message from your portfolio",

  name: { first: "SANDRIA", last: "SHIJO" },
  eyebrow: "// hello, world — I'm",
  roles: ["CSE • AI & ML Student", "Python · C · Arduino · Linux", "Learning · Building · Shipping"],
  intro: "B.Tech student turning a science background into <b>code, circuits and intelligent systems</b>, one build at a time.",
  heroChips: ["Hackathon participant", "HR Student Coordinator", "Full-stack intern"],

  links: {
    email: "sandriashijo@karunya.edu.in",
    linkedin: "https://www.linkedin.com/in/sandria-shijo",
    linkedinLabel: "linkedin.com/in/sandria-shijo",
    github: "https://github.com/sandriashijo",
    githubLabel: "github.com/sandriashijo"
  },

  terminal: [
    "$ whoami", "sandria.shijo",
    "$ cat focus.txt", "CSE + AI/ML · Python · C · IoT",
    "$ python3 progress.py", "learning_mode = True", "projects = 4"
  ],

  about: {
    paragraphs: [
      "B.Tech student in <b>Computer Science and Engineering</b>, specializing in <b>Artificial Intelligence and Machine Learning</b>, at Karunya Institute of Technology and Sciences, Coimbatore. I'm passionate about how data, algorithms and deep learning can solve complex, real-world problems and automate decision-making.",
      "I come from a biology and science background, which gives me a different way of looking at technology. I'm now moving into programming, digital logic design and applied AI/IoT systems, with hands-on work in C, Python, Arduino and web development."
    ],
    facts: [
      ["From", "Kothamangalam, Kerala"],
      ["College", "Karunya Institute of Technology and Sciences"],
      ["Field", "CSE — AI & ML"]
    ],
    focus: [
      { title: "Python and logical building", text: "Writing clean, structured programs and sharpening problem-solving." },
      { title: "Mathematics for ML", text: "Linear algebra and statistics, the groundwork under every model." },
      { title: "Data structures, algorithms and predictive modelling", text: "Learning how to organize data and build models that predict." }
    ],
    aim: "Building smart software applications, taking part in data science hackathons, and contributing to open-source AI initiatives."
  },

  skills: [
    { title: "Languages", items: ["C", "Python (core, functions, OOP)", "C++ (Arduino)", "HTML5", "CSS3", "JavaScript"] },
    { title: "Domains", items: ["Digital system design", "Embedded systems and IoT", "Linux CLI", "AI and ML fundamentals", "Full-stack web development"] },
    { title: "Tools and hardware", items: ["VS Code", "Git", "GitHub", "GitHub Pages", "Arduino UNO R4 Wi-Fi", "ESP32", "OpenCV"] },
    { title: "Learning now", learn: true, items: ["Mathematics for ML", "Data structures and algorithms", "Predictive modelling"] },
    { title: "Beyond code", items: ["Teamwork and coordination", "Communication", "Leadership"] }
  ],

  // link: "" hides the button. Paste a GitHub URL to show it.
  projects: [
    {
      featured: true,
      tag: "IoT · EMBEDDED · EDGE AI",
      title: "VisionSync Edge-AI Smart Microscope",
      text: "Contributed to a compact cyber-physical microscope prototype that combines microcontroller actuation (ESP32 / Arduino UNO R4 Wi-Fi) with Python and OpenCV vision for automated focusing and specimen analysis.",
      stack: ["ESP32", "Arduino UNO R4 Wi-Fi", "Python", "OpenCV"],
      link: ""
    },
    {
      tag: "DIGITAL SYSTEM DESIGN",
      title: "Smart Car Parking System",
      text: "A digital-logic parking system that uses decoder concepts to control slot decoding and parking-status indication.",
      stack: ["Decoders", "Combinational logic"],
      link: ""
    },
    {
      tag: "C PROGRAMMING",
      title: "Smart Carbon Footprint System",
      text: "A structured C application that estimates and tracks carbon footprint metrics using modular functions, conditional logic and console input.",
      stack: ["C", "Modular design"],
      link: ""
    },
    {
      tag: "WEB · ARDUINO · PYTHON",
      title: "Developer portfolio and mini-projects",
      text: "A responsive portfolio on GitHub Pages, plus Arduino UNO R4 Wi-Fi LED and serial-control sketches and beginner Python scripts.",
      stack: ["HTML5", "CSS3", "JavaScript", "Arduino C++", "Python"],
      link: "https://github.com/sandriashijo"
    }
  ],

  experience: [
    {
      when: "2 months",
      role: "Full-Stack Web Development Intern",
      org: "InternzValley",
      points: ["Built end-to-end web applications across frontend and backend.", "Applied the work in real-world development workflows."]
    },
    {
      when: "2026 – present",
      role: "HR Student Coordinator",
      org: "Global Connect Club (GCC), Karunya Institute of Technology and Sciences",
      points: ["Connect with fellow students and contribute to team activities.", "Building leadership, communication and coordination skills."]
    }
  ],

  credentials: [
    { issuer: "Cisco", title: "Introduction to IoT", note: "Verified digital badge.", link: "" },
    { issuer: "The Linux Foundation", title: "Introduction to Linux (LFS101)", note: "Core Linux systems and command-line tools." },
    { issuer: "G-TEC Education", title: "Certificate Course in Python", grade: "A+ grade" },
    { issuer: "Karunya AIML · IEEE Computer Society · ACM", title: "10-Day AI Bootcamp", note: "Hands-on, applied AI for real-world problems." },
    { issuer: "MATRIX Association, Karunya", title: "Embedded Systems and IoT Prototyping", note: "Value-added course on combining hardware with intelligent systems." }
  ],

  journey: [
    { when: "BEFORE", title: "Class XII, Science stream", text: "Biology, Mathematics, Physics, Chemistry and English." },
    { when: "2026", title: "Started B.Tech CSE (AI & ML)", text: "Karunya Institute of Technology and Sciences, Coimbatore." },
    { when: "2026", title: "First builds and courses", text: "Python, Linux, IoT, a 10-day AI bootcamp, a hackathon and a full-stack internship." },
    { when: "NOW", title: "Building the foundation", text: "Python, mathematics for ML, data structures and algorithms." },
    { when: "NEXT", title: "Ship more, collaborate more", text: "More projects, data science hackathons and open-source AI." }
  ],

  contact: {
    heading: "Let's connect",
    text: "Eager to connect with AI researchers, tech professionals, seniors and peers to learn, grow and collaborate on cutting-edge tech projects."
  },

  footer: "© 2026 Sandria Shijo · Made with curiosity <3",

  // What Sanjo says. Change any line you like.
  sanjo: {
    hero: "Hi, I'm Sanjo!",
    about: "Meet my human!",
    skills: "Python, C, Arduino...",
    projects: "Ooh, shiny projects!",
    experience: "Interned, led, built!",
    credentials: "So many badges!",
    journey: "Step by step!",
    contact: "Got a message for her?",
    idle: ["Training a model...", "Loss is going down!", "Check out the projects!", "Hello, world!", "Open to opportunities!", "Psst, there's a resume page."]
  }
};
