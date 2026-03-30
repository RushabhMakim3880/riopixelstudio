import React from 'react';
import { motion } from 'framer-motion';

const TrustBar = () => {
  const stats = [
    { label: 'Successful Projects', value: '2500+' },
    { label: 'Happy Clients', value: '500+' },
    { label: 'Years Experience', value: '25+' },
    { label: 'Expert Creators', value: '600+' },
  ];

  return (
    <section className="trust-bar">
      <div className="container">
        
        <div className="client-logos">
          <p className="clients-title">Trusted by industry leaders globally</p>
          <div className="logo-reel">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="client-placeholder">CLIENT {i}</div>
            ))}
          </div>
        </div>

        <div className="trust-grid">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="stat-item"
            >
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        
      </div>

      <style>{`
        .trust-bar {
          background: var(--white);
          padding: 80px 0;
        }

        .client-logos {
          margin-bottom: 80px;
          border-bottom: 1px solid rgba(0,0,0,0.05);
          padding-bottom: 60px;
        }

        .clients-title {
          text-align: center;
          font-size: 14px;
          font-weight: 600;
          color: var(--text-body);
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 40px;
        }

        .logo-reel {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 40px;
        }

        .client-placeholder {
          font-weight: 800;
          font-size: 20px;
          color: rgba(37, 43, 51, 0.3);
          letter-spacing: 1px;
          transition: var(--transition-med);
        }

        .client-placeholder:hover {
          color: var(--primary-red);
        }

        .trust-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          text-align: center;
        }

        .stat-value {
          font-size: 64px;
          font-weight: 800;
          color: var(--text-heading);
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-body);
        }

        @media (max-width: 1024px) {
          .trust-grid { grid-template-columns: 1fr 1fr; }
          .stat-value { font-size: 48px; }
        }

        @media (max-width: 768px) {
          .logo-reel { justify-content: center; }
        }
      `}</style>
    </section>
  );
};

export default TrustBar;
