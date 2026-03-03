import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Terminal, Cpu, Brain, Building2, Smartphone, Cloud, ArrowRight } from "lucide-react";

const services = [
  {
    id: "linux",
    icon: Terminal,
    title: "Linux Support",
    description: "Administration, patching, hardening, backups, monitoring, and incident response for Ubuntu/RHEL-based stacks.",
    features: ["Server baseline & CIS-style hardening", "Observability: logs/metrics/alerts", "Runbooks + on-call workflows"],
    color: "#30D158"
  },
  {
    id: "hpc",
    icon: Cpu,
    title: "HPC Support",
    description: "Cluster operations and performance engineering — stable compute for science, engineering, and AI workloads.",
    features: ["Schedulers (e.g., Slurm) & job workflows", "Performance tuning & profiling", "Reliability + capacity planning"],
    color: "#2997FF"
  },
  {
    id: "ai",
    icon: Brain,
    title: "AI Enablement",
    description: "From pilots to production — data pipelines, model deployment, and governance aligned to business outcomes.",
    features: ["MLOps + CI/CD for models", "RAG systems and enterprise search", "Security, privacy, and controls"],
    color: "#BF5AF2"
  },
  {
    id: "digital",
    icon: Building2,
    title: "Digital Transformation",
    description: "Platform modernization across cloud, automation, and integration to increase speed, reliability, and insight.",
    features: ["Cloud migration & modernization", "DevOps automation", "API-first integration"],
    color: "#FF9F0A"
  },
  {
    id: "app",
    icon: Smartphone,
    title: "App Development",
    description: "Mobile and web applications built with modern architectures and strong UX.",
    features: ["Cross-platform & native delivery", "Backend APIs and integrations", "Testing + release readiness"],
    color: "#FF375F"
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "IaC, CI/CD, containerization, and secure deployments on AWS and beyond.",
    features: ["Docker/Kubernetes foundations", "Cost optimization", "Security guardrails"],
    color: "#64D2FF"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const ServicesPage = () => {
  return (
    <div data-testid="services-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[#2997FF] text-sm font-medium tracking-widest uppercase mb-4">Services</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[#F5F5F7] tracking-tight mb-6" data-testid="services-title">
              What we deliver
            </h1>
            <p className="text-lg md:text-xl text-[#86868B] max-w-3xl mx-auto">
              Modular engagement options — ongoing support, project delivery, or capability-building.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            data-testid="services-grid"
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  className="service-card p-8"
                  data-testid={`service-card-${service.id}`}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${service.color}20` }}
                  >
                    <Icon size={28} style={{ color: service.color }} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-[#F5F5F7] mb-4">
                    {service.title}
                  </h3>
                  <p className="text-[#86868B] mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-[#86868B]">
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: service.color }}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
              Want a quick call?
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto mb-8">
              Let's discuss how we can help your organization.
            </p>
            <Link
              to="/contact"
              className="btn-primary px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2"
              data-testid="services-cta"
            >
              Get in Touch
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
