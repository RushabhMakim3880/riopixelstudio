import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: 'Sarah Jenkins',
      title: 'Marketing Director at TechFlow',
      text: 'Rio Pixel Studio transformed our vision into a stunning visual reality. Their attention to detail in CGI and animation is truly world-class.',
      image: 'https://i.pravatar.cc/150?u=sarah'
    },
    {
      name: 'Mark Thompson',
      title: 'CEO at Alpha Logistics',
      text: "The web application they built for us has revolutionized our workflow. Exceptional engineering and seamless UI design.",
      image: 'https://i.pravatar.cc/150?u=mark'
    },
    {
      name: 'Elena Rodriguez',
      title: 'Creative Manager at Stellar',
      text: "Professional, creative, and incredibly fast. Rio Pixel is our go-to partner for all things digital storytelling.",
      image: 'https://i.pravatar.cc/150?u=elena'
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Client <span className="text-secondary">Success Stories</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            Don't just take our word for it—see what our partners have to say.
          </motion.p>
        </div>

        <div className="testimonials-grid">
          {reviews.map((review, i) => (
            <motion.div 
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="testimonial-card"
            >
              <div className="quote-icon"><Quote size={32} /></div>
              <p className="review-text">"{review.text}"</p>
              <div className="review-footer">
                <img src={review.image} alt={review.name} className="avatar" />
                <div className="info">
                  <h4 className="name">{review.name}</h4>
                  <p className="title">{review.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .testimonials-section {
          background: var(--bg-offset);
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .testimonial-card {
          background: white;
          padding: 48px;
          border-radius: 24px;
          position: relative;
          box-shadow: 0 10px 40px rgba(0,0,0,0.02);
          display: flex;
          flex-direction: column;
        }

        .quote-icon {
          color: var(--primary-blue);
          opacity: 0.1;
          position: absolute;
          top: 48px;
          right: 48px;
        }

        .review-text {
          font-size: 18px;
          line-height: 1.8;
          color: var(--text-main);
          margin-bottom: 40px;
          position: relative;
          z-index: 1;
        }

        .review-footer {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--primary-blue);
        }

        .name {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 4px;
        }

        .title {
          font-size: 13px;
          color: var(--text-muted);
          font-weight: 600;
        }

        @media (max-width: 1024px) {
          .testimonials-grid { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 768px) {
          .testimonials-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
