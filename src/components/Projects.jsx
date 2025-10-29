import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// 🔁 Add or edit projects here.
// Put each project's image in the `public/` folder and set the `image` filename.
// TIP: Use filenames without a leading slash for best hosting compatibility.
const projects = [
  {
    title: "Authorized LoginUser",
    repo: "https://github.com/varun426/Authorized-LoginUser",
    live: "", // optional: add live URL later
    image: "authorized-loginuser.jpg", // <-- place this in /public
    description:
      "Secure authentication & authorization platform with role-based access (RBAC). Implements JWT + Spring Security for protected APIs and session-less auth.",
    features: [
      "User registration, login, logout with BCrypt hashing",
      "JWT-based stateless security, CSRF-safe endpoints",
      "Admin vs User role segregation & dashboards",
      "REST endpoints for user management",
    ],
    techStack: [
      "Java 11",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "OAuth 2.0",
      "MySQL",
      "Hibernate",
      "JUnit",
      "Postman",
    ],
  },
  {
    title: "Pharmaceutical Supply Chain Safety",
    repo: "https://github.com/varun426/Pharmaceutical-Supply-Chain-Safety",
    live: "",
    image: "pharma-supply-safety.jpg",
    description:
      "End-to-end traceability for pharmaceutical batches using serialized QR codes. Prevents counterfeits and verifies shipments across the supply chain.",
    features: [
      "Batch serialization & QR-based verification",
      "Role-based access for manufacturer/distributor/retailer",
      "Real-time shipment tracking & anomaly alerts",
      "Compliance dashboards & audit logging",
    ],
    techStack: [
      "Java 11",
      "Spring Boot",
      "Angular",
      "PostgreSQL",
      "Hibernate",
      "Docker",
      "Kubernetes",
      "GCP (Cloud SQL, Pub/Sub)",
      "Prometheus",
      "Grafana",
      "Jenkins",
    ],
  },
  {
    title: "TVMS App (Transport Vehicle Management System)",
    repo: "https://github.com/varun426/TVMS-App",
    live: "",
    image: "tvms-app.jpg",
    description:
      "Fleet & trip management for transport operations—vehicles, drivers, routes, and maintenance with analytics for cost and route efficiency.",
    features: [
      "Vehicle & driver registry, route scheduling",
      "Maintenance tracking & service reminders",
      "Trip billing by mileage & route KPIs",
      "Exportable reports & admin dashboards",
    ],
    techStack: [
      "Java 8",
      "Spring Boot",
      "Spring MVC",
      "MySQL",
      "Hibernate",
      "Thymeleaf",
      "Docker",
      "AWS EC2",
      "JUnit",
      "Mockito",
    ],
  },
  {
    title: "HealthyByte (Health & Nutrition Portal)",
    repo: "https://github.com/varun426/HealthyByte",
    live: "",
    image: "healthybyte.jpg",
    description:
      "Responsive health & nutrition tracker with meal logging, workout goals, BMI-based insights, and secure backend REST APIs.",
    features: [
      "Profile, goals, and calorie tracking",
      "Meal & exercise logs with progress analytics",
      "Admin content management",
      "Responsive, validated forms",
    ],
    techStack: [
      "Angular",
      "TypeScript",
      "Spring Boot",
      "REST APIs",
      "MySQL",
      "Hibernate",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Git",
      "Agile Scrum",
    ],
  },
];

const Badge = ({ children }) => (
  <span className="px-2.5 py-1 text-xs rounded-md bg-neutral-200 text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100">
    {children}
  </span>
);


export default function Projects() {
  return (
    <section id="projects" className="section py-16">
      <h2 className="text-2xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p) => (
          <article key={p.title} className="card overflow-hidden">
            {/* Image */}
            <div className="aspect-video bg-neutral-100 dark:bg-neutral-900">
              <img
                src={p.image}
                alt={`${p.title} screenshot`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <div className="flex items-center gap-3">
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm px-3 py-1 rounded-lg border border-neutral-700 hover:bg-neutral-800"
                      title="GitHub Repository"
                    >
                      <FaGithub /> Code
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm px-3 py-1 rounded-lg border border-neutral-700 hover:bg-neutral-800"
                      title="Live Demo"
                    >
                      <FaExternalLinkAlt /> Live
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-3 text-neutral-800 dark:text-neutral-300">{p.description}</p>

              <ul className="mt-4 list-disc ml-5 space-y-1 text-neutral-800 dark:text-neutral-300">
              {p.features.map((f) => (<li key={f}>{f}</li>))}
              </ul>


              {/* Tech stack */}
              <div className="mt-4 flex flex-wrap gap-2">
                {p.techStack.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
