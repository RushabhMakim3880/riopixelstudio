import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-grid container">
        <div className="hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="hero-subtitle">Top Web, Mobile App and Custom Software Development Company</span>
            <h1 className="hero-title">
              Solutions that drive <br />
              <span className="text-highlight">Real Business Impact</span>
            </h1>
            <button className="btn-primary" style={{ marginTop: '24px' }}>
              Contact Us <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
        <div className="hero-visual">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="visual-container"
          >
            {/* Using a placeholder high-impact image since we don't have assets */}
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Team collaborating" 
              className="hero-image"
            />
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero {
          padding-top: 160px;
          padding-bottom: 80px;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background-color: var(--white);
        }

        .hero-grid {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .hero-content {
          width: 45%;
          padding-right: 40px;
        }

        .hero-visual {
          width: 55%;
        }

        .hero-subtitle {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-body);
          text-transform: uppercase;
          letter-spacing: 1px;
          display: block;
          margin-bottom: 24px;
        }

        .hero-title {
          font-size: 72px;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: var(--text-heading);
          font-weight: 800;
          margin-bottom: 32px;
        }

        .text-highlight {
          color: var(--primary-red);
        }

        .visual-container {
          width: 100%;
          height: 600px;
          border-radius: var(--radius-card);
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }

        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @media (max-width: 1024px) {
          .hero { padding-top: 120px; }
          .hero-grid { flex-direction: column; text-align: center; gap: 40px; }
          .hero-content { width: 100%; padding-right: 0; display: flex; flex-direction: column; align-items: center; }
          .hero-title { font-size: 48px; }
          .hero-visual { width: 100%; }
          .visual-container { height: 400px; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
