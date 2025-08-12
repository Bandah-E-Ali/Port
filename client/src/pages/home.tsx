import { motion } from "framer-motion";
import Hero3D from "@/components/hero-3d";
import ProjectsGrid from "@/components/projects-grid";
import ContactForm from "@/components/contact-form";
import { GlassCard } from "@/components/ui/glass-card";

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-space text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-glass-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-display font-bold text-glow">
              Bandaheali
            </div>
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => scrollToSection('hero')}
                className="hover:text-neon-cyan transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="hover:text-neon-cyan transition-colors"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="hover:text-neon-cyan transition-colors"
              >
                Contact
              </button>
              <a 
                href="/admin"
                className="hover:text-neon-magenta transition-colors"
              >
                Admin
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative hero-bg">
        <Hero3D />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-glow">
              I'm Bandaheali
            </h1>
            <h2 className="text-2xl md:text-3xl font-display mb-8 text-gray-300">
              Maker, Bot-Builder & Cloud Hustler
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-gray-400 max-w-3xl mx-auto">
              Futuristic full-stack projects from Nawabshah, Sindh. Explore my work or get in touch.
            </p>
            
            <div className="flex flex-wrap gap-6 justify-center">
              <motion.button
                onClick={() => scrollToSection('projects')}
                className="glass-card neon-border px-8 py-4 rounded-2xl hover:bg-neon-cyan hover:text-space transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-code mr-2"></i>
                View Projects
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="glass-card border border-gray-700 px-8 py-4 rounded-2xl hover:border-neon-magenta hover:text-neon-magenta transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-envelope mr-2"></i>
                Get In Touch
              </motion.button>
              <motion.a
                href="/admin"
                className="glass-card border border-gray-700 px-8 py-4 rounded-2xl hover:border-neon-magenta hover:text-neon-magenta transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-shield-alt mr-2"></i>
                Admin Dashboard
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-glow">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Cutting-edge solutions in bot development, cloud infrastructure, and web applications
            </p>
          </motion.div>
          
          <ProjectsGrid />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-glow">
                Get In Touch
              </h2>
              <p className="text-xl text-gray-400">
                Ready to build something amazing? Let's discuss your project.
              </p>
            </motion.div>
            
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-display font-bold text-glow mb-2">Bandaheali</h3>
              <p className="text-gray-400">Nawabshah, Sindh, Pakistan</p>
            </div>
            
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors">
                <i className="fab fa-github text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors">
                <i className="fab fa-telegram text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors">
                <i className="fab fa-discord text-xl"></i>
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2024 Bandaheali. Built with futuristic tech and neon dreams.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
