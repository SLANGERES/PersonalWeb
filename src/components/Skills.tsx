
import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "TypeScript", "JavaScript", "Go", "Java", "SQL"]
    },
    {
      title: "Backend & APIs",
      skills: ["Node.js", "Fastify", "Express.js", "FastAPI", "Spring Boot", "REST API Design"]
    },
    {
      title: "Databases & Messaging",
      skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Redis Streams", "RabbitMQ", "Amazon SQS", "FCM"]
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS EC2", "AWS S3", "CloudFront", "Docker", "Linux", "Nginx"]
    },
    {
      title: "Data & Observability",
      skills: ["FFmpeg", "Prometheus", "Grafana", "Elasticsearch", "Kibana", "Apache JMeter"]
    }
  ];

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8 pb-2 border-b border-border/50">
        <h2 className="text-xl font-mono font-semibold flex items-center gap-2">
          <span className="text-emerald-500 font-normal">~/</span>tech-stack
        </h2>
        <span className="text-xs font-mono text-muted-foreground/80">
          cat system.config
        </span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <div key={index} className="p-3.5 rounded-md border border-border/60 bg-card/30 hover:border-emerald-500/30 transition-all">
            <h3 className="font-mono font-semibold mb-3 text-xs tracking-wide text-emerald-400 flex items-center gap-1.5 uppercase">
              <span className="text-muted-foreground font-normal">#</span> {category.title}
            </h3>
            <div className="space-y-1.5">
              {category.skills.map((skill, skillIndex) => (
                <div 
                  key={skillIndex}
                  className="text-xs text-muted-foreground hover:text-foreground font-mono flex items-center gap-2 transition-colors"
                >
                  <span className="text-emerald-500/60 text-[10px]">➜</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
