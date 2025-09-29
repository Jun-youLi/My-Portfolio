// All copy comes from the user's resume (fields normalized for the UI).
// Source: uploaded resume file.  // ← provenance note

export const profile = {
  name: "Jun-You Li",
  title: "AI Co-op Student • Software & Web",
  location: "Toronto, ON",
  email: "jli560@my.centennialcollege.ca",
  phone: "647-821-9502",
  links: {
    github: "https://github.com/Jun-youLi",     //GitHub URL
    linkedin: "https://www.linkedin.com/in/jun-you-li-581846364/",   //LinkedIn URL
    resumePdf: "/Jun-You Li Resume.pdf",
  },
  summary:
    "Adaptable AI Co-op student with a long-standing passion for technology and gaming. Comfortable with Python, SQL, C#, Java, JavaScript and Web technologies; quick to learn and ship.",

  skills: {
    programming: ["Python","SQL","C#","Java","JavaScript","HTML/CSS"],
    tools: ["Visual Studio","VS Code","Eclipse","Spyder/Anaconda","SQL Developer","MongoDB Compass"],
    practices: ["SDLC","Agile (Scrum)","Waterfall"],
    collab: ["Git","GitHub","Git Bash","Jira"],
    web: ["Web Development","Interface Design"]
  },

  education: [
    {
      school: "Centennial College",
      program: "Software Engineering Technology - Artificial Intelligence (Co-op), Advanced Diploma",
      time: "Sept 2024 – Present",
      location: "Toronto, ON",
      courses: [
        "AI Systems Design","Introduction to AI","Java Programming","Linear Algebra & Statistics",
        "Web Application Development","C# Programming","Software Engineering Fundamentals"
      ]
    }
  ],

  projects: [
    {
      title: "Reaction Speed Test",
      img: "/project1.png",
      tags: ["JavaScript","HTML","CSS","UX"],
      blurb:
        "Interactive reaction speed tester with real-time stats and early click detection.",
      details: [
        "Tracks best/average/last times; keyboard-ready UI.",
        "Exports results as JSON for later analysis."
      ]
    },
    {
      title: "Bug Smasher (Canvas Game)",
      img: "/project2.png",
      tags: ["HTML5 Canvas","JavaScript","Game"],
      blurb:
        "Browser game with random positions, scoring, difficulty ramp, and end modal.",
      details: [
        "Real-time HUD (score/time/speed), pause/reset controls.",
        "Practiced AJAX via JSON fetch simulation."
      ]
    },
    {
      title: "PlanVoyage AI (Concept)",
      img: "/project3.png",
      tags: ["React","LLM","Planning"],
      blurb:
        "AI itinerary planner handling constraints and smart suggestions.",
      details: [
        "Focus on UX flows, validation and explainable outputs.",
        "Future work: integrate real APIs and auth."
      ]
    }
  ],

  interests: [
    "Gaming & PC hardware enthusiast",
    "Exploring AI tools & automation",
    "Video editing & photography"
  ],

  development: [
    "Building an AI-powered caffeine tracker for intake prediction and sleep/focus insights.",
    "Self-study: Flask web dev, data visualization, AI tooling."
  ]
};
