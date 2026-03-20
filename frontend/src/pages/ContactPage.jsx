import { motion } from "framer-motion";
import { Calendar, FileText, Search, Users, Mail, MapPin, Building } from "lucide-react";

const engagementOptions = [
  {
    icon: Calendar,
    title: "Monthly Support",
    description: "Linux/HPC/DevOps support with SLAs."
  },
  {
    icon: FileText,
    title: "Project Delivery",
    description: "AI systems, modernization, platform builds."
  },
  {
    icon: Search,
    title: "Audit & Roadmap",
    description: "Architecture review + upgrade plan."
  },
  {
    icon: Users,
    title: "Training",
    description: "Runbooks, ops readiness, team enablement."
  }
];

const ContactPage = () => {
  return (
    <div data-testid="contact-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[#2997FF] text-sm font-medium tracking-widest uppercase mb-4">Get in Touch</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[#F5F5F7] tracking-tight mb-6" data-testid="contact-title">
              Contact
            </h1>
            <p className="text-lg md:text-xl text-[#86868B] max-w-3xl mx-auto">
              Share a short note and we'll respond with the best next step (call / proposal / scope checklist).
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Contact Info */}
              <div className="service-card p-8">
                <h3 className="text-xl font-semibold text-[#F5F5F7] mb-6">Company Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Building size={20} className="text-[#2997FF] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-[#F5F5F7] font-medium">Appface Technologies Pvt Ltd</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin size={20} className="text-[#2997FF] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-[#86868B]">Bengaluru, India</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail size={20} className="text-[#2997FF] mt-1 flex-shrink-0" />
                    <div>
                      <a href="mailto:ceo@appface.in" className="text-[#2997FF] hover:underline">
                        ceo@appface.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right - Engagement Options */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Engagement Options */}
              <div>
                <h3 className="text-xl font-semibold text-[#F5F5F7] mb-6">Engagement options</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {engagementOptions.map((option, index) => {
                    const Icon = option.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                        className="engagement-card"
                        data-testid={`engagement-${index}`}
                      >
                        <Icon size={24} className="text-[#2997FF] mb-3" />
                        <h4 className="text-base font-semibold text-[#F5F5F7] mb-1">{option.title}</h4>
                        <p className="text-sm text-[#86868B]">{option.description}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
