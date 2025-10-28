export const profile = {
  name: "Sai Varun Tallapally",
  role: "Senior Full Stack Developer",
  location: "Poughkeepsie, NY, USA",
  phone: "+1 (845)-224-5514",
  email: "varuntallapally123@gmail.com",
  linkedin: "https://www.linkedin.com/in/sai-varun-tallapally/",
  summary: [
    "Senior Full Stack Software Developer experienced in building enterprise-grade Java & Spring Boot apps.",
    "Specialized in cloud-native microservices on GCP (GKE, Cloud SQL, Pub/Sub) with Terraform and Kubernetes.",
    "Built end-to-end observability (Prometheus, Grafana, ELK), CI/CD (Jenkins, GitHub Actions, Argo CD), and secure auth (Spring Security, OAuth 2.0, JWT)."
  ]
};

export const skills = {
  Languages: ["Java", "Python", "SQL", "PL/SQL", "JavaScript", "TypeScript"],
  Frameworks: ["Spring Boot", "Spring MVC", "Spring Security", "Hibernate", "JPA", "gRPC", "Angular", "React"],
  Cloud: ["GCP (GKE, Cloud SQL, Pub/Sub, Cloud Storage)", "AWS (EKS, EC2, S3)", "Azure"],
  DevOps_IaC: ["Docker", "Kubernetes", "Terraform", "Jenkins", "GitHub Actions", "Argo CD"],
  Observability: ["Prometheus", "Grafana", "ELK Stack", "Application Insights"],
  Databases: ["PostgreSQL", "Oracle", "MongoDB", "Redis"],
  Tools: ["IntelliJ", "Postman", "Swagger", "JProfiler", "JIRA"],
  Methodologies: ["Agile/Scrum", "TDD (JUnit, Mockito)", "CI/CD Automation"]
};

export const experience = [
  {
    company: "Afflux Systems LLC",
    location: "Gilbert, AZ",
    role: "Senior Full Stack Developer",
    period: "Aug 2024 – Jul 2025",
    bullets: [
      "Architected a Unified Decisioning API with Java 11, Spring Boot, gRPC; enabled high-throughput analytics for credit-utilization and user eligibility.",
      "Designed modular microservices with Prometheus + Grafana observability; improved real-time visibility for latency/throughput.",
      "Implemented Terraform IaC for GKE, Cloud SQL, Pub/Sub; reproducible multi-env deployments.",
      "Automated CI/CD via Jenkins + Argo CD for zero-downtime rollouts; containerized services on GKE with autoscaling.",
      "Implemented Spring Security, OAuth 2.0, and JWT; added Redis caching and async processing for performance.",
      "Led full-stack work integrating Angular with backend APIs for an observability dashboard; mentored junior developers."
    ],
    stack: ["Java 11","Spring Boot","gRPC","Protobuf","Angular","PostgreSQL","GCP","GKE","Cloud SQL","Pub/Sub","Docker","Kubernetes","Terraform","Jenkins","Argo CD","Prometheus","Grafana","OAuth2","JUnit","Mockito"]
  },
  {
    company: "Persistent Systems Ltd",
    location: "Hyderabad, India",
    role: "Software Development Engineer",
    period: "Jul 2021 – Dec 2023",
    bullets: [
      "Built Toll-Free Post-Call Record Management microservices in Java 8, Spring Boot; raised back-office efficiency by 40%.",
      "Developed REST APIs + Angular UIs for PCR management, billing reconciliation, CRM integration.",
      "Scheduled async, multi-threaded jobs for bulk record processing; reduced daily reconciliation time.",
      "Dockerized Spring services and deployed to AWS/GCP; added Prometheus/Grafana dashboards for SLOs.",
      "Applied design patterns (Factory, Singleton, Builder) for modularity; automated tests with JUnit/Selenium and CI with Jenkins.",
      "Optimized PostgreSQL schemas and SQL for large healthcare datasets; tuned thread pools and indexing."
    ],
    stack: ["Java 8","Spring Boot","Spring MVC","Angular","MySQL","Oracle","Docker","Kubernetes","GCP","AWS","Prometheus","Grafana","Jenkins","JUnit","Selenium"]
  },
  {
    company: "Technovert Solutions",
    location: "Hyderabad, India",
    role: "Full Stack Development Intern",
    period: "Jul 2020 – Jun 2021",
    bullets: [
      "Developed full-stack apps with Java, Spring Boot, JavaScript; boosted backend performance by 30%.",
      "Built REST APIs for Angular front-ends and implemented reusable, responsive UI components.",
      "Contributed to microservices adoption; collaborated on DB schemas and stored procedures (MySQL).",
      "Created automation with JUnit, Selenium; integrated Jenkins CI for build/test pipelines."
    ],
    stack: ["Java","Spring Boot","REST","HTML5","CSS3","JavaScript","MySQL","JUnit","Selenium","Jenkins","Git","Agile"]
  }
];

export const education = [
  { school: "Monroe University – King Graduate School", degree: "M.S. in Data Science", location: "New York, USA", period: "Jan 2024 – Aug 2025" },
  { school: "BV Raju Institute of Technology", degree: "B.Tech in Electrical & Electronics Engineering", location: "Hyderabad, India", period: "Jul 2018 – Jul 2022" }
];

export const certifications = [
  "GCP Associate Cloud Engineer",
  "Snowflake SnowPro Core",
  "Microsoft Azure AZ-900",
  "Linux Essentials & Networking (Cisco)",
  "IBM Z Xplore Concepts",
  "Business English Communication"
];
