import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Cpu, Brain, Building2 } from "lucide-react";

const highlights = [
  { icon: Terminal, title: "Linux & Infrastructure", color: "#30D158" },
  { icon: Cpu, title: "HPC Support", color: "#2997FF" },
  { icon: Brain, title: "AI Enablement", color: "#BF5AF2" },
  { icon: Building2, title: "Digital Transformation", color: "#FF9F0A" }
];

const HomePage = () => {
  return (
    <div data-testid="homepage">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        data-testid="hero-section"
      >
        {/* Plain Classy Background */}
        <div className="absolute inset-0 bg-black">
          {/* Subtle gradient accent */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-black to-[#0a0a0a]" />
          {/* Very subtle radial glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#2997FF]/5 rounded-full blur-3xl" />
        </div>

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

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-[#86868B] max-w-3xl mx-auto mb-12 leading-relaxed"
            data-testid="hero-subtitle"
          >
            We help enterprises deliver reliable systems and modern products — from Linux & HPC support 
            to AI enablement and end-to-end digital transformation.
          </motion.p>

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

      {/* What We Deliver Preview */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
              What we deliver
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto">
              Modular engagement options — ongoing support, project delivery, or capability-building.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="service-card p-6 text-center"
                >
                  <div
                    className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <Icon size={28} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F5F5F7]">{item.title}</h3>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/services"
              className="btn-secondary px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2"
            >
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
              Ready to get started?
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto mb-8">
              Share your goals and we'll respond with a plan.
            </p>
            <Link
              to="/contact"
              className="btn-primary px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
