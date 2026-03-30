import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Globe, PenTool, BrainCircuit, ShoppingCart, RadioTower, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Services = () => {
  const services = [
    {
      icon: <Smartphone size={40} strokeWidth={1.5} />,
      title: 'Mobile App Development',
      desc: 'Native iOS, Android, and cross-platform apps using Flutter and React Native for seamless experiences.',
      hoverColor: 'var(--hover-blue)'
    },
    {
      icon: <Globe size={40} strokeWidth={1.5} />,
      title: 'Web Development',
      desc: 'Custom enterprise web applications, Full-Stack solutions, and Progressive Web Apps (PWAs).',
      hoverColor: 'var(--hover-purple)'
    },
    {
      icon: <PenTool size={40} strokeWidth={1.5} />,
      title: 'UI/UX Design',
      desc: 'Comprehensive design services including concept creation, visual identity, and user experience strategy.',
      hoverColor: 'var(--hover-rose)'
    },
    {
      icon: <BrainCircuit size={40} strokeWidth={1.5} />,
      title: 'AI & Machine Learning',
      desc: 'Generative AI solutions, NLP, computer vision, and predictive analytics that transform operations.',
      hoverColor: 'var(--hover-emerald)'
    },
    {
      icon: <ShoppingCart size={40} strokeWidth={1.5} />,
      title: 'E-commerce Development',
      desc: 'Building scalable, secure, and custom e-commerce platforms and unique online stores.',
      hoverColor: 'var(--hover-amber)'
    },
    {
      icon: <RadioTower size={40} strokeWidth={1.5} />,
      title: 'Internet of Things (IoT)',
      desc: 'Development of high-performance IoT-connected applications and ecosystem solutions.',
      hoverColor: 'var(--hover-blue)'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-subtitle">What We Do</span>
            <h2 className="section-title">
              Our comprehensive range of<br />
              <span className="text-highlight">technology services</span>
            </h2>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="services-carousel"
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay, Mousewheel]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            mousewheel={{
              forceToAxis: true,
              releaseOnEdges: true,
            }}
            loop={true}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="services-swiper"
          >
            {services.map((service, i) => (
              <SwiperSlide key={i}>
                <div 
                  className="service-card"
                  style={{ '--hover-bg': service.hoverColor }}
                >
                  <div className="icon-wrapper">
                    {service.icon}
                  </div>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-desc">{service.desc}</p>
                  <a href="#" className="explore-link">
                    Explore <ArrowRight size={16} />
                  </a>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      <style>{`
        .services-section {
          padding: 120px 0;
          background-color: var(--white);
        }

        .section-header {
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

        .services-carousel {
          padding-bottom: 60px; /* Space for pagination */
        }

        .service-card {
          background: var(--white);
          border: 1px solid rgba(0,0,0,0.05);
          border-radius: var(--radius-card);
          padding: 48px 32px;
          height: 100%;
          min-height: 400px;
          display: flex;
          flex-direction: column;
          transition: var(--transition-slow);
          position: relative;
          overflow: hidden;
        }

        .service-card:hover {
          background-color: var(--hover-bg);
          border-color: transparent;
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.04);
        }

        .icon-wrapper {
          color: var(--text-heading);
          margin-bottom: 32px;
        }

        .card-title {
          font-size: 24px;
          font-weight: 700;
          color: var(--text-heading);
          margin-bottom: 16px;
        }

        .card-desc {
          font-size: 16px;
          color: var(--text-body);
          line-height: 1.6;
          margin-bottom: 32px;
          flex-grow: 1;
        }

        .explore-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: var(--text-heading);
        }

        .service-card:hover .explore-link {
          color: var(--primary-red);
        }

        /* Swiper Overrides */
        .swiper-button-next, .swiper-button-prev {
          color: var(--text-heading) !important;
          background: var(--white);
          width: 48px !important;
          height: 48px !important;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .swiper-button-next::after, .swiper-button-prev::after {
          font-size: 20px !important;
          font-weight: bold;
        }
      `}</style>
    </section>
  );
};

export default Services;
