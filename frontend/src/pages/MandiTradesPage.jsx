import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart3, FileText, Link2, ArrowRight, CheckCircle } from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Trade Ops Dashboard",
    description: "Real-time tracking of orders, lots, payments, and settlement status.",
    color: "#30D158",
    details: [
      "Live order status updates",
      "Lot tracking and management",
      "Payment reconciliation",
      "Settlement monitoring"
    ]
  },
  {
    icon: FileText,
    title: "Invoicing & Reconciliation",
    description: "Automate invoices, reconciliation, and exception handling with audit trails.",
    color: "#2997FF",
    details: [
      "Automated invoice generation",
      "Exception flagging and handling",
      "Complete audit trails",
      "Compliance reporting"
    ]
  },
  {
    icon: Link2,
    title: "Integrations",
    description: "Integrate accounting, SMS/WhatsApp updates, bank files, and internal ERPs.",
    color: "#BF5AF2",
    details: [
      "Accounting system sync",
      "SMS/WhatsApp notifications",
      "Bank file processing",
      "ERP connectivity"
    ]
  }
];

const MandiTradesPage = () => {
  return (
    <div data-testid="mandi-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1769604031798-91ebd0b08db3?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Mandi background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
        </div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-block glass px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium text-[#F5F5F7]">Product Solution</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[#F5F5F7] tracking-tight mb-6" data-testid="mandi-title">
              Mandi Trades
            </h1>
            <p className="text-lg md:text-xl text-[#86868B] max-w-3xl mx-auto">
              Digital workflows for mandi/commodity trade operations — track, reconcile, and automate.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 md:py-32 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="space-y-20">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                  data-testid={`mandi-feature-${index}`}
                >
                  {/* Content */}
                  <div className={isEven ? "lg:order-1" : "lg:order-2"}>
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                      style={{ backgroundColor: `${feature.color}20` }}
                    >
                      <Icon size={32} style={{ color: feature.color }} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-semibold text-[#F5F5F7] mb-4">
                      {feature.title}
                    </h2>
                    <p className="text-lg text-[#86868B] mb-8">{feature.description}</p>
                    <ul className="space-y-3">
                      {feature.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-[#86868B]">
                          <CheckCircle size={18} style={{ color: feature.color }} />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual */}
                  <div className={isEven ? "lg:order-2" : "lg:order-1"}>
                    <div
                      className="service-card p-8 h-[300px] flex items-center justify-center"
                      style={{ borderColor: `${feature.color}30` }}
                    >
                      <Icon size={120} style={{ color: feature.color }} className="opacity-20" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-16 bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 text-center"
          >
            <p className="text-[#86868B]">
              <strong className="text-[#F5F5F7]">Note:</strong> This section is intentionally generic — 
              tell us the exact Mandi flow you want (buyers/sellers, broker model, settlement rules), 
              and we can tailor these into your actual product modules.
            </p>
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
              Interested in Mandi Trades?
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto mb-8">
              Let's discuss how we can customize this for your operations.
            </p>
            <Link
              to="/contact"
              className="btn-primary px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2"
              data-testid="mandi-cta"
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

export default MandiTradesPage;
