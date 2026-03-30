import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Process = () => {
  const steps = [
    { num: '01', title: 'Creative Brief', desc: 'Understanding your goals, audience, and vision to set a solid foundation.' },
    { num: '02', title: 'Scriptwriting', desc: 'Crafting a compelling narrative that communicates your message effectively.' },
    { num: '03', title: 'Storyboarding', desc: 'Visualizing the script through detailed sketches and screen layouts.' },
    { num: '04', title: 'Style Frames', desc: 'Defining the high-fidelity visual aesthetic of the project.' },
    { num: '05', title: 'Voice Over', desc: 'Selecting professional voice talent to breathe life into the story.' },
    { num: '06', title: 'Illustration', desc: 'Creating all the custom assets and graphics for the production.' },
    { num: '07', title: 'Animation', desc: 'The magic happens here—bringing all elements together with motion.' },
    { num: '08', title: 'Music & SFX', desc: 'Adding the final layer of audio to enhance the emotional impact.' }
  ];

  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="section-header text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Our Simple <span className="text-secondary">Process</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            From the initial concept to the final delivery, we follow a 
            meticulous 8-step journey to ensure excellence.
          </motion.p>
        </div>

        <div className="process-timeline">
          {steps.map((step, i) => (
            <motion.div 
              key={step.num}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.1 }}
              className="process-step"
            >
              <div className="step-num">{step.num}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <div className="step-dot"><CheckCircle2 size={16} /></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .process-section {
          background: white;
          position: relative;
        }

        .process-timeline {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          position: relative;
        }

        .process-step {
          position: relative;
          background: var(--bg-offset);
          padding: 40px 30px;
          border-radius: 24px;
          transition: var(--transition-smooth);
        }

        .process-step:hover {
          background: white;
          box-shadow: 0 20px 40px rgba(0,0,0,0.05);
          transform: translateY(-5px);
        }

        .step-num {
          font-size: 48px;
          font-weight: 800;
          color: rgba(0, 122, 255, 0.15);
          font-family: 'Montserrat', sans-serif;
          margin-bottom: 20px;
        }

        .step-content h3 {
          font-size: 20px;
          margin-bottom: 12px;
          color: var(--text-main);
        }

        .step-content p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.6;
        }

        .step-dot {
          position: absolute;
          bottom: 24px;
          right: 24px;
          color: var(--primary-blue);
          opacity: 0.3;
        }

        @media (max-width: 1024px) {
          .process-timeline { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 768px) {
          .process-timeline { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default Process;
