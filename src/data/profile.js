// Everything the site says about Subhan lives here. Edit this file to update the page.
export const profile = {
  name: "Mohd Subhan",
  role: "Full-stack developer",
  email: "mohdsubhan215@gmail.com",
  // Access key from https://web3forms.com, which sends contact form messages to the email it was made for.
  // It is meant to be public, so it is fine to commit.
  formKey: "6e8bbadb-1244-4aff-bcee-d0c70d0ab4e2",
  github: "https://github.com/SubhanDeveloper215",
  linkedin: "https://www.linkedin.com/in/mohd-subhan-616b4522a/",
  resume: "/Mohd_Subhan_Resume.pdf",
  intro: "I build web apps with React, Node.js and MongoDB, and put AI models to work inside them.",
  about: [
    "I work across the whole app: the React screens, the Express APIs and the MongoDB data behind them. My own projects connect an AI model to an app with real accounts and saved history.",
    "Away from the keyboard I like travelling and watching meaningful cinema.",
  ],
};

export const ticket = {
  from: { code: "MCA", place: "Kurukshetra University" },
  to: { code: "DEV", place: "MERN stack at Bexo.ai" },
  details: [
    ["Name", "Mohd Subhan"],
    ["Now", "MERN Stack Developer Intern"],
    ["At", "Bexo.ai"],
    ["Speaks", "English, Hindi, Urdu"],
  ],
};

// `demo` picks a component in src/sections/Projects.jsx
export const projects = [
  {
    name: "Interview Planner",
    demo: "planner",
    hue: "mint",
    text: "Paste a job description and your resume. It scores the match, points out what is missing and plans your preparation day by day.",
    points: [
      "Likely questions, each with a model answer",
      "Writes a resume PDF for that job",
      "Private reports behind a JWT login",
    ],
    stack: "React.js, Node.js, Express.js, MongoDB, Google GenAI, Puppeteer, SCSS",
    links: [
      { label: "Open the live app", href: "https://interview-ai-project-1.onrender.com/" },
      { label: "Code", href: "https://github.com/SubhanDeveloper215/interview-ai-project" },
    ],
  },
  {
    name: "NIPUN AI Chatbot",
    demo: "chat",
    hue: "violet",
    text: "A chat app in the style of Google Gemini. It keeps the thread of a conversation, and your past chats are there when you come back.",
    points: [
      "Email OTP check at sign-up",
      "Users, chats and messages saved in MongoDB",
      "Remembers the context of a chat",
    ],
    stack: "React.js, Node.js, Express.js, MongoDB, Google Gemini, Nodemailer",
    links: [],
  },
  {
    name: "SkillSwap",
    demo: "swap",
    hue: "blue",
    text: "Teach what you know, learn what you don't. It finds people whose skills fit yours in both directions, and says why they fit.",
    points: [
      "Best five matches, explained by AI",
      "Swap requests you can accept or reject",
      "Chat that can polish your message",
    ],
    stack: "React.js, Node.js, Express.js, MongoDB, OpenAI",
    links: [{ label: "Code", href: "https://github.com/SubhanDeveloper215/SkillSwap-" }],
  },
];

// Each group is a constellation. A star is [name, x, y] around the centre of its group, and `lines` joins
// the stars in that order. `at` is the centre on the wide sky, `atNarrow` on the tall sky for phones.
export const skills = [
  {
    group: "Frontend",
    at: [190, 200],
    atNarrow: [125, 130],
    lines: [5, 4, 2, 0, 1, 3, 4],
    stars: [
      ["React.js", 2, -90],
      ["React Hooks", -46, -56],
      ["HTML5", 48, -34],
      ["CSS3", -40, -4],
      ["SCSS", 14, 32],
      ["Responsive design", -22, 88],
    ],
  },
  {
    group: "Backend",
    at: [410, 420],
    atNarrow: [375, 130],
    lines: [0, 1, 2, 3, 5, 4, 2],
    stars: [
      ["Node.js", -58, -88],
      ["Express.js", -24, -62],
      ["REST APIs", -6, -22],
      ["JWT login", 52, 2],
      ["Nodemailer", -14, 44],
      ["Puppeteer", 40, 80],
    ],
  },
  {
    group: "Data and AI",
    at: [620, 190],
    atNarrow: [250, 335],
    lines: [0, 1, 2, 0],
    stars: [
      ["MongoDB", -40, -50],
      ["Google Gemini API", 44, -14],
      ["Prompt engineering", -14, 52],
    ],
  },
  {
    group: "Tools",
    at: [820, 420],
    atNarrow: [125, 540],
    lines: [0, 1, 3, 5, 4, 2],
    stars: [
      ["Git", -26, -88],
      ["GitHub", 30, -66],
      ["VS Code", -50, -26],
      ["npm", 50, -8],
      ["Claude", -44, 38],
      ["OpenAI Codex", 12, 78],
    ],
  },
  {
    group: "Foundations",
    at: [1015, 200],
    atNarrow: [375, 540],
    lines: [0, 1, 3, 5, 6, 4, 2, 0],
    stars: [
      ["JavaScript", 0, -98],
      ["C", 44, -66],
      ["Data structures", -44, -40],
      ["DBMS", 56, -8],
      ["Operating systems", -52, 24],
      ["Networks", 38, 56],
      ["OOP", -8, 94],
    ],
  },
];

export const journey = [
  {
    when: "2024 to 2026",
    title: "Master of Computer Applications",
    where: "SD Institute of Management and Technology, Kurukshetra University",
    text: "CGPA of 8.0 in the first year.",
  },
  {
    when: "Courses",
    title: "CSS and JavaScript, and the SAURYA Program",
    where: "Udemy. UP Government with Skilling You",
    text: "Front-end basics, then startup fundamentals.",
  },
  {
    when: "Ongoing",
    title: "2.0 Job-Ready AI-Powered Cohort",
    where: "Sheryians Coding School",
    text: "Web development, data structures and algorithms, and aptitude.",
  },
  {
    when: "Now",
    title: "MERN Stack Developer Intern",
    where: "Bexo.ai",
    text: "Building responsive screens and REST APIs, managing the database, and handling login on both sides. AI tools such as Claude and OpenAI Codex are part of the daily work.",
  },
];
