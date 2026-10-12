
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
      role: "Backend Developer",
      company: "SoTrue",
      location: "Delhi, India",
      period: "July 2025 – Aug 2026",
      highlights: [
        "Engineered 20+ REST APIs using Node.js (Fastify), TypeScript, PostgreSQL, Redis, and AWS for content, user, collection, and engagement workflows across a production content platform.",
        "Designed asynchronous processing with Redis Streams and Amazon SQS, handling 10K+ background events across notifications, content processing, and user activity workflows while keeping heavy workloads off synchronous API requests.",
        "Developed Python workers for video transcoding, analytics, and scheduled workloads using FFmpeg, Redis, and PostgreSQL; benchmarked API workloads at 100+ concurrent requests while maintaining stable response times under sustained load.",
        "Managed 5+ production services across AWS EC2, Nginx, Linux, SSL, Docker, and monitoring infrastructure, improving deployment consistency and reducing manual production operations."
      ],
      tech: ["Node.js", "Fastify", "TypeScript", "PostgreSQL", "Redis Streams", "AWS SQS", "AWS EC2", "Docker", "FFmpeg", "Python"]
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
