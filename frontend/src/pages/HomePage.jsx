import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Cpu, Brain, Building2, Smartphone, Cloud, Shield, TrendingUp, RefreshCw, Lock, CheckCircle } from "lucide-react";

const services = [
  { 
    icon: Terminal, 
    title: "Linux & Infrastructure", 
    description: "Hardening, patching, monitoring, incident response for Ubuntu/RHEL stacks.",
    color: "#30D158" 
  },
  { 
    icon: Cpu, 
    title: "HPC Support", 
    description: "Schedulers, MPI stacks, tuning, stability, and runbooks for compute clusters.",
    color: "#2997FF" 
  },
  { 
    icon: Brain, 
    title: "AI Enablement", 
    description: "MLOps, model deployment, data pipelines, RAG systems, and governance.",
    color: "#BF5AF2" 
  },
  { 
    icon: Building2, 
    title: "Digital Transformation", 
    description: "Cloud migration, automation, platform modernization, API-first integration.",
    color: "#FF9F0A" 
  },
  { 
    icon: Smartphone, 
    title: "App Development", 
    description: "Mobile and web apps with modern architectures and strong UX.",
    color: "#FF375F" 
  },
  { 
    icon: Cloud, 
    title: "Cloud & DevOps", 
    description: "IaC, CI/CD, containerization, and secure deployments on AWS and beyond.",
    color: "#64D2FF" 
  }
];

const useCases = [
  {
    icon: Shield,
    title: "Stabilize production",
    description: "Reduce incidents, improve monitoring, tighten processes.",
    color: "#30D158"
  },
  {
    icon: TrendingUp,
    title: "Scale compute",
    description: "HPC/AI workload reliability and performance tuning.",
    color: "#2997FF"
  },
  {
    icon: RefreshCw,
    title: "Modernize platforms",
    description: "Cloud migration, refactors, and automation.",
    color: "#BF5AF2"
  },
  {
    icon: Lock,
    title: "Enable AI safely",
    description: "Governance, secure deployment, measurable outcomes.",
    color: "#FF9F0A"
  }
];

const stats = [
  { value: "10+", label: "Years delivering" },
  { value: "24/7", label: "Support models" },
  { value: "100%", label: "Client retention" }
];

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

      {/* Stats Section */}
      <section className="py-16 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="stat-number text-4xl md:text-5xl mb-2">{stat.value}</div>
                <p className="text-[#86868B]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="service-card p-6"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <Icon size={24} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-xl font-semibold text-[#F5F5F7] mb-2">{item.title}</h3>
                  <p className="text-[#86868B] text-sm leading-relaxed">{item.description}</p>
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

      {/* What Clients Hire Us For */}
      <section className="py-24 md:py-32 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
              What clients hire us for
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto">
              Targeted solutions for your most critical infrastructure and AI challenges.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="service-card p-6 text-center"
                >
                  <div
                    className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${useCase.color}20` }}
                  >
                    <Icon size={28} style={{ color: useCase.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F5F5F7] mb-2">{useCase.title}</h3>
                  <p className="text-sm text-[#86868B]">{useCase.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Work */}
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
              How we work
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto">
              A pragmatic delivery model that keeps things moving fast without losing reliability.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "1", title: "Discovery", desc: "Goals, constraints, risks, and success metrics." },
              { num: "2", title: "Design", desc: "Architecture, delivery plan, and operational model." },
              { num: "3", title: "Build + Run", desc: "Implementation, documentation, and support handover." }
            ].map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative inline-flex items-center justify-center w-20 h-20 mb-6">
                  <div className="absolute inset-0 rounded-full bg-[#2997FF]/10" />
                  <div className="absolute inset-2 rounded-full bg-[#2997FF]/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-[#2997FF]">{step.num}</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-[#F5F5F7] mb-2">{step.title}</h3>
                <p className="text-[#86868B]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Appface */}
      <section className="py-24 md:py-32 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-6">
                Why Appface?
              </h2>
              <p className="text-lg text-[#86868B] mb-8 leading-relaxed">
                We focus on outcomes: stability, performance, security, and speed of delivery. 
                Our engineering-first approach ensures clean handovers with comprehensive runbooks and SOPs.
              </p>
              <div className="space-y-4">
                {[
                  "Engineering-first, documentation-heavy",
                  "Security and reliability baked in",
                  "Clean handover: runbooks + SOPs",
                  "Flexible engagement models"
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle size={20} className="text-[#30D158] flex-shrink-0" />
                    <span className="text-[#F5F5F7]">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { title: "Monthly Support", desc: "Linux/HPC/DevOps support with SLAs" },
                { title: "Project Delivery", desc: "AI systems, modernization, builds" },
                { title: "Audit & Roadmap", desc: "Architecture review + upgrade plan" },
                { title: "Training", desc: "Runbooks, ops readiness, enablement" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="engagement-card"
                >
                  <h4 className="text-base font-semibold text-[#F5F5F7] mb-1">{item.title}</h4>
                  <p className="text-sm text-[#86868B]">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-black">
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
