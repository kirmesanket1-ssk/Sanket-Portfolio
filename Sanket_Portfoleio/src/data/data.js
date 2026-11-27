export const profile = {
  name: "Sanket Kirme",
  role: "Java Full Stack Developer",
  location: " India",
  email: "kirmesanket1@gmail.com",
  phone: "+91 95884 95575",
  linkedin: "https://www.linkedin.com/in/sanket-kirme-95966424a/",
  github: "https://github.com/sanketkirme",
  instagram: "https://www.instagram.com/sanket_kirame/",
  whatsapp: "https://wa.me/919588495575",
  resume: "/Sanket_Kirme_Resume.pdf",
  photo: "/profile.jpg",
  roles: [
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "React.js Developer",
  ],
  tagline:
    "I build reliable REST APIs with Spring Boot and clean, responsive interfaces with React.js.",
  summary:
    "Java Full Stack Developer with a 6-month Java internship at StarCentauri Technologies, skilled in Spring Boot, Hibernate, React.js and REST APIs. I have built an Employee Management System and the Star Aqua Services water-filter service platform, and I am certified in Java Full Stack Development and Prompt Engineering – Generative AI.",
};

export const stats = [
  { value: "6 mo", label: "Java internship" },
  { value: "4", label: "Projects & reports" },
  { value: "2", label: "Certifications" },
  { value: "7.5", label: "Degree CGPA" },
];

export const skills = [
  {
    title: "Backend",
    items: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "JWT",
    ],
  },
  {
    title: "Frontend",
    items: [
      "React.js",
      "Hooks",
      "Context API",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Axios",
    ],
  },
  {
    title: "Database & Tools",
    items: ["MySQL", "PostgreSQL", "Git", "Postman", "VS Code"],
  },
  { title: "DevOps", items: ["Docker", "Kubernetes"] },
];

export const experience = [
  {
    role: "Java Intern",
    company: "StarCentauri Technologies Pvt. Ltd., Pune",
    period: "03 Feb 2025 – 31 Jul 2025",
    points: [
      "Completed a 6-month Java internship and received an experience certificate noting sincere work and satisfactory service.",
      "Worked on two projects using Java, Spring Boot, Hibernate, MySQL and React.js, following Controller → Service → Repository layering and MVC principles.",
      "Implemented backend application logic using Controller, Service and Repository layers following MVC and layered architecture principles.",
      "Developed RESTful APIs and integrated frontend components with backend services.",
      "Worked with MySQL databases to perform CRUD operations, manage data and write SQL queries.",
      "Used Hibernate and JPA for database interaction and entity mapping.",
      "Tested and debugged application functionality to identify and resolve errors.",
      "Gained practical knowledge of Git, Postman, application development workflows and code structuring.",
      "Received an internship experience certificate recognizing sincere work and satisfactory service.",
    ],
  },
];

export const projects = [
  {
    title: "Star Aqua Services",
    type: "Internship project",
    link: "https://staraquaservices.in",
    stack: ["React.js", "Spring Boot", "Hibernate", "MySQL"],
    points: [
      "Platform for an RO and water filter business offering cleaning and repair for domestic, commercial and industrial customers.",
      "React.js customer interface to browse services, request installation or repair, and track service status.",
      "Spring Boot REST APIs and a MySQL schema for service requests, bookings and customer data.",
      "Admin panel to add, update and delete services and manage all customer requests.",
    ],
  },
  {
    title: "Employee Management System",
    type: "Internship project",
    stack: ["Java", "Spring Boot", "Hibernate", "MySQL", "React.js"],
    points: [
      "Full stack application to store employee information and manage daily routines, salary details and leave requests in one place.",
      "REST APIs built with Spring Boot and Hibernate ORM on a MySQL schema, with a React.js frontend.",
      "CRUD operations, request validation and error handling across employee, salary and leave modules.",
    ],
  },
  {
    title: "Rural Services System",
    type: "Frontend Developer · Feb 2026 – Present",
    stack: ["React.js", "Context API", "Axios"],
    points: [
      "Mobile-first, responsive React.js app helping rural citizens find government and local services.",
      "Global state managed with Hooks and Context API, with REST APIs integrated using Axios.",
    ],
  },
  {
    title: "AI in Customer Relationship Management",
    type: "Research report · MITSDE · 2026–27",
    report: "/AI_in_CRM_Project_Report.pdf",
    stack: ["Secondary research", "AI", "CRM", "India focus"],
    points: [
      "54-page secondary research project for the PG Diploma in Information Technology at MIT School of Distance Education, guided by Prof. Bonnie Rajesh.",
      "Reviewed academic literature, industry reports and analyst forecasts on how AI is applied across the CRM lifecycle, comparing traditional and AI-enabled CRM.",
      "Compared published CRM market forecasts (roughly USD 114 billion to USD 182 billion by 2030) and the reported benefits, risks and success factors of AI in CRM.",
      "Recommended a phased adoption approach, with attention to Indian small and medium enterprises, and identified gaps in Indian research.",
    ],
  },
];

export const education = [
  {
    title: "PG Diploma in Management – Information Technology",
    school: "MIT SDE, Pune",
    period: "2025 – 2027",
  },
  {
    title: "Bachelor of Computer Science",
    school: "Indira College of Commerce & Science, Pune",
    period: "2022 – 2025",
    note: "CGPA 7.5",
  },
];

export const certifications = [
  "Java Full Stack Development (Java, Spring Boot, React.js, MySQL)",
  "Prompt Engineering – Generative AI",
];
