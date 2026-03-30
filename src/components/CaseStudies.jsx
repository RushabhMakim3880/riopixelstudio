import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CaseStudies = () => {
  const projects = [
    {
      title: 'NexGen Real Estate',
      category: 'AR/VR Solutions',
      image: 'https://images.unsplash.com/photo-1600585154340-be6199f7a099?w=800&auto=format&fit=crop&q=60',
      description: 'Immersive VR walkthroughs that increased sales conversion by 40%.',
      link: '#'
    },
    {
      title: 'Alpha Logistics',
      category: 'Web Application',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=60',
      description: 'Streamlined tracking systems for global supply chain management.',
      link: '#'
    },
    {
      title: 'Cosmos Branding',
      category: 'Ecommerce Platform',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=60',
      description: 'Dynamic identity system for a leading aerospace research firm.',
      link: '#'
    },
    {
      title: 'FinTech Connect',
      category: 'Mobile Application',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=60',
      description: 'Secure open-banking platform connecting users with premium financial services.',
      link: '#'
    }
  ];

  return (
    <section id="work" className="portfolio-section">
      <div className="container">
        <div className="portfolio-header">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
             <span className="section-subtitle">Our Work</span>
             <h2 className="section-title">
              Delivering <span className="text-highlight">excellence</span><br />
              across industries
             </h2>
          </motion.div>
          <a href="#work" className="view-all">View All Projects <ArrowUpRight size={16} /></a>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, i) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="project-card"
            >
              <div className="image-wrapper">
                <img src={project.image} alt={project.title} />
                <div className="overlay">
                  <div className="overlay-content">
                    <span className="project-category">{project.category}</span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                  </div>
                  <a href={project.link} className="btn-circle">
                    <ArrowUpRight size={24} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .portfolio-section {
          padding: 120px 0;
          background-color: var(--bg-section);
        }

        .portfolio-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 64px;
        }

        .section-subtitle {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-body);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 16px;
          display: block;
        }

        .section-title {
          font-size: 48px;
          line-height: 1.1;
          color: var(--text-heading);
          letter-spacing: -0.02em;
        }

        .text-highlight {
          color: var(--primary-red);
        }

        .view-all {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: var(--text-heading);
          font-size: 16px;
          transition: var(--transition-med);
        }

        .view-all:hover { 
          color: var(--primary-red); 
        }

        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }

        .project-card {
          border-radius: var(--radius-card);
          overflow: hidden;
          background: var(--white);
          height: 600px;
        }

        .image-wrapper {
          height: 100%;
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        .image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%);
          padding: 40px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          color: var(--white);
        }

        .overlay-content {
          max-width: 80%;
        }

        .project-category {
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: var(--white);
          opacity: 0.8;
          margin-bottom: 12px;
          display: inline-block;
        }

        .project-title {
          font-size: 32px;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: -0.02em;
        }

        .project-desc {
          font-size: 16px;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          opacity: 0;
          transform: translateY(20px);
          transition: var(--transition-med);
        }
        
        .btn-circle {
          width: 64px;
          height: 64px;
          background: var(--primary-red);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
          transition: var(--transition-med);
          opacity: 0;
          transform: scale(0.8) translateY(20px);
        }

        .project-card:hover .image-wrapper img { 
          transform: scale(1.05); 
        }

        .project-card:hover .project-desc { 
          opacity: 1; 
          transform: translateY(0); 
        }

        .project-card:hover .btn-circle { 
          opacity: 1; 
          transform: scale(1) translateY(0); 
        }

        @media (max-width: 1024px) {
          .portfolio-grid { grid-template-columns: 1fr; }
          .project-card { height: 450px; }
          .portfolio-header { flex-direction: column; align-items: flex-start; gap: 24px; margin-bottom: 40px; }
          .project-desc { opacity: 1; transform: translateY(0); }
          .btn-circle { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default CaseStudies;
