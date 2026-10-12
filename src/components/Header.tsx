import React from 'react';
import { FaFileAlt } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="mb-16 flex flex-col">
      {/* Top Row: Name + GIF + Resume Button */}
      <div className="mb-6 flex flex-row items-center justify-between max-w-3xl">
        {/* Left: Name + Avatar */}
        <div className="flex flex-row gap-4 items-center">
          <div className="relative">
            <img 
              src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExam81czZpcHQxd25sMXhhbTk0N2pzNzB6OW1nNTlvOGxuYTRidWkyeiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ZVik7pBtu9dNS/giphy.gif" 
              alt="terminal character"
              className="w-20 h-20 rounded-lg object-cover border border-border/80 shadow-sm"
            />
            <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-background"></span>
            </span>
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-mono font-semibold tracking-tight">Karan Nautiyal</h1>
            </div>
            <p className="text-emerald-500/90 font-mono text-sm font-medium flex items-center gap-1.5 mt-0.5">
              <span className="text-muted-foreground">$</span> Backend • Infrastructure • Data Engineering
            </p>
          </div>
        </div>

        {/* Right: Resume Button */}
        <a
          href="https://drive.google.com/file/d/1LJZu0P3AqNFVR65pGpA0DcxrI4fcy123/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-2 px-3.5 py-1.5 border border-muted hover:border-emerald-500/50 rounded-md bg-secondary/30 hover:bg-muted/80 transition-all font-mono text-xs group"
        >
          <FaFileAlt className="text-yellow-500 group-hover:scale-110 transition-transform" />
          <span>resume.pdf</span>
        </a>
      </div>

      {/* Terminal Telemetry / System Banner */}
      <div className="max-w-3xl mb-6 font-mono text-xs text-muted-foreground border border-border/60 rounded-md bg-card/40 backdrop-blur-sm px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-foreground/90">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            <span>SYSTEM HEALTH: 99.99% UP</span>
          </span>
          <span className="text-border">|</span>
          <span>LATENCY: ~14ms</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted-foreground/70">REGION: ap-south-1</span>
          <span className="text-border">|</span>
          <code className="text-emerald-400/90">env: prod</code>
        </div>
      </div>

      {/* Bio */}
      <div className="max-w-3xl">
        <p className="text-base leading-relaxed text-muted-foreground mb-3 font-mono">
          Backend engineer specializing in distributed systems, asynchronous pipelines, and reliable cloud infrastructure. 
          Experienced in scaling high-throughput APIs, message queues, transcoding workers, and containerized architectures 
          with Go, Python, Node.js, and AWS. Obsessed with low latency, idempotency, and 5-nines uptime.
        </p>
      </div>
    </header>
  );
};

export default Header;
