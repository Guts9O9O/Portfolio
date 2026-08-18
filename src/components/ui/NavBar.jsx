import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import MagneticButton from '../ui/MagneticButton';

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const { scrollY } = useScroll();
  const navBgOpacity = useTransform(scrollY, [0, 100], [0, 0.95]);
  const navBlur = useTransform(scrollY, [0, 100], [0, 20]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/project', label: 'Projects' },
    { path: '/resume', label: 'Resume' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        className={cn(
          "fixed top-0 left-0 right-0 z-[9998] px-6 py-4 transition-all duration-500",
          isScrolled ? "py-3" : "py-5"
        )}
        style={{
          backgroundColor: `rgba(3, 3, 5, ${navBgOpacity.get() || 0})`,
          backdropFilter: `blur(${navBlur.get() || 0}px)`,
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="relative group">
            <motion.span
              className="text-2xl font-display font-bold text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              CS
            </motion.span>
            <motion.div
              className="absolute -bottom-1 left-0 h-px bg-gradient-to-r from-primary to-secondary"
              initial={{ width: 0 }}
              whileHover={{ width: '100%' }}
              transition={{ duration: 0.3 }}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <MagneticButton key={link.path} strength={30}>
                <Link
                  to={link.path}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors duration-300",
                    location.pathname === link.path
                      ? "text-white"
                      : "text-muted hover:text-white"
                  )}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute inset-0 rounded-full bg-surface-light -z-10"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              </MagneticButton>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className={cn(
              "md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-50",
              "transition-colors duration-300"
            )}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              className="w-6 h-px bg-white rounded-full origin-center"
              animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="w-6 h-px bg-white rounded-full"
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="w-6 h-px bg-white rounded-full origin-center"
              animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        className={cn(
          "fixed inset-0 z-[9997] md:hidden bg-background/99 backdrop-blur-xl",
          "flex flex-col items-center justify-center gap-8"
        )}
        initial={{ opacity: 0, y: -20 }}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0,
          y: isMobileMenuOpen ? 0 : -20,
          pointerEvents: isMobileMenuOpen ? 'auto' : 'none',
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {navLinks.map((link, index) => (
          <motion.div
            key={link.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: isMobileMenuOpen ? 1 : 0,
              y: isMobileMenuOpen ? 0 : 20,
            }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={link.path}
              className={cn(
                "text-3xl font-display font-medium transition-colors duration-300",
                location.pathname === link.path ? "text-white" : "text-muted"
              )}
            >
              {link.label}
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </>
  );
};

export default NavBar;
