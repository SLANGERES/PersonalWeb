import React from 'react';

const Projects = () => {
  interface ProjectItem {
    title: string;
    description: string;
    period?: string;
    tech: string[];
    link: string;
  }

  const projects: ProjectItem[] = [
    {
      title: "Mother's Kitchen – Cloud Kitchen Platform",
      description: "Engineered a cloud-kitchen frontend with React.js and backend with Java Spring Boot and REST APIs across operational domains including orders, menus, users, administration, staff, and delivery workflows. Implemented RabbitMQ-based asynchronous order processing, optimized PostgreSQL queries, and integrated SMTP notifications for automated order confirmations and operational updates.",
      tech: ["Spring Boot", "RabbitMQ", "PostgreSQL", "React.js", "Java", "SMTP"],
      link: "https://motherskitchen.se"
    },
    {
      title: "Service Discovery System",
      description: "Developed a lightweight service discovery system in Go for microservices architecture, enabling dynamic service registration, health checks, and lookup for seamless inter-service communication without manual configuration.",
      period: "Sep 2025 - Sep 2025",
      tech: ["Go", "Microservices", "gRPC", "HTTP", "Docker"],
      link: "https://github.com/SLANGERES/Service-Discovery"
    },
    {
      title: "CQRS Blogging Application",
      description: "Implemented a blogging platform in Go using the CQRS pattern, separating read and write models for scalability and performance. Features include post creation, updates, queries, and event-driven consistency across services.",
      period: "Sep 2025 - Sep 2025",
      tech: ["Go", "CQRS", "PostgreSQL", "AWS", "Docker", "Event Sourcing"],
      link: "https://github.com/SLANGERES/Blogging_App"
    },
    {
      title: "Distributed Logging Pipeline",
      description: "Architected a distributed log-ingestion pipeline using Python, Go, RabbitMQ, and Docker to aggregate structured logs from multiple services into Elasticsearch, with centralized indexing and Kibana dashboards for searchable logs and faster failure investigation.",
      period: "Aug 2025 - Aug 2025",
      tech: ["Python", "Go", "Elasticsearch", "Kibana", "RabbitMQ", "Docker"],
      link: "https://github.com/SLANGERES/Logging-Pipeline"
    },
    {
      "title": "Appointment Management System",
      "description": "Developed a microservices-based backend in FastAPI for managing appointments, featuring RESTful APIs, secure authentication, service-to-service communication, and role-based access control.",
      "period": "Aug 2025 - Aug 2025",
      "tech": ["Python", "FastAPI", "PostgreSQL", "Docker", "RabbitMQ", "SwaggerAPI", "Microservices", "Redis"],
      "link": "https://github.com/yourusername/appointment-management"
      },
      {
      title: "Coding Tournament",
      description: "Built a scalable backend API in Go for a Coding Tournament platform, integrating RESTful endpoints, real-time leaderboards, and secure authentication.",
      period: "June 2025 - Aug 2025",
      tech: ["Go", "Grpc", "Sqlite", "Docker", "SwaggerAPI", "Microservices", "Prometheus"],
      link: "https://github.com/SLANGERES/Tournament-Leaderboard"
    },
    {
      title: "Vypaar",
      description: "Developed a modular Inventory Management System backend using Go with a microservices architecture, focusing on efficient data fetching and processing for inventory management",
      period: "Feb 2025 - June 2025",
      tech: ["Go", "Redis", "Sqlite", "Docker", "Rabbit MQ", "Microservices"],
      link: "https://github.com/SLANGERES/Vypaar"
    },
    {
      title: "Pulse Vibe", 
      description: "Built an AI-powered music recommendation web app using LangChain, GPT, and Spotify API to deliver personalized playlists based on user preferences",
      period: "Feb 2025 - March 2025",
      tech: ["Next.js", "OAuth 2.0", "Spotify API", "Langchain"],
      link: "https://github.com/SLANGERES/PulseVibes"
    },
    {
      title: "Todo AI Agent",
      description: "An AI agent that manages a TODO list by performing CRUD operations and continuously improving tasks through a reasoning chain",
      period: "Oct 2024 - Nov 2024",
      tech: ["Node.js", "Drizzle ORM", "OpenAI", "PostgreSQL"],
      link: "https://github.com/SLANGERES/Todo_AI_Agent"
    },
    {
      title: "Syncwave",
      description: "Developed a React-based real-time chat application with WebSocket integration and AI-powered conversational personas.",
      period: "Sep 2024 - Oct 2024", 
      tech: ["Node.js", "Express", "MongoDB", "Socket.io", "WebRTC", "JWT"],
      link: "https://github.com/SLANGERES/Syncwave"
    }
  ];

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8 pb-2 border-b border-border/50">
        <h2 className="text-xl font-mono font-semibold flex items-center gap-2">
          <span className="text-emerald-500 font-normal">~/</span>deployed-systems
        </h2>
        <span className="text-xs font-mono text-muted-foreground/80">
          ls -la ./projects
        </span>
      </div>
      
      <div className="space-y-8">
        {projects.map((project, index) => (
          <div key={index} className="border-l-2 border-muted hover:border-emerald-500/60 transition-colors pl-4 group">
            <div className="mb-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="font-mono font-medium text-lg">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 text-foreground transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{project.title}</span>
                    <span className="text-xs text-muted-foreground font-mono opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">↗</span>
                  </a>
                </h3>
                {project.period && (
                  <span className="text-xs text-muted-foreground font-mono">
                    [{project.period}]
                  </span>
                )}
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed font-mono">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, techIndex) => (
                <span 
                  key={techIndex} 
                  className="text-xs font-mono bg-muted/50 text-foreground/80 border border-border/40 px-2 py-0.5 rounded hover:border-emerald-500/30 transition-colors"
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

export default Projects;
