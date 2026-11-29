export type Role = {
  title: string;
  start: string;
  end: string;
  highlights: string[];
};

export type Job = {
  company: string;
  contract?: boolean;
  roles: Role[];
  stack?: string[];
};

export type SkillGroup = {
  label: string;
  skills: string[];
};

export type Link = {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "x" | "medium";
};

export const profile = {
  name: "Brannon Glover",
  title: "Senior Web Developer",
  company: "Warner Bros. Discovery",
  location: "Atlanta, GA",
  summary:
    "I build and maintain the shared React components that ship across Warner Bros. Discovery's brands, from Figma to Storybook to production, with AI tools like Cursor and Claude in my daily workflow.",
  about: [
    "I've been building for the web for more than 25 years: freelance sites for my own shop, a decade at Turner Broadcasting on ad and analytics tooling, a run of React contracts, and now front-end work at Warner Bros. Discovery.",
    "These days I work in a component monorepo, styling with SASS from Figma designs, documenting in Storybook, and leaning on AI tools like Cursor and Claude to move faster, including finding and fixing security issues across Adult Swim.",
    "I've loved every minute of it, the good times and the bad, since that's what made me who I am today. Feel free to look around, and reach out if you need a developer.",
  ],
  resume: {
    href: "/Brannon-Glover-Resume.pdf",
    label: "Download résumé",
  },
};

export const links: Link[] = [
  { name: "GitHub", url: "https://github.com/brannonglover", icon: "github" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/brannon-glover-31a22212/",
    icon: "linkedin",
  },
  { name: "X", url: "https://x.com/BrannonGlover", icon: "x" },
  { name: "Medium", url: "https://medium.com/@brannonglover", icon: "medium" },
];

export const skills: SkillGroup[] = [
  {
    label: "Front end",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "React Hooks",
      "Context",
      "Redux",
      "HTML5",
      "CSS",
      "SASS",
      "styled-components",
    ],
  },
  {
    label: "Design systems",
    skills: ["Storybook", "Figma", "Component monorepos"],
  },
  {
    label: "AI-assisted development",
    skills: ["Cursor", "Claude", "VS Code"],
  },
  {
    label: "Platform & delivery",
    skills: [
      "AWS (S3, ECS, ECR)",
      "GitHub Actions",
      "Docker",
      "Git",
      "REST",
      "JSON",
      "SQL",
    ],
  },
  {
    label: "Process & ops",
    skills: ["Jira", "Confluence", "PagerDuty", "Agile / Kanban"],
  },
  {
    label: "CMS",
    skills: ["Drupal", "WordPress", "AEM"],
  },
];

