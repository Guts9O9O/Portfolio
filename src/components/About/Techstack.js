import React from "react";
import { motion } from 'framer-motion';
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiPython,
  DiGit,
} from "react-icons/di";
import {
  SiNextdotjs,
  SiWordpress,
} from "react-icons/si";

const techStack = [
  { Icon: DiJavascript1, name: 'JavaScript', color: '#f7df1e' },
  { Icon: DiNodejs, name: 'Node.js', color: '#339933' },
  { Icon: DiReact, name: 'React', color: '#61dafb' },
  { Icon: DiMongodb, name: 'MongoDB', color: '#47a248' },
  { Icon: SiNextdotjs, name: 'Next.js', color: '#ffffff' },
  { Icon: DiGit, name: 'Git', color: '#f05032' },
  { Icon: SiWordpress, name: 'WordPress', color: '#21759b' },
  { Icon: DiPython, name: 'Python', color: '#3776ab' },
];

function Techstack() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6 pb-12">
      {techStack.map((tech, index) => (
        <motion.div
          key={tech.name}
          className="flex flex-col items-center justify-center p-4 bg-surface-light/50 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300 group cursor-pointer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          whileHover={{ scale: 1.05, borderColor: tech.color }}
        >
          <motion.div
            className="text-5xl md:text-6xl mb-3"
            style={{ color: tech.color }}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <tech.Icon />
          </motion.div>
          <span className="text-xs text-muted group-hover:text-white transition-colors">
            {tech.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export default Techstack;
