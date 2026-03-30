import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Send } from 'lucide-react';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="cta-card"
        >
          <div className="cta-content">
            <h2>Ready to transform your <br /> <span className="text-glow">Digital Footprint?</span></h2>
            <p>Join hundreds of forward-thinking brands who trust us to deliver excellence.</p>
            <div className="cta-buttons">
              <button className="btn btn-primary white-btn">
                Start My Project <ArrowRight size={20} />
              </button>
              <button className="btn btn-primary glass-btn">
                Contact Sales <Send size={20} />
              </button>
            </div>
          </div>
          
          <div className="cta-background">
            <div className="blob blob-1" />
            <div className="blob blob-2" />
          </div>
        </motion.div>
      </div>

      <style>{`
        .cta-section {
          padding-bottom: 0;
          margin-bottom: -100px;
          position: relative;
          z-index: 2;
        }

        .cta-card {
          background: var(--text-heading);
          border-radius: 40px;
          padding: 80px 40px;
          color: white;
          text-align: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 40px 100px rgba(0,0,0,0.2);
        }

        .cta-content {
          position: relative;
          z-index: 2;
        }

        .cta-card h2 {
          font-size: 56px;
          margin-bottom: 24px;
          line-height: 1.1;
          color: white;
        }

        .text-glow {
          color: var(--secondary-blue);
          text-shadow: 0 0 20px rgba(0, 194, 255, 0.4);
        }

        .cta-card p {
          font-size: 20px;
          color: white;
          opacity: 0.7;
          margin-bottom: 48px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .cta-buttons {
          display: flex;
          justify-content: center;
          gap: 20px;
        }

        .white-btn {
          background: white;
          color: var(--text-heading);
          font-weight: 800;
        }

        .white-btn:hover { background: #f0f0f0; color: var(--text-heading); }

        .glass-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          backdrop-filter: blur(10px);
        }

        .cta-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .blob {
          position: absolute;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.2;
        }

        .blob-1 { background: var(--primary-blue); top: -200px; left: -200px; }
        .blob-2 { background: var(--secondary-blue); bottom: -200px; right: -200px; }

        @media (max-width: 768px) {
          .cta-card h2 { font-size: 36px; }
          .cta-buttons { flex-direction: column; }
        }
      `}</style>
    </section>
  );
};

export default CTA;
