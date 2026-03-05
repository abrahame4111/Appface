import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const MandiTradesPage = () => {
  return (
    <div data-testid="mandi-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-black min-h-[70vh] flex items-center">
        <div className="max-w-[900px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-block glass px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium text-[#F5F5F7]">Product Solution</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[#F5F5F7] tracking-tight mb-8" data-testid="mandi-title">
              Mandi Trades
            </h1>
            
            {/* Technical Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="service-card p-8 text-left max-w-3xl mx-auto mb-10"
            >
              <p className="text-lg text-[#86868B] leading-relaxed">
                <strong className="text-[#F5F5F7]">Mandi Trades</strong> is a digital platform designed to streamline agricultural commodity trading operations. 
                The system provides real-time trade tracking, automated invoicing, payment reconciliation, and settlement management. 
                Built with integrations for accounting systems, SMS/WhatsApp notifications, bank file processing, and ERP connectivity — 
                enabling mandi operators, traders, and farmers to digitize workflows, reduce manual errors, and maintain complete audit trails 
                across the commodity supply chain.
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link
                to="/contact"
                className="btn-primary px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2"
                data-testid="mandi-cta"
              >
                Learn More
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default MandiTradesPage;
