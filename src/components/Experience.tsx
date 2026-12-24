
import React from 'react';

const Experience = () => {
  interface ExperienceItem {
    role: string;
    company: string;
    location?: string;
    period: string;
    highlights: string[];
    tech: string[];
  }

  const experiences: ExperienceItem[] = [
    {
      role: "Software Developer",
      company: "WAL-L by WProjects",
      location: "India",
      period: "Oct 2026 – Present",
      highlights: [
        "Built 50+ REST API endpoints for a project-management platform, delivering project creation and assignment, employee management, reporting, activity logs, notes, file uploads and PDF generation with authentication, RBAC and project-level access controls.",
        "Completed a MongoDB-to-PostgreSQL migration using Python migration scripts and SQL validation, transferring 200+ user records and 500+ project records while preserving legacy IDs, user-project-manager relationships and referential integrity.",
        "Migrated approximately 2 TB of PDFs, internal documents and media assets between AWS S3 buckets as part of the completed platform data migration.",
        "Optimized PostgreSQL queries and transactions; used Docker, Redis and Linux for service operations. Monitored CPU and resource utilization and managed alerts with Prometheus and Grafana; load-tested both platforms with Apache JMeter at 100+ concurrent users."
      ],
      tech: ["PostgreSQL", "MongoDB", "Python", "Redis", "AWS S3", "Docker", "Linux", "Prometheus", "Grafana", "Apache JMeter", "REST API", "RBAC"]
    },
    {
      role: "Backend Developer",
      company: "SoTrue",
      location: "Delhi, India",
      period: "July 2025 – Aug 2026",
      highlights: [
        "Built the backend and admin dashboard from scratch, delivering 40+ REST API endpoints with Node.js (Fastify), TypeScript, PostgreSQL, Prisma and Redis for a social OTT platform serving 2,000+ registered users and 1,000+ monthly active users.",
        "Designed asynchronous event workflows with Redis Streams and Amazon SQS for notifications, content processing and engagement, moving background workloads off synchronous API requests.",
        "Developed Python/FFmpeg video-transcoding workers that processed 3,000+ videos into 4K, 2K, 1080p and 720p renditions, with HLS storage and delivery through AWS S3 and CloudFront.",
        "Implemented the Shows-Segments-Slices content model, watch-progress and engagement workflows, and server-side ad insertion for pre-roll, mid-roll and post-roll ads; managed AWS EC2, Docker, Nginx and production monitoring. Load-tested the platform with Apache JMeter at 100+ concurrent users."
      ],
      tech: ["Node.js", "Fastify", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Redis Streams", "Amazon SQS", "Python", "FFmpeg", "AWS S3", "CloudFront", "AWS EC2", "Docker", "Nginx", "Apache JMeter"]
    },
    {
      role: "Software Engineer Intern",
      company: "Steller Byte Technology",
      location: "Remote, India",
      period: "Jan 2025 – Jun 2025",
      highlights: [
        "Developed 15+ REST endpoints using Python FastAPI and Go Gin, integrating PostgreSQL, Redis, AWS S3, and React.js for authentication, data management, storage, and frontend workflows.",
        "Containerized backend services with Docker and contributed to React.js frontend development; introduced automated testing and API optimizations, load-testing critical endpoints with 100+ concurrent requests to validate service stability and identify performance bottlenecks."
      ],
      tech: ["Python", "FastAPI", "Go", "Gin", "PostgreSQL", "Redis", "AWS S3", "Docker", "React.js"]
    }
  ];

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8 pb-2 border-b border-border/50">
        <h2 className="text-xl font-mono font-semibold flex items-center gap-2">
          <span className="text-emerald-500 font-normal">~/</span>work-experience
        </h2>
        <span className="text-xs font-mono text-muted-foreground/80">
          git log --stat
        </span>
      </div>
      
      <div className="space-y-10">
        {experiences.map((item, index) => (
          <div key={index} className="border-l-2 border-emerald-500/40 hover:border-emerald-500 transition-colors pl-4">
            <div className="mb-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="font-mono font-medium text-lg">
                  <span className="text-foreground">{item.role}</span>{" "}
                  <span className="text-muted-foreground font-normal">@</span>{" "}
                  <span className="text-emerald-400 font-semibold">{item.company}</span>
                </h3>
                <span className="text-xs text-muted-foreground font-mono bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {item.period}
                </span>
              </div>
              {item.location && (
                <p className="text-xs text-muted-foreground font-mono mt-0.5">
                  📍 {item.location}
                </p>
              )}
            </div>
            
            <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm text-muted-foreground mb-4 leading-relaxed font-mono">
              {item.highlights.map((highlight, hIndex) => (
                <li key={hIndex} className="text-muted-foreground hover:text-foreground transition-colors">
                  {highlight}
                </li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-2">
              {item.tech.map((tech, techIndex) => (
                <span 
                  key={techIndex} 
                  className="text-xs font-mono bg-secondary/50 text-emerald-300/90 border border-border/60 px-2 py-0.5 rounded hover:border-emerald-500/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
