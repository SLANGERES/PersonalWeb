import React from 'react';
import { FaGithub, FaLinkedin, FaFileAlt } from 'react-icons/fa';

const socials = [
  {
    name: 'GitHub',
    link: 'https://github.com/SLANGERES',
    icon: <FaGithub className="text-gray-800 dark:text-gray-200" />,
  },
  {
    name: 'LinkedIn',
    link: 'https://www.linkedin.com/in/karan-nautiyal-lin/',
    icon: <FaLinkedin className="text-blue-600" />,
  },
];

const Socials = () => {
  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-6 pb-2 border-b border-border/50">
        <h2 className="text-xl font-mono font-semibold flex items-center gap-2">
          <span className="text-emerald-500 font-normal">~/</span>network-endpoints
        </h2>
        <span className="text-xs font-mono text-muted-foreground/80">
          ping -c 3 karan
        </span>
      </div>
      <div className="flex flex-wrap gap-4">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2.5 px-4 py-2 border border-border/70 rounded-md bg-card/40 hover:bg-muted/80 hover:border-emerald-500/50 transition-all font-mono text-xs group"
          >
            <span className="text-muted-foreground group-hover:text-emerald-400 transition-colors">
              {social.icon}
            </span>
            <span className="text-foreground/90 font-medium">{social.name}</span>
            <span className="text-muted-foreground/60 text-[10px]">➜</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Socials;
