import React from "react";

export default function About() {
  return (
    <section id="about" className="section py-16">
      <h2 className="text-2xl font-bold mb-4">About Me</h2>
      <div className="card p-6 space-y-4 text-neutral-300 leading-relaxed">
        <p>
          I’m <strong>Sai Varun Tallapally</strong>, a Senior Full-Stack Developer with 4+ years of
          experience building cloud-native, enterprise applications. I specialize in
          <strong> Java • Spring Boot • Microservices • REST/gRPC</strong> and deploy to modern
          cloud platforms using <strong>Docker, Kubernetes, and Terraform</strong>.
        </p>

        <p>
          Recently at <strong>Afflux Systems</strong>, I architected a Unified Decisioning API using
          Java 11, Spring Boot, and gRPC to power credit-utilization analytics and eligibility
          workflows. I set up end-to-end observability with <strong>Prometheus + Grafana</strong>,
          automated CI/CD with <strong>Jenkins & Argo CD</strong>, and standardized infrastructure on
          <strong> GCP (GKE, Cloud SQL, Pub/Sub)</strong> via Terraform.
        </p>

        <p>
          At <strong>Persistent Systems</strong>, I helped refactor monoliths into microservices,
          built Angular dashboards, optimized PostgreSQL/Oracle data access, and introduced testing
          rigor with <strong>JUnit/Mockito</strong>. I care about clean design (SOLID, proven
          patterns), performance (caching, async processing, thread pools), and reliability (SLOs,
          tracing, structured logging).
        </p>

        <p>
          I hold an <strong>M.S. in Data Science</strong> (Monroe College, NY). I’m comfortable
          bridging backend engineering with analytics—designing APIs that feed ML pipelines, tuning
          SQL for large datasets, and instrumenting services so results are measurable and actionable.
        </p>

        <p>
          I thrive in teams that value ownership, fast feedback, and curiosity. If it ships value,
          scales well, and is easy to operate, I’m happy.
        </p>
      </div>
    </section>
  );
}

