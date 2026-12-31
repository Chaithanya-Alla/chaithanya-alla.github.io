// Career, education, certifications and skills.
export const wayPage = {
  title: "How I got here",
  intro: "Fourteen years of roles, study and tools, starting with a developer job in 2012.",
  tabs: [
    { id: "career", label: "Career", about: "Eight roles across insurance, banking, energy, healthcare and the public sector." },
    { id: "education", label: "Education", about: "A bachelor's degree in India, then a master's in New York." },
    { id: "certifications", label: "Certifications", about: "Courses and credentials, newest first." },
    { id: "toolbox", label: "Toolbox", about: "What I work with, grouped by what it is for." },
  ],
};
// start/end are decimal years and draw the timeline on the home page.
export const career = [
  { org: "Great American Insurance Group", short: "Great American", role: "Technical Lead Manager", when: "2026 to now", start: 2026.42, end: 2027,
    text: "Leading three .NET and Angular engagements, with architecture, Snowflake data work, AI and automation, and L1 to L3 application support." },
  { org: "Fifth Third Bank", short: "Fifth Third Bank", role: "Technical Lead Manager", when: "2024 to 2026", start: 2024.25, end: 2026.42,
    text: "Led more than 30 people on commercial banking platforms and mentored more than 14 developers. Cut deployment time by 40% through CI/CD automation." },
  { org: "First Horizon Corporation", short: "First Horizon", role: "Senior .NET Developer and Architect", when: "2022 to 2024", start: 2022.84, end: 2024.16,
    text: "Designed and built treasury management applications in .NET Core, Python and Angular, including production support." },
  { org: "Wipro, for Shell", short: "Wipro", role: "Senior Architect", when: "2022", start: 2022.08, end: 2022.66,
    text: "Architect and project manager for the point-of-sale application, with a 20-person team across onshore and offshore." },
  { org: "HCLTech, for UNHCR", short: "HCLTech", role: "Senior Technical Lead", when: "2019 to 2021", start: 2019.25, end: 2021.75,
    text: "Led 12 analysts, developers and testers from requirements to production on .NET Core and React applications." },
  { org: "Cognizant", short: "Cognizant", role: "Associate", when: "2016 to 2019", start: 2016.67, end: 2019.25,
    text: "Built features, WCF services and AngularJS interfaces for a .NET web application on an Agile team." },
  { org: "Humana", short: "Humana", role: "System Engineer", when: "2015 to 2016", start: 2015.67, end: 2016.67,
    text: "Developed and supported a healthcare web application with ASP.NET MVC, SQL Server and BizTalk." },
  { org: "Sahithi Systems (CMC Ltd)", short: "Sahithi Systems", role: "Developer", when: "2012 to 2015", start: 2012.67, end: 2015.67,
    text: "First developer job: ASP.NET web applications, from stored procedures to production deployment." },
];
export const education = [
  { org: "New York Institute of Technology", role: "Master's in Computer Science", when: "2022", text: "Focused on artificial intelligence, machine learning and big data." },
  { org: "JNTU Hyderabad", role: "Bachelor's in Information Technology", when: "2012", text: "Focused on the software development life cycle and data structures." },
];
export const certifications = [
  { org: "Building AI Applications with Snowflake Cortex", role: "Snowflake", when: "Nov 2026", text: "RAG, text-to-SQL and Cortex Code, in a hands-on workshop." },
  { org: "Microsoft Azure Essentials by Microsoft Press", role: "LinkedIn Learning", when: "May 2026", text: "Azure services, security, governance and cost management." },
  { org: "Claude Code Certification", role: "AI-assisted development", when: "2026", text: "" },
  { org: "Certified Scrum Master", role: "Scrum Alliance", when: "2023", text: "" },
];
export const toolbox = [
  ["Languages", "C#, Python, JavaScript, TypeScript, Java, VB.NET, T-SQL"],
  ["Back end", ".NET Core, .NET Framework, ASP.NET MVC, Web API, Entity Framework, Node.js, WCF, BizTalk"],
  ["Front end", "Angular, React, RxJS, HTML, CSS, Bootstrap"],
  ["AI and machine learning", "Claude Code, Copilot, Snowflake Cortex, RAG, TensorFlow, Keras, Pandas, NumPy"],
  ["Cloud", "Azure, AWS, Google Cloud, Pivotal Cloud Foundry"],
  ["Data", "SQL Server, PostgreSQL, Oracle, DB2, Cassandra, Snowflake, DBT, IBM DataStage"],
  ["DevOps", "Docker, Kubernetes, OpenShift, Terraform, Helm, Ansible, Jenkins, GitHub Actions, SonarQube"],
  ["Architecture and security", "Microservices, Apache Kafka, event-driven design, OAuth 2.0, JWT"],
  ["Monitoring and support", "ServiceNow, Dynatrace, Humio, Splunk, New Relic, PagerDuty"],
];
