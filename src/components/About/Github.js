import React from "react";
import { motion } from 'framer-motion';
import GitHubCalendar from "react-github-calendar";

function Github() {
  return (
    <motion.div
      className="w-full max-w-4xl mx-auto pt-10 pb-20"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
          Days I <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Code</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-accent to-primary mx-auto" />
      </div>
      
      <div className="bg-surface-light/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-border/50">
        <GitHubCalendar
          username="Guts9O9O"
          blockSize={12}
          blockMargin={6}
          color="#6366f1"
          fontSize={14}
          theme={{
            light: {
              background: 'transparent',
              text: '#ffffff',
              blocking: {
                background: '#12121a',
                text: '#71717a',
              },
              level4: '#6366f1',
              level3: '#818cf8',
              level2: '#a5b4fc',
              level1: '#c7d2fe',
              level0: '#27272a',
              footer: {
                text: '#71717a',
                count: '#9ca3af',
              },
            },
          }}
        />
      </div>
    </motion.div>
  );
}

export default Github;