export const experience: Job[] = [
  {
    company: "Warner Bros. Discovery",
    stack: ["React", "SASS", "Storybook", "Figma", "Cursor", "AWS", "PagerDuty"],
    roles: [
      {
        title: "Senior Web Developer",
        start: "2021",
        end: "Present",
        highlights: [
          "Used AI-assisted development in Cursor to find and fix security issues across Adult Swim",
          "Work with Cursor and Claude as everyday development tools alongside VS Code",
          "Build and style components used throughout WBD with SASS, working from Figma designs",
          "Work in a monorepo where each component owns its own JavaScript and styling",
          "Build, maintain and showcase the component library in Storybook, and present components to brands",
          "Supervise contractors and work with QA to keep projects on schedule",
          "Prioritize and organize stories in Jira alongside project managers and designers",
          "Stay on top of alerts and incidents with PagerDuty",
          "Ship continuously with GitHub Actions on AWS (S3, ECS, ECR)",
        ],
      },
    ],
  },
  {
    company: "Home Depot",
    contract: true,
    stack: ["React", "Hooks", "SASS"],
    roles: [
      {
        title: "Staff Software Engineer",
        start: "2021",
        end: "2021",
        highlights: [
          "Helped migrate the Customer Search portal from Angular to React",
          "Built components with React, Hooks and SASS",
          "Worked alongside the project manager and designer on design and UX ideas, turning suggestions into tickets",
          "Supported other developers on React best practices",
        ],
      },
    ],
  },
  {
    company: "Paya",
    contract: true,
    stack: ["React", "Hooks", "SASS", "styled-components"],
    roles: [
      {
        title: "Senior Software Engineer",
        start: "2020",
        end: "2021",
        highlights: [
          "Built new features for Paya's brand with React, Hooks, SASS and styled-components",
          "Refactored the main project to remove issues inherited from a third-party vendor",
          "Maintained Paya's tools and fixed security vulnerabilities",
          "Worked in Agile sprints with the Scrum Master in Jira",
        ],
      },
    ],
  },
  {
    company: "Recon Velocity",
    contract: true,
    stack: ["React", "TypeScript", "SASS", "Figma"],
    roles: [
      {
        title: "Senior Web Developer",
        start: "2020",
        end: "2021",
        highlights: [
          "Built a customer-facing vehicle details page (VDP) with React Hooks, TypeScript and SASS",
          "Worked with backend developers to design the REST endpoints behind it",
          "Partnered closely with UX and backend, building from Figma designs",
          "Managed work in Jira with stories and subtasks on a Kanban board",
        ],
      },
    ],
  },
  {
    company: "Luckie",
    contract: true,
    stack: ["AEM", "React", "JavaScript"],
    roles: [
      {
        title: "Senior Web Developer",
        start: "2019",
        end: "2020",
        highlights: [
          "Developed and maintained client websites with AEM, React, JavaScript and CSS",
          "Led teams to keep developers and projects on track, and mentored junior developers",
          "Reviewed pull requests before merging to staging",
          "Strategized with project managers to meet client needs",
        ],
      },
    ],
  },
  {
    company: "United Group Programs",
    stack: ["React", "Redux", "SASS", "styled-components"],
    roles: [
      {
        title: "Senior Web Developer",
        start: "2019",
        end: "2019",
        highlights: [
          "Developed and maintained company portals in React, Redux, SASS and styled-components",
          "Worked with engineering to set up REST endpoints",
          "Reviewed pull requests before merging to staging",
        ],
      },
    ],
  },
  {
    company: "DC Blox",
    contract: true,
    stack: ["React", "Redux", "SASS"],
    roles: [
      {
        title: "Senior Web Developer",
        start: "2018",
        end: "2019",
        highlights: [
          "Developed and maintained the site in React, Redux and SASS",
          "Delivered work in weekly and bi-weekly sprints",
          "Reviewed pull requests before merging to staging",
        ],
      },
    ],
  },
  {
    company: "Turner Broadcasting",
    stack: ["JavaScript", "Adobe Analytics", "Python", "jQuery"],
    roles: [
      {
        title: "Analytics · Technical Implementation Consultant",
        start: "2017",
        end: "2018",
        highlights: [
          "Turned stakeholder tracking requirements into Standard Design Requirements (SDR) documents",
          "Implemented JavaScript web tracking, and worked with vendors on mobile and OTT app tracking",
          "Partnered with QA, Research and an offshore dev team to speed up turnaround",
        ],
      },
      {
        title: "Analytics · Senior Web Developer",
        start: "2012",
        end: "2017",
        highlights: [
          "Developed and maintained the JavaScript measurement library (JSMD) behind Adobe Analytics, Nielsen and comScore tracking",
          "Created a local build script in Python and JavaScript so the team could test builds locally",
          "Consulted on iOS and Android analytics tracking",
          "Helped plan the move to a tag management platform with leadership",
        ],
      },
      {
        title: "Ad Services · Web Developer",
        start: "2008",
        end: "2012",
        highlights: [
          "Built and maintained the team's JavaScript QA tool",
          "Built the ad skin template system in JavaScript and jQuery",
          "Built the in-house interstitial for video, Flash and image ads",
        ],
      },
    ],
  },
  {
    company: "Georgia Department of Education",
    contract: true,
    stack: ["XSLT", "SQL Server", "XHTML"],
    roles: [
      {
        title: "Web Content Manager",
        start: "2007",
        end: "2008",
        highlights: [
          "Met client deadlines on a two-builds-a-week release cycle",
          "Managed XSLT-based sites with Visual Studio, SQL Server and standards-based XHTML",
        ],
      },
    ],
  },
  {
    company: "Goodboy, Inc.",
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    roles: [
      {
        title: "Owner / Web Services Administrator",
        start: "2000",
        end: "2012",
        highlights: [
          "Ran my own freelance web business, taking sites from mock-up to launch",
          "Designed and built cross-browser sites for businesses and individuals",
          "Provided search engine optimization and hands-on customer service",
        ],
      },
    ],
  },
];

export const education = [
  {
    degree: "Associate of Applied Science",
    major: "Internet Technologies",
    school: "Sandhills Community College",
    location: "Southern Pines, NC",
    year: "2004",
  },
];
