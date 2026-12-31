// Sample data for the small demos in the projects section.
export const plans = {
  Frontend: {
    score: 82,
    gaps: [
      ["Testing", "medium"],
      ["Accessibility", "low"],
    ],
    days: [
      "JavaScript: closures, promises, events",
      "React: hooks, state, rendering",
      "CSS layout and responsive screens",
      "Build a small app against a REST API",
      "Mock interview and revision",
    ],
  },
  Backend: {
    score: 76,
    gaps: [
      ["Caching", "high"],
      ["Rate limiting", "medium"],
    ],
    days: [
      "Node.js: event loop, streams, errors",
      "Express: routing and middleware",
      "MongoDB: schemas, indexes, aggregation",
      "JWT login and API security",
      "Mock interview and revision",
    ],
  },
  "Full stack": {
    score: 79,
    gaps: [
      ["System design", "high"],
      ["Testing", "medium"],
    ],
    days: [
      "JavaScript on both sides",
      "React screens and data fetching",
      "Express APIs with MongoDB",
      "Deploy one app, start to finish",
      "Mock interview and revision",
    ],
  },
};

export const chat = [
  {
    ask: "What does Subhan do?",
    reply:
      "He is a full-stack developer, now a MERN Stack Developer Intern at Bexo.ai. He builds the screens, the APIs and the database side of web apps.",
  },
  {
    ask: "Where has he used AI?",
    reply:
      "In all three projects here. Interview Planner and NIPUN run on Google Gemini, and SkillSwap uses OpenAI to explain its matches.",
  },
  {
    ask: "How do I reach him?",
    reply: "Email is best: mohdsubhan215@gmail.com. His GitHub and LinkedIn are at the bottom of this page.",
  },
];

export const swap = {
  skills: ["React", "Design", "Python", "Guitar"],
  people: [
    { name: "Aisha", teaches: ["Design", "Guitar"], wants: ["React"] },
    { name: "Rohan", teaches: ["Python"], wants: ["Design", "React"] },
    { name: "Meera", teaches: ["React"], wants: ["Python", "Guitar"] },
    { name: "Kabir", teaches: ["Guitar", "Python"], wants: ["Design"] },
    { name: "Zoya", teaches: ["React", "Design"], wants: ["Python"] },
    { name: "Arjun", teaches: ["Guitar"], wants: ["Python", "React"] },
    { name: "Naina", teaches: ["Design", "React"], wants: ["Guitar"] },
  ],
};

// The scoring from SkillSwap's matchController.js: two points for each direction that fits, 25% per point
export const findMatches = (teach, learn) =>
  swap.people
    .map((person) => {
      const teachesMe = person.teaches.includes(learn);
      const learnsFromMe = person.wants.includes(teach);
      const parts = [];
      if (teachesMe) parts.push(`can teach you ${learn}`);
      if (learnsFromMe) parts.push(`wants to learn ${teach} from you`);
      return {
        name: person.name,
        fit: ((teachesMe ? 2 : 0) + (learnsFromMe ? 2 : 0)) * 25,
        reason: `${person.name} ${parts.join(" and ")}.`,
      };
    })
    .filter(({ fit }) => fit > 0)
    .sort((a, b) => b.fit - a.fit)
    .slice(0, 3);
