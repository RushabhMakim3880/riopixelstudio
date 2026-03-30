import React, { useState, useEffect } from 'react';
import { Globe, Mail, MapPin, Phone, MessageSquare, Briefcase } from 'lucide-react';

const TimeCard = ({ city, timezone }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { timeZone: timezone, hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [timezone]);

  return (
    <div className="time-card">
      <div className="city-name">{city}</div>
      <div className="local-time">{time}</div>
    </div>
  );
}

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        
        {/* Global Presence Row */}
        <div className="global-presence">
          <h3 className="presence-title">Global Presence</h3>
          <div className="clocks-grid">
            <TimeCard city="India" timezone="Asia/Kolkata" />
            <TimeCard city="USA" timezone="America/New_York" />
            <TimeCard city="Dubai" timezone="Asia/Dubai" />
            <TimeCard city="Australia" timezone="Australia/Sydney" />
          </div>
        </div>

        {/* 5-Column Link Grid */}
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <div className="logo mb-2">
              <img src="/Riopixel-Studio-Logo-for-web.webp" alt="Rio Pixel Studio" style={{ height: '40px', width: 'auto' }} />
            </div>
            <p className="brand-tagline">Award-winning digital agency delivering high-impact solutions globally since 2012.</p>
            <div className="social-links">
              <a href="#">FB</a>
              <a href="#">TW</a>
              <a href="#">IN</a>
              <a href="#">IG</a>
            </div>
            
            <div className="direct-contact">
              <div className="contact-item">
                <Phone size={16} /> <span>+1 800 123 4567</span>
              </div>
              <div className="contact-item">
                <Mail size={16} /> <span>hello@riopixel.com</span>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Leadership</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Partners</a></li>
              <li><a href="#">Events</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#">Mobile App Dev</a></li>
              <li><a href="#">Web Development</a></li>
              <li><a href="#">UI/UX Design</a></li>
              <li><a href="#">AI & ML</a></li>
              <li><a href="#">DevOps</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Hire Developers</h4>
            <ul>
              <li><a href="#">Hire React Devs</a></li>
              <li><a href="#">Hire Node.js Devs</a></li>
              <li><a href="#">Hire Flutter Devs</a></li>
              <li><a href="#">Hire Python Devs</a></li>
              <li><a href="#">Hire iOS Devs</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Insights</h4>
            <ul>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Case Studies</a></li>
              <li><a href="#">Whitepapers</a></li>
              <li><a href="#">Podcasts</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Rio Pixel Studio. All rights reserved.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: #111827; /* Dark slate */
          color: white;
          padding: 160px 0 40px;
        }

        /* Global Presence */
        .global-presence {
          margin-bottom: 80px;
          padding-bottom: 60px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .presence-title {
          font-size: 24px;
          font-weight: 700;
          color: white;
          margin-bottom: 32px;
          letter-spacing: -0.02em;
        }

        .clocks-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .time-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          padding: 24px;
          transition: var(--transition-med);
        }

        .time-card:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.15);
        }

        .city-name {
          font-size: 14px;
          color: rgba(255,255,255,0.5);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .local-time {
          font-size: 28px;
          font-weight: 800;
          color: white;
          font-variant-numeric: tabular-nums;
        }

        /* 5-Column Grid */
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 80px;
        }

        .logo-text { font-size: 24px; font-weight: 800; }
        .logo-dot { color: var(--primary-red); font-size: 24px; }

        .brand-tagline {
          color: rgba(255,255,255,0.6);
          font-size: 15px;
          margin-top: 16px;
          margin-bottom: 32px;
          max-width: 300px;
          line-height: 1.6;
        }

        .social-links {
          display: flex;
          gap: 12px;
          margin-bottom: 32px;
        }

        .social-links a {
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.05);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-med);
          color: white;
        }

        .social-links a:hover {
          background: var(--primary-red);
          transform: translateY(-4px);
        }

        .direct-contact {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(255,255,255,0.8);
          font-size: 15px;
          font-weight: 500;
        }

        .contact-item svg {
          color: var(--primary-red);
        }

        .footer h4 {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 24px;
          color: white;
        }

        .footer ul li { margin-bottom: 16px; }
        .footer ul li a { 
          color: rgba(255,255,255,0.5); 
          font-size: 15px; 
          font-weight: 500; 
        }
        
        .footer ul li a:hover { 
          color: white; 
        }

        .footer-bottom {
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: rgba(255,255,255,0.4);
          font-size: 14px;
        }

        .legal-links { display: flex; gap: 32px; }
        .legal-links a:hover { color: white; }

        @media (max-width: 1024px) {
          .clocks-grid { grid-template-columns: repeat(2, 1fr); }
          .footer-grid { grid-template-columns: repeat(3, 1fr); }
          .brand-col { grid-column: span 3; }
        }

        @media (max-width: 768px) {
          .clocks-grid { grid-template-columns: 1fr; }
          .footer-grid { grid-template-columns: 1fr; }
          .brand-col { grid-column: span 1; }
          .footer-bottom { flex-direction: column; gap: 16px; text-align: center; }
          .legal-links { flex-wrap: wrap; justify-content: center; gap: 16px; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
