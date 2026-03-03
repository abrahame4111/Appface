import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, MapPin, Clock, Award } from "lucide-react";

const stats = [
  { value: "10+", label: "Years delivering", icon: Clock },
  { value: "24/7", label: "Support models", icon: Award },
  { value: "AI", label: "Production-ready", icon: CheckCircle }
];

const quickFacts = [
  "Engineering-first, documentation-heavy",
  "Security and reliability baked in",
  "Clean handover: runbooks + SOPs"
];

const values = [
  {
    title: "Engineering Excellence",
    description: "We prioritize robust, maintainable solutions that stand the test of time."
  },
  {
    title: "Transparent Communication",
    description: "Clear documentation and regular updates keep everyone aligned."
  },
  {
    title: "Security First",
    description: "Security and reliability are foundational, not afterthoughts."
  },
  {
    title: "Results-Driven",
    description: "We measure success by the outcomes we deliver for your business."
  }
];

const AboutPage = () => {
  return (
    <div data-testid="about-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[#2997FF] text-sm font-medium tracking-widest uppercase mb-4">About Us</p>
              <h1 className="text-5xl md:text-6xl font-semibold text-[#F5F5F7] tracking-tight mb-6" data-testid="about-title">
                About Appface
              </h1>
              <p className="text-lg md:text-xl text-[#86868B] leading-relaxed mb-8">
                Appface Technologies Pvt Ltd delivers engineering and support services across Linux infrastructure, 
                HPC operations, AI enablement, and modern application development. We focus on outcomes: stability, 
                performance, security, and speed of delivery.
              </p>

              {/* Location */}
              <div className="flex items-center gap-3 text-[#86868B]">
                <MapPin size={20} className="text-[#2997FF]" />
                <span>Headquarters: Bengaluru, India</span>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1758691736975-9f7f643d178e?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="Appface Team"
                  className="w-full h-[450px] object-cover"
                  data-testid="about-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center"
                  data-testid={`stat-${index}`}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#2997FF]/10 flex items-center justify-center">
                    <Icon size={28} className="text-[#2997FF]" />
                  </div>
                  <div className="stat-number text-4xl md:text-5xl mb-2">{stat.value}</div>
                  <p className="text-[#86868B]">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Facts */}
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
              Quick facts
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {quickFacts.map((fact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-4 p-6 service-card mb-4"
                data-testid={`fact-${index}`}
              >
                <CheckCircle size={24} className="text-[#30D158] flex-shrink-0" />
                <span className="text-lg text-[#F5F5F7]">{fact}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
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
              Our values
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto">
              The principles that guide how we work with our clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="service-card p-8"
              >
                <h3 className="text-xl font-semibold text-[#F5F5F7] mb-3">{value.title}</h3>
                <p className="text-[#86868B]">{value.description}</p>
              </motion.div>
            ))}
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
              Ready to work together?
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto mb-8">
              Let's discuss how we can help your organization achieve its goals.
            </p>
            <Link
              to="/contact"
              className="btn-primary px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2"
              data-testid="about-cta"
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

export default AboutPage;
