import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HomePage = () => {
  return (
    <div data-testid="homepage">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        data-testid="hero-section"
      >
        {/* Plain Black with Subtle Noise Texture */}
        <div className="absolute inset-0 bg-black hero-texture" />

        {/* Content */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center">
          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#2997FF] text-sm md:text-base font-medium tracking-widest uppercase mb-6"
            data-testid="hero-tagline"
          >
            AI • HPC • Linux • Cloud • Digital Transformation
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-[#F5F5F7] tracking-tight leading-[1.05] mb-8"
            data-testid="hero-title"
          >
            Build, scale, and<br />
            <span className="gradient-text">modernize</span> with Appface.
          </motion.h1>

          {/* Subtitle - Compact Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-[#86868B] max-w-4xl mx-auto mb-12 leading-relaxed text-left"
            data-testid="hero-subtitle"
          >
            <p className="mb-4">
              <strong className="text-[#F5F5F7]">Appface Technologies Pvt Ltd</strong> is an engineering services company based in Bengaluru, 
              specializing in enterprise infrastructure, high-performance computing, and AI systems. We partner with organizations 
              to build, stabilize, and modernize their technology stack — delivering production-grade solutions with a focus on 
              reliability, security, and clean documentation.
            </p>
            <p className="mb-4">
              Our expertise spans <strong className="text-[#F5F5F7]">Linux administration</strong> (Ubuntu/RHEL hardening, patching, monitoring), 
              <strong className="text-[#F5F5F7]"> HPC operations</strong> (Slurm schedulers, MPI stacks, performance tuning), 
              <strong className="text-[#F5F5F7]"> AI enablement</strong> (MLOps, model deployment, RAG systems, data pipelines), and 
              <strong className="text-[#F5F5F7]"> digital transformation</strong> (cloud migration, DevOps automation, API-first architectures).
            </p>
            <p>
              Whether you need ongoing support with defined SLAs, a fixed-scope project delivery, or an architecture audit with 
              a modernization roadmap — we offer flexible engagement models tailored to your needs. Our engineering-first approach 
              ensures every engagement ends with comprehensive runbooks, SOPs, and a clean handover so your team can operate 
              independently with confidence.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            data-testid="hero-cta"
          >
            <Link
              to="/contact"
              className="btn-primary px-8 py-4 rounded-full text-base font-medium flex items-center gap-2"
              data-testid="hero-cta-primary"
            >
              Get in Touch
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/services"
              className="btn-secondary px-8 py-4 rounded-full text-base font-medium"
              data-testid="hero-cta-secondary"
            >
              View Services
            </Link>
          </motion.div>

          {/* Feature Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-6 mt-16"
            data-testid="hero-badges"
          >
            {["Production-grade delivery", "Security & reliability focus", "Fast execution, clean documentation"].map(
              (badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-[#86868B]"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#30D158]" />
                  {badge}
                </div>
              )
            )}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-[#86868B] rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-[#86868B] rounded-full"
            />
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
