import { motion } from 'framer-motion';
import { Container } from 'react-bootstrap';
import Particle from '../Particle';
import Reveal from '../ui/Reveal';
import Techstack from './Techstack';
import Toolstack from './Toolstack';
import Github from './Github';
import laptopImg from '../../Assets/about.png';

const About = () => {
  return (
    <section className="relative min-h-screen py-32 px-6 bg-background overflow-hidden">
      <Particle />
      
      <Container className="relative z-10">
        {/* Section Header */}
        <Reveal direction="up" delay={0.2}>
          <div className="text-center mb-16">
            <motion.p
              className="text-primary font-mono text-sm md:text-base mb-4 tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              GET TO KNOW ME
            </motion.p>
            <motion.h1
              className="text-display-sm md:text-display-md font-display font-bold text-white mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              About <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Me</span>
            </motion.h1>
          </div>
        </Reveal>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-32">
          {/* Text Content */}
          <Reveal direction="left" delay={0.4}>
            <div className="space-y-6">
              <motion.p
                className="text-lg md:text-xl text-muted/90 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                Hi Everyone, I am <span className="text-white font-semibold">Chinmay Sandhane</span> from{' '}
                <span className="text-white font-semibold">Mumbai, India.</span>
              </motion.p>
              
              <motion.p
                className="text-lg md:text-xl text-muted/90 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                I am currently employed as a Web developer at Kores India LTD.
              </motion.p>
              
              <motion.p
                className="text-lg md:text-xl text-muted/90 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                I completed my Computer Science Engineering in 2023.
              </motion.p>
              
              <motion.p
                className="text-lg md:text-xl text-muted/90 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                Apart from coding, some other activities that I love to do!
              </motion.p>
              
              <motion.ul
                className="space-y-3 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <li className="flex items-center gap-3 text-muted/90">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Playing Games
                </li>
                <li className="flex items-center gap-3 text-muted/90">
                  <span className="w-2 h-2 bg-secondary rounded-full" />
                  Working Out
                </li>
                <li className="flex items-center gap-3 text-muted/90">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  Travelling
                </li>
              </motion.ul>
              
              <motion.blockquote
                className="border-l-4 border-primary pl-6 py-4 mt-8 bg-surface-light/50 rounded-r-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
              >
                <p className="text-lg text-muted italic">
                  "Strive to build things that make a difference!"
                </p>
                <footer className="text-primary mt-2 font-medium">— Chinmay</footer>
              </motion.blockquote>
            </div>
          </Reveal>
          
          {/* Image */}
          <Reveal direction="right" delay={0.6}>
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl rounded-full" />
              <img
                src={laptopImg}
                alt="About illustration"
                className="relative w-full max-w-md mx-auto drop-shadow-2xl"
              />
            </motion.div>
          </Reveal>
        </div>

        {/* Skills Section */}
        <Reveal direction="up" delay={0.3}>
          <div className="mb-20">
            <motion.h2
              className="text-3xl md:text-4xl font-display font-bold text-white text-center mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Professional <span className="text-primary">Skillset</span>
            </motion.h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
            <Techstack />
          </div>
        </Reveal>

        {/* Tools Section */}
        <Reveal direction="up" delay={0.5}>
          <div className="mb-20">
            <motion.h2
              className="text-3xl md:text-4xl font-display font-bold text-white text-center mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <span className="text-secondary">Tools</span> I Use
            </motion.h2>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary to-accent mx-auto mb-12" />
            <Toolstack />
          </div>
        </Reveal>

        {/* GitHub Calendar */}
        <Reveal direction="up" delay={0.7}>
          <Github />
        </Reveal>
      </Container>
    </section>
  );
};

export default About;
