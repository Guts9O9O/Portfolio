import React from "react";
import { motion } from 'framer-motion';
import {
  SiVisualstudiocode,
  SiPostman,
  SiWindows,
  SiChatbot,
} from "react-icons/si";

const toolStack = [
  { Icon: SiWindows, name: 'Windows', color: '#0078d6' },
  { Icon: SiVisualstudiocode, name: 'VS Code', color: '#007acc' },
  { Icon: SiPostman, name: 'Postman', color: '#ff6c37' },
  { Icon: SiChatbot, name: 'ChatBot', color: '#7ab54a' },
];

function Toolstack() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pb-12">
      {toolStack.map((tool, index) => (
        <motion.div
          key={tool.name}
          className="flex flex-col items-center justify-center p-4 bg-surface-light/50 rounded-xl border border-border/50 hover:border-secondary/50 transition-all duration-300 group cursor-pointer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          whileHover={{ scale: 1.05, borderColor: tool.color }}
        >
          <motion.div
            className="text-5xl md:text-6xl mb-3"
            style={{ color: tool.color }}
            whileHover={{ rotate: -360 }}
            transition={{ duration: 0.6 }}
          >
            <tool.Icon />
          </motion.div>
          <span className="text-xs text-muted group-hover:text-white transition-colors">
            {tool.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export default Toolstack;
