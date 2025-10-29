import React from "react";
import {
  FaJava,
  FaPython,
  FaJs,
  FaReact,
  FaAngular,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaCloud,
  FaDocker,
  FaAws,
  FaMicrosoft,
  FaGitAlt,
  FaLock,
  FaKey,
  FaShieldAlt,
  FaVial,
  FaFlask,
  FaProjectDiagram,
  FaSyncAlt,
  FaServer,
  FaTools,
  FaCubes,
  FaShip
} from "react-icons/fa";

import {
  SiSpringboot,
  SiHibernate,
  SiTailwindcss,
  SiKubernetes,
  SiTerraform,
  SiJenkins,
  SiGithubactions,
  SiGooglecloud,
  SiSnowflake,
  SiPostgresql,
  SiMysql,
  SiOracle,
  SiMongodb,
  SiRedis,
  SiApachekafka,
  SiGrafana,
  SiPrometheus,
  SiElasticsearch,
  SiLogstash,
  SiKibana,
  SiSelenium,
  SiPostman,
  SiSwagger
} from "react-icons/si";

const Badge = ({ icon, label }) => (
  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-200 text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100 transition">
    <div className="text-xl">{icon}</div>
    <span className="text-sm font-medium">{label}</span>
  </div>
);

export default function Skills() {
  const groups = [
    {
      title: "Languages",
      items: [
        { icon: <FaJava className="text-[#E76F00]" />, label: "Java (8 / 11+)" },
        { icon: <FaPython className="text-[#3776AB]" />, label: "Python" },
        { icon: <FaJs className="text-[#F7DF1E]" />, label: "JavaScript" }
      ]
    },
    {
      title: "Frontend",
      items: [
        { icon: <FaReact className="text-[#61DAFB]" />, label: "React" },
        { icon: <FaAngular className="text-[#DD0031]" />, label: "Angular" },
        { icon: <FaHtml5 className="text-[#E44D26]" />, label: "HTML5" },
        { icon: <FaCss3Alt className="text-[#1572B6]" />, label: "CSS3" },
        { icon: <SiTailwindcss className="text-[#38BDF8]" />, label: "Tailwind CSS" }
      ]
    },
    {
      title: "Backend & APIs",
      items: [
        { icon: <SiSpringboot className="text-[#6DB33F]" />, label: "Spring Boot / MVC" },
        { icon: <SiHibernate />, label: "Hibernate / JPA" },
        { icon: <FaCubes />, label: "Microservices" },
        { icon: <FaServer />, label: "REST / gRPC / Protobuf" }
      ]
    },
    {
      title: "Cloud Platforms",
      items: [
        { icon: <SiGooglecloud className="text-[#4285F4]" />, label: "GCP (GKE, Cloud SQL, Pub/Sub)" },
        { icon: <FaAws className="text-[#FF9900]" />, label: "AWS (EKS, EC2, S3)" },
        { icon: <FaMicrosoft className="text-[#0078D4]" />, label: "Azure" },
        { icon: <SiSnowflake className="text-[#29B5E8]" />, label: "Snowflake" }
      ]
    },
    {
      title: "DevOps & IaC",
      items: [
        { icon: <FaDocker className="text-[#0db7ed]" />, label: "Docker" },
        { icon: <SiKubernetes className="text-[#326CE5]" />, label: "Kubernetes" },
        { icon: <SiTerraform className="text-[#844FBA]" />, label: "Terraform" },
        { icon: <SiJenkins />, label: "Jenkins" },
        { icon: <SiGithubactions />, label: "GitHub Actions" },
        { icon: <FaShip />, label: "Argo CD" },
        { icon: <FaGitAlt className="text-[#F1502F]" />, label: "Git" }
      ]
    },
    {
      title: "Databases & Messaging",
      items: [
        { icon: <SiPostgresql />, label: "PostgreSQL" },
        { icon: <SiMysql />, label: "MySQL" },
        { icon: <SiOracle />, label: "Oracle" },
        { icon: <SiMongodb />, label: "MongoDB" },
        { icon: <SiRedis />, label: "Redis" },
        { icon: <SiApachekafka />, label: "Kafka" }
      ]
    },
    {
      title: "Observability & Logging",
      items: [
        { icon: <SiPrometheus className="text-[#E6522C]" />, label: "Prometheus" },
        { icon: <SiGrafana className="text-[#F46800]" />, label: "Grafana" },
        { icon: <SiElasticsearch />, label: "Elasticsearch" },
        { icon: <SiLogstash />, label: "Logstash" },
        { icon: <SiKibana />, label: "Kibana" }
      ]
    },
    {
      title: "Testing & QA",
      items: [
        { icon: <FaVial />, label: "JUnit" },
        { icon: <FaFlask />, label: "Mockito" },
        { icon: <SiSelenium />, label: "Selenium" },
        { icon: <SiPostman />, label: "Postman" },
        { icon: <SiSwagger />, label: "Swagger / OpenAPI" }
      ]
    },
    {
      title: "Security & Auth",
      items: [
        { icon: <FaShieldAlt />, label: "Spring Security" },
        { icon: <FaLock />, label: "OAuth 2.0" },
        { icon: <FaKey />, label: "JWT" }
      ]
    },
    {
      title: "Methodologies & Practices",
      items: [
        { icon: <FaProjectDiagram />, label: "Agile / Scrum" },
        { icon: <FaSyncAlt />, label: "CI/CD Automation" },
        { icon: <FaTools />, label: "Performance Tuning / Caching" },
        { icon: <FaCloud />, label: "Cloud-Native Design" }
      ]
    }
  ];

  return (
    <section id="skills" className="section py-16">
      <h2 className="text-2xl font-bold mb-6">Technical Skills</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {groups.map((g) => (
          <div key={g.title} className="card p-6">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">{g.title}</h3>
            <div className="flex flex-wrap gap-3">
              {g.items.map((it) => (
                <Badge key={it.label} label={it.label} icon={it.icon} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
