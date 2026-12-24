import React, { useState, useRef, useEffect } from 'react';
import { FaTerminal } from 'react-icons/fa';

interface CommandOutput {
  id: string;
  command: string;
  response: React.ReactNode;
}

const Terminal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [outputs, setOutputs] = useState<CommandOutput[]>([
    {
      id: 'init-1',
      command: 'system.boot',
      response: (
        <div className="space-y-1 text-xs">
          <p className="text-emerald-400">⚡ Karan Nautiyal — System Shell v2.4.0</p>
          <p className="text-muted-foreground">
            Type <span className="text-emerald-300 font-semibold">help</span> to list commands or ask any question (e.g. <span className="text-emerald-300">"skills"</span>, <span className="text-emerald-300">"experience"</span>, <span className="text-emerald-300">"contact"</span>).
          </p>
        </div>
      ),
    },
  ]);

  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [outputs, isOpen]);

  const handleCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    setHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    const lower = cmd.toLowerCase();
    let response: React.ReactNode = null;

    if (lower === 'clear' || lower === 'cls') {
      setOutputs([]);
      setInput('');
      return;
    }

    if (lower === 'help') {
      response = (
        <div className="space-y-1 text-xs font-mono">
          <p className="text-emerald-400 font-medium">Available commands:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-muted-foreground pl-2">
            <div><span className="text-foreground">whoami</span> - Brief summary about Karan</div>
            <div><span className="text-foreground">experience</span> - Recent engineering roles</div>
            <div><span className="text-foreground">skills</span> - Tech stack & competencies</div>
            <div><span className="text-foreground">infra</span> - Cloud & DevOps details</div>
            <div><span className="text-foreground">data</span> - Data engineering & pipelines</div>
            <div><span className="text-foreground">projects</span> - Key deployed architectures</div>
            <div><span className="text-foreground">contact</span> - Links to reach out</div>
            <div><span className="text-foreground">clear</span> - Clear terminal logs</div>
          </div>
          <p className="text-muted-foreground/70 mt-1 italic">Or just type natural questions like: "what do you do?" or "where did you work?"</p>
        </div>
      );
    } else if (lower === 'whoami' || lower.includes('about') || lower.includes('bio') || lower.includes('who are you') || lower.includes('what do you do')) {
      response = (
        <div className="text-xs space-y-1 text-muted-foreground">
          <p className="text-foreground font-semibold">Karan Nautiyal — Backend, Infrastructure & Data Engineer</p>
          <p>
            Based in New Delhi, India. Focused on high-throughput backend services, asynchronous queues (Redis Streams, RabbitMQ, SQS), 
            and scalable cloud infrastructure on AWS.
          </p>
        </div>
      );
    } else if (lower === 'experience' || lower.includes('work') || lower.includes('job') || lower.includes('wal') || lower.includes('sotrue') || lower.includes('steller')) {
      response = (
        <div className="text-xs space-y-2 text-muted-foreground font-mono">
          <div>
            <span className="text-emerald-400 font-semibold">Software Developer @ WAL-L by WProjects</span> <span className="text-muted-foreground/70">(Oct 2026 – Present)</span>
            <p className="text-foreground/90 pl-2">
              • Built 50+ REST API endpoints for project management with RBAC &amp; PDF generation.<br/>
              • Completed MongoDB-to-PostgreSQL migration (200+ users, 500+ projects) &amp; ~2 TB AWS S3 migration.<br/>
              • Monitored systems with Prometheus &amp; Grafana; load-tested at 100+ concurrent users with JMeter.
            </p>
          </div>
          <div>
            <span className="text-emerald-400 font-semibold">Backend Developer @ SoTrue</span> <span className="text-muted-foreground/70">(July 2025 – Aug 2026)</span>
            <p className="text-foreground/90 pl-2">
              • Built backend &amp; admin dashboard from scratch (40+ Fastify REST APIs, Prisma, PostgreSQL, Redis) for 2,000+ users.<br/>
              • Built Redis Streams + SQS event workflows and Python/FFmpeg workers (3,000+ videos, HLS via S3 &amp; CloudFront).<br/>
              • Managed AWS EC2, Docker, Nginx, server-side ad insertion, and JMeter load testing at 100+ concurrent users.
            </p>
          </div>
          <div>
            <span className="text-emerald-400 font-semibold">SWE Intern @ Steller Byte Technology</span> <span className="text-muted-foreground/70">(Jan 2025 – Jun 2025)</span>
            <p className="text-foreground/90 pl-2">
              • Built 15+ FastAPI &amp; Go Gin REST endpoints with Redis, AWS S3 &amp; PostgreSQL.
            </p>
          </div>
        </div>
      );
    } else if (lower === 'skills' || lower.includes('stack') || lower.includes('languages')) {
      response = (
        <div className="text-xs space-y-1 text-muted-foreground font-mono">
          <p><span className="text-emerald-400">Languages:</span> Python, TypeScript, JavaScript, Go, Java, SQL</p>
          <p><span className="text-emerald-400">Backend &amp; APIs:</span> Node.js, Fastify, Express.js, FastAPI, Spring Boot, REST API Design</p>
          <p><span className="text-emerald-400">Databases &amp; Messaging:</span> PostgreSQL, MongoDB, Redis, Prisma, Redis Streams, RabbitMQ, Amazon SQS, FCM</p>
          <p><span className="text-emerald-400">Cloud &amp; DevOps:</span> AWS EC2, AWS S3, CloudFront, Docker, Linux, Nginx</p>
          <p><span className="text-emerald-400">Data &amp; Observability:</span> FFmpeg, Prometheus, Grafana, Elasticsearch, Kibana, Apache JMeter</p>
        </div>
      );
    } else if (lower === 'infra' || lower === 'infrastructure' || lower.includes('devops') || lower.includes('cloud') || lower.includes('aws')) {
      response = (
        <div className="text-xs space-y-1 text-muted-foreground font-mono">
          <p className="text-emerald-400 font-medium">Cloud &amp; Infrastructure Experience:</p>
          <p>• AWS: EC2 instances, S3 storage buckets (~2 TB data migration), CloudFront CDN, Amazon SQS queues.</p>
          <p>• Containerization: Docker multi-stage images &amp; Docker Compose microservice orchestration.</p>
          <p>• Web servers &amp; reverse proxy: Nginx, SSL termination, rate-limiting.</p>
          <p>• Reliability: Prometheus metrics, Grafana alerting dashboards &amp; Apache JMeter load testing.</p>
        </div>
      );
    } else if (lower === 'data' || lower.includes('data engineering') || lower.includes('pipeline') || lower.includes('stream')) {
      response = (
        <div className="text-xs space-y-1 text-muted-foreground font-mono">
          <p className="text-emerald-400 font-medium">Data Engineering &amp; Distributed Streaming:</p>
          <p>• MongoDB-to-PostgreSQL &amp; ~2 TB AWS S3 migrations with Python scripts and SQL validation.</p>
          <p>• Event pipelines using Redis Streams, RabbitMQ, and Amazon SQS.</p>
          <p>• Centralized log ingestion pipeline with Elasticsearch, Kibana, RabbitMQ, Go &amp; Python.</p>
          <p>• Python/FFmpeg video-transcoding workers processing 3,000+ videos into 4K/2K/1080p/720p HLS.</p>
        </div>
      );
    } else if (lower === 'projects' || lower.includes('project')) {
      response = (
        <div className="text-xs space-y-1.5 text-muted-foreground font-mono">
          <p className="text-emerald-400 font-medium">Key Architectural Projects:</p>
          <p>• <span className="text-foreground">Distributed Logging Pipeline</span>: Go, Python, RabbitMQ, Elasticsearch, Kibana, Docker.</p>
          <p>• <span className="text-foreground">Mother's Kitchen</span>: Spring Boot, RabbitMQ, PostgreSQL, React.js (motherskitchen.se).</p>
          <p>• <span className="text-foreground">Service Discovery System</span>: Lightweight Go registry, dynamic lookup & health checks.</p>
          <p>• <span className="text-foreground">CQRS Blogging Platform</span>: Go, PostgreSQL, Event Sourcing, AWS.</p>
        </div>
      );
    } else if (lower === 'contact' || lower.includes('email') || lower.includes('reach') || lower.includes('hire')) {
      response = (
        <div className="text-xs space-y-1 text-muted-foreground font-mono">
          <p>Email: <a href="mailto:karannautiyalwork@gmail.com" className="text-emerald-400 hover:underline">karannautiyalwork@gmail.com</a></p>
          <p>LinkedIn: <a href="https://www.linkedin.com/in/karan-nautiyal-lin/" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">linkedin.com/in/karan-nautiyal-lin</a></p>
          <p>GitHub: <a href="https://github.com/SLANGERES" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">github.com/SLANGERES</a></p>
        </div>
      );
    } else {
      response = (
        <div className="text-xs text-muted-foreground font-mono space-y-1">
          <p>Command not found: <span className="text-red-400">"{cmd}"</span></p>
          <p>
            Try asking about <span className="text-emerald-300">experience</span>, <span className="text-emerald-300">skills</span>, <span className="text-emerald-300">infra</span>, <span className="text-emerald-300">data</span>, or type <span className="text-emerald-300">help</span>.
          </p>
        </div>
      );
    }

    setOutputs((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        command: cmd,
        response,
      },
    ]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (history.length > 0 && historyIndex !== -1) {
        const nextIdx = historyIndex + 1;
        if (nextIdx >= history.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(nextIdx);
          setInput(history[nextIdx] || '');
        }
      }
    }
  };

  return (
    <section className="mb-16">
      {/* Terminal Window Container */}
      <div className="rounded-lg border border-border/80 bg-zinc-950 text-zinc-100 font-mono shadow-2xl overflow-hidden">
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
            <span className="ml-2 text-xs text-zinc-400 font-mono flex items-center gap-1.5">
              <FaTerminal className="text-emerald-400 text-[10px]" /> karan@portfolio: ~/interactive-shell
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest hidden sm:inline">
              bash / zsh
            </span>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-xs text-zinc-400 hover:text-emerald-400 transition-colors px-2 py-0.5 rounded border border-zinc-800 hover:border-zinc-700 bg-zinc-900"
            >
              {isOpen ? 'Minimize' : 'Expand Terminal'}
            </button>
          </div>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-zinc-900/40 border-b border-zinc-900 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-zinc-500 text-[11px]">quick queries:</span>
          {['whoami', 'experience', 'skills', 'infra', 'data', 'contact'].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => {
                if (!isOpen) setIsOpen(true);
                handleCommand(suggestion);
              }}
              className="text-[11px] px-2 py-0.5 rounded bg-zinc-800/80 hover:bg-emerald-950 hover:text-emerald-300 text-zinc-300 border border-zinc-700/60 transition-colors"
            >
              ${suggestion}
            </button>
          ))}
        </div>

        {/* Terminal Body */}
        {isOpen && (
          <div 
            ref={terminalBodyRef}
            className="p-4 max-h-80 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-zinc-800"
          >
            {outputs.map((item) => (
              <div key={item.id} className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-zinc-300">
                  <span className="text-emerald-400">karan@srv:~$</span>
                  <span className="font-semibold text-zinc-100">{item.command}</span>
                </div>
                <div className="pl-4">{item.response}</div>
              </div>
            ))}
          </div>
        )}

        {/* Prompt Input Line */}
        <div className="p-3 bg-zinc-950 flex items-center gap-2 border-t border-zinc-900">
          <span className="text-emerald-400 text-xs shrink-0">karan@srv:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (!isOpen) setIsOpen(true);
            }}
            placeholder={isOpen ? "Type a command or ask a question (e.g. 'skills', 'experience', 'help')..." : "Click here to open terminal and ask anything..."}
            className="flex-1 bg-transparent text-xs text-zinc-100 outline-none placeholder:text-zinc-600 font-mono"
          />
          <button
            onClick={() => {
              if (!isOpen) setIsOpen(true);
              handleCommand(input);
            }}
            className="text-xs px-2.5 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-all font-mono"
          >
            Execute ↵
          </button>
        </div>
      </div>
    </section>
  );
};

export default Terminal;
