
import React from 'react';
import Header from '@/components/Header';
import Terminal from '@/components/Terminal';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';

import Socials from '@/components/Social';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <Header />
        <Terminal />
        <Experience />
        <Skills />
        <Projects />
        <Socials />

        
        <footer className="mt-20 pt-8 border-t border-border/50">
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-muted-foreground/70 gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>HTTP/2.0 200 OK • ALL SYSTEMS OPERATIONAL</span>
            </div>
            <div>
              <span>slangeres@portfolio:~$ exit 0</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
