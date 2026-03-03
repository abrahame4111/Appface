import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, TrendingUp, RefreshCw, Lock, Search, Layers, Rocket, ArrowRight } from "lucide-react";

const useCases = [
  {
    id: "stabilize",
    icon: Shield,
    title: "Stabilize production",
    description: "Reduce incidents, improve monitoring, tighten processes.",
    color: "#30D158"
  },
  {
    id: "scale",
    icon: TrendingUp,
    title: "Scale compute",
    description: "HPC/AI workload reliability and performance tuning.",
    color: "#2997FF"
  },
  {
    id: "modernize",
    icon: RefreshCw,
    title: "Modernize platforms",
    description: "Cloud migration, refactors, and automation.",
    color: "#BF5AF2"
  },
  {
    id: "ai",
    icon: Lock,
    title: "Enable AI safely",
    description: "Governance, secure deployment, measurable outcomes.",
    color: "#FF9F0A"
  }
];

const steps = [
  {
    number: "1",
    icon: Search,
    title: "Discovery",
    description: "Goals, constraints, risks, and success metrics."
  },
  {
    number: "2",
    icon: Layers,
    title: "Design",
    description: "Architecture, delivery plan, and operational model."
  },
  {
    number: "3",
    icon: Rocket,
    title: "Build + Run",
    description: "Implementation, documentation, and support handover."
  }
];

const SolutionsPage = () => {
  return (
    <div data-testid="solutions-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[#2997FF] text-sm font-medium tracking-widest uppercase mb-4">Solutions</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[#F5F5F7] tracking-tight mb-6" data-testid="solutions-title">
              What clients hire us for
            </h1>
            <p className="text-lg md:text-xl text-[#86868B] max-w-3xl mx-auto">
              Need a fixed-scope proposal? Share your goals and we'll respond with a plan.
            </p>
          </motion.div>

          {/* Use Cases Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <motion.div
                  key={useCase.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="service-card p-8"
                  data-testid={`usecase-${useCase.id}`}
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${useCase.color}20` }}
                  >
                    <Icon size={32} style={{ color: useCase.color }} />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#F5F5F7] mb-3">{useCase.title}</h3>
                  <p className="text-lg text-[#86868B]">{useCase.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 md:py-32 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-4" data-testid="process-title">
              How we work
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto">
              A pragmatic delivery model that keeps things moving fast without losing reliability.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative text-center"
                  data-testid={`step-${step.number}`}
                >
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-[#2997FF] to-transparent" />
                  )}

                  {/* Step Number */}
                  <div className="relative inline-flex items-center justify-center w-24 h-24 mb-6">
                    <div className="absolute inset-0 rounded-full bg-[#2997FF]/10" />
                    <div className="absolute inset-2 rounded-full bg-[#2997FF]/20 flex items-center justify-center">
                      <span className="text-3xl font-bold text-[#2997FF]">{step.number}</span>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#2C2C2E] flex items-center justify-center">
                    <Icon size={24} className="text-[#F5F5F7]" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-[#F5F5F7] mb-2">{step.title}</h3>
                  <p className="text-[#86868B]">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
              Need a fixed-scope proposal?
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto mb-8">
              Share your goals and we'll respond with a plan.
            </p>
            <Link
              to="/contact"
              className="btn-primary px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2"
              data-testid="solutions-cta"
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

export default SolutionsPage;
