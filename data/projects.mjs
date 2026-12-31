// Add a project by adding an object. `url` is optional; `details` is the "Behind the build" text.
export const projectsPage = {
  title: "Things I've built and led",
  intro: "Two web apps I made on my own time, and four enterprise systems from my day jobs.",
};
export const projects = [
  {
    group: "Personal projects", title: "RoboKids Studio", url: "https://robokids-studio.vercel.app",
    summary: "A robotics coding studio for kids aged 5 to 14. They snap blocks together, press Run, and a virtual board and robot respond right away.",
    details: [
      "It has about 60 working blocks in 13 categories, 9 lessons with quizzes, 8 challenge puzzles and 20 badges. Children can switch to a text view and see their blocks as JavaScript-style code.",
      "The part underneath is an execution engine that walks the block program directly instead of generating code and evaluating it. That is what lets the running block glow in the editor, and what lets Stop always work. The robot arena adds differential-drive physics, distance and line sensors, and six playgrounds.",
      "Everything runs in the browser. There are no accounts and no server.",
    ],
    tags: ["TypeScript", "React", "Blockly", "Vite"],
  },
  {
    group: "Personal projects", title: "FreeLiveTvHub", url: "https://freelivetv-gold.vercel.app",
    summary: "A live TV web app for publicly listed free-to-air channels, with search, favorites and a player that explains what went wrong when a stream fails.",
    details: [
      "The app reads the public iptv-org playlist, works out each channel's country and language, and caches the list for six hours. Favorites and recently watched channels stay in the browser.",
      "Most of the work went into the player. Public streams go offline, use odd codecs or refuse to play on secure pages, so it retries, recovers from media errors, and then says plainly which problem it hit.",
    ],
    tags: ["TypeScript", "React", "HLS.js", "Tailwind CSS"],
  },
  {
    group: "Professional work", title: "Commercial banking microservices", place: "Fifth Third Bank",
    summary: "Designed and delivered .NET Core and Angular microservices with a team of more than 30 across .NET, Python, Java, mainframe, data and CRM.",
    details: [
      "The services ran on Azure with Docker and Kubernetes, alongside event-driven services on AWS that supported more than 5 million customers. Kafka carried real-time transaction processing.",
      "Automating CI/CD with Azure DevOps, GitHub, Jenkins and OpenShift cut deployment time by 40%. Integrating DB2 and tuning its queries improved data retrieval by 35%.",
    ],
    tags: [".NET Core", "Angular", "Azure", "AWS", "Kafka", "Terraform"],
  },
  {
    group: "Professional work", title: "Treasury management platform", place: "First Horizon",
    summary: "Built treasury applications for secure, high-volume transaction processing, and moved legacy data to PostgreSQL with no downtime at cutover.",
    details: [
      "The platform used .NET Core and Python behind Angular interfaces, with Kafka on AWS streaming transaction events, account notifications and audit logs.",
      "Scripted pipelines handled the SQL Server to PostgreSQL migration. Terraform provisioned the infrastructure, and New Relic dashboards and alerts supported the on-call team.",
    ],
    tags: [".NET Core", "Python", "Angular", "PostgreSQL", "Kafka"],
  },
  {
    group: "Professional work", title: "Point-of-sale application", place: "Wipro, for Shell",
    summary: "Architect and project manager for Shell's point-of-sale application, leading a 20-person team onshore and offshore.",
    details: [
      "The role covered the high-level design and guiding the offshore team as they turned it into working software. Reusable .NET components kept screens consistent, and TypeScript and React modernized the front end.",
    ],
    tags: [".NET Core", "React", "TypeScript", "Azure DevOps"],
  },
  {
    group: "Professional work", title: "Applications for UNHCR", place: "HCLTech",
    summary: "Led a 12-person team of analysts, developers and testers from requirements to production for the UN refugee agency.",
    details: [
      "The work moved existing Web Forms applications toward current .NET Core and React. Sensitive data was protected with tokenization and OAuth 2.0, and Python tools automated deployment and monitoring.",
    ],
    tags: [".NET Core", "React", "OAuth 2.0", "Python"],
  },
];
