import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, ChevronDown, User, Users, Briefcase, Phone, MessageSquare, Target, Settings, Search, LayoutTemplate, Star, Activity, PlusCircle, Monitor, Smartphone, Globe } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { 
      name: 'About', 
      href: '#about',
      hasMegaMenu: true,
      megaMenu: {
        banner: {
          title: "Insights That\nPower\nInnovation",
          subtitle: "Discover insights, trends and stories that drive smarter innovation.",
          btnText: "Explore →",
          gradient: "linear-gradient(135deg, #e53e3e 0%, #7f1d1d 100%)"
        },
        items: [
          { icon: <Users size={20}/>, title: "Team", desc: "Ready to go an extra mile to deliver great software solutions." },
          { icon: <Settings size={20}/>, title: "How We Work", desc: "Get to know how can you work with us." },
          { icon: <Phone size={20}/>, title: "Contact", desc: "To discuss your idea and consult with our technology experts." },
          { icon: <Briefcase size={20}/>, title: "Careers", desc: "Explore current openings and apply to be a part of Rio Pixel Studio." }
        ]
      }
    },
    { 
      name: 'Focus', 
      href: '#focus',
      hasMegaMenu: true,
      megaMenu: {
        banner: {
          title: "Build your\nAgile Team",
          subtitle: "Create your own agile team by forming right set of resources skilled in specific streams.",
          btnText: "Contact Us",
          gradient: "linear-gradient(135deg, #dc2626 0%, #171717 100%)",
          bannerIcons: [<User size={16}/>, <User size={16}/>, <User size={16}/>]
        },
        items: [
          { icon: <Monitor size={20}/>, title: "Enterprise Applications", desc: "Empowering organizations with robust and scalable enterprise applications." },
          { icon: <BrainCircuit/>, title: "Artificial Intelligence", desc: "Harnessing the power of artificial intelligence to drive innovation." },
          { icon: <Smartphone size={20}/>, title: "Digital Commerce", desc: "Creating high performance and engaging digital commerce solutions." },
          { icon: <Settings size={20}/>, title: "Technology Integration", desc: "Seamlessly integrating technologies to build cohesive infrastructures." },
          { icon: <Activity size={20}/>, title: "Business Automation", desc: "Streamlining operations and boosting productivity with custom solutions." },
          { icon: <Search size={20}/>, title: "BI & Analytics", desc: "Turning data into actionable insights with our advanced BI service." }
        ]
      }
    },
    { name: 'AI', href: '#ai', hasMegaMenu: false },
    { 
      name: 'Industries', 
      href: '#industries',
      hasMegaMenu: true,
      isSimpleList: true,
      megaMenu: {
        banner: {
          stats: [
            { label: "Countries", value: "90+" },
            { label: "Since", value: "1998" },
            { label: "Projects", value: "7000+" },
            { label: "Clients", value: "3000+" }
          ],
          subtitle: "Our learning from variety of industries over more than two decades have helped us bring immediate impact.",
          btnText: "Contact Us",
          gradient: "linear-gradient(135deg, #ef4444 0%, #1f2937 100%)"
        },
        listItems: [
          { icon: <PlusCircle size={16}/>, title: "Healthcare" },
          { icon: <Globe size={16}/>, title: "Logistics" },
          { icon: <Search size={16}/>, title: "Education" },
          { icon: <Monitor size={16}/>, title: "Media & OTT" },
          { icon: <Target size={16}/>, title: "Travel" },
          { icon: <ShoppingCart size={16}/>, title: "Retail" },
          { icon: <Briefcase size={16}/>, title: "Construction" },
          { icon: <Activity size={16}/>, title: "Sports" },
          { icon: <LayoutTemplate size={16}/>, title: "Marketplace" },
          { icon: <Briefcase size={16}/>, title: "Legal" },
          { icon: <Activity size={16}/>, title: "Finance" },
          { icon: <MessageSquare size={16}/>, title: "Social Media" },
          { icon: <Star size={16}/>, title: "Insurance" },
          { icon: <Settings size={16}/>, title: "Manufacturing" },
          { icon: <RadioTower size={16}/>, title: "IT & Telecom" },
          { icon: <Star size={16}/>, title: "Beauty & Lifestyle" },
          { icon: <Globe size={16}/>, title: "On Demand" }
        ]
      }
    },
    { name: 'Services', href: '#services', hasMegaMenu: false },
    { name: 'Methodology', href: '#methodology', hasMegaMenu: false },
    { name: 'Work', href: '#work', hasMegaMenu: false },
  ];

  /* Helpers for icons not imported directly */
  function BrainCircuit() { return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.58 2.58 2.5 2.5 0 0 0 5.08 0 2.5 2.5 0 0 0 2.58-2.58 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 12 4.5Z"/><path d="M9.5 14.5 13 11"/><path d="M14.5 14.5 11 11"/></svg>; }
  function ShoppingCart() { return <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>; }
  function RadioTower() { return <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>; }

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            <img src="/Riopixel-Studio-Logo-for-web.webp" alt="Rio Pixel Studio" style={{ height: '95px', width: 'auto' }} />
          </div>

          <ul className="nav-links">
            {navLinks.map((link) => (
              <li 
                key={link.name} 
                className={`nav-item ${link.hasMegaMenu ? 'has-mega-menu' : ''}`}
                onMouseEnter={() => setHoveredNav(link.name)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <a href={link.href} className="nav-link">
                  {link.name}
                </a>
                
                {/* Mega Menu Dropdown */}
                {link.hasMegaMenu && (
                  <div className={`mega-menu ${hoveredNav === link.name ? 'active' : ''}`}>
                    <div className="mega-menu-content">
                      
                      {/* Left Banner */}
                      <div className="mega-banner" style={{ background: link.megaMenu.banner.gradient }}>
                        {link.megaMenu.banner.stats ? (
                          <div className="banner-stats">
                            <div className="stats-grid">
                              {link.megaMenu.banner.stats.map((stat, i) => (
                                <div key={i} className="stat-unit">
                                  <div className="stat-label">{stat.label}</div>
                                  <div className="stat-val">{stat.value}</div>
                                </div>
                              ))}
                            </div>
                            <p className="banner-desc">{link.megaMenu.banner.subtitle}</p>
                            <button className="banner-btn white-btn">{link.megaMenu.banner.btnText}</button>
                          </div>
                        ) : (
                          <>
                            {link.megaMenu.banner.bannerIcons && (
                              <div className="banner-icons">
                                {link.megaMenu.banner.bannerIcons.map((icon, i) => <span key={i} className="b-icon">{icon}</span>)}
                              </div>
                            )}
                            <h3 className="banner-title">{link.megaMenu.banner.title}</h3>
                            <p className="banner-desc">{link.megaMenu.banner.subtitle}</p>
                            <button className="banner-btn white-btn">{link.megaMenu.banner.btnText}</button>
                          </>
                        )}
                      </div>

                      {/* Right Content */}
                      <div className={`mega-details ${link.isSimpleList ? 'simple-list-layout' : 'grid-layout'}`}>
                        {link.isSimpleList ? (
                          <div className="simple-list-columns">
                            {link.megaMenu.listItems.map((item, i) => (
                              <a href="#" key={i} className="list-link">
                                {item.icon}
                                <span>{item.title}</span>
                              </a>
                            ))}
                          </div>
                        ) : (
                          <div className="details-grid">
                            {link.megaMenu.items.map((item, i) => (
                              <div key={i} className="detail-item">
                                <div className="detail-icon">{item.icon}</div>
                                <div className="detail-text">
                                  <h4>{item.title}</h4>
                                  <p>{item.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <motion.button 
              className="btn btn-primary contact-btn"
              initial={{ width: isScrolled ? 'auto' : 0, opacity: isScrolled ? 1 : 0 }}
              animate={{ width: isScrolled ? 'auto' : 0, opacity: isScrolled ? 1 : 0, paddingInline: isScrolled ? '24px' : '0px' }}
              transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
            >
              Contact Us
            </motion.button>
            <button className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu logic omitted for brevity, keeping existing styles + new mega menu styles */}
      
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 24px 40px;
          transition: var(--transition-med);
          display: flex;
          justify-content: center;
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          max-width: var(--container-max, 1400px);
          transition: var(--transition-med);
          border-radius: var(--radius-pill, 100px);
        }

        .navbar.scrolled {
          padding: 20px 40px;
        }

        .navbar.scrolled .nav-container {
          background: var(--white);
          padding: 12px 24px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
          max-width: 1200px;
        }

        .logo {
          font-weight: 800;
          font-size: 24px;
          color: var(--text-heading);
          letter-spacing: -0.5px;
          display: flex;
          align-items: center;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
          height: 100%;
        }

        .nav-item {
          position: relative;
          height: 100%;
          display: flex;
          align-items: center;
          padding: 20px 0; /* Extend hover area */
        }

        .nav-link {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-heading);
          transition: color 0.3s;
          padding: 8px 0;
        }
        
        .nav-item:hover .nav-link {
          color: var(--primary-red);
        }

        /* --- Mega Menu --- */
        .has-mega-menu {
          position: static; /* Let dropdown anchor to navbar */
        }

        .mega-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          width: 100%;
          max-width: 1000px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.1);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          pointer-events: none;
          overflow: hidden;
          border: 1px solid rgba(0,0,0,0.05);
        }

        .mega-menu.active {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
          pointer-events: auto;
        }

        .mega-menu-content {
          display: flex;
          min-height: 380px;
        }

        /* Banner Left Side */
        .mega-banner {
          width: 35%;
          padding: 40px;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .banner-title {
          font-size: 32px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 16px;
          white-space: pre-line;
          color: #ffffff;
        }

        .banner-desc {
          font-size: 14px;
          line-height: 1.6;
          opacity: 0.9;
          margin-bottom: 32px;
          color: #ffffff;
        }

        .white-btn {
          background: white;
          color: #dc2626;
          border: none;
          padding: 10px 24px;
          border-radius: 30px;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          align-self: flex-start;
          transition: var(--transition-smooth);
        }

        .white-btn:hover {
          background: #f8f8f8;
          transform: translateY(-2px);
        }

        .banner-icons {
          display: flex;
          gap: -10px;
          margin-bottom: 24px;
        }

        .b-icon {
          width: 32px;
          height: 32px;
          background: rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: -8px;
          border: 2px solid #dc2626;
        }
        .b-icon:first-child { margin-left: 0; }

        /* Banner Stats */
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 24px;
        }

        .stat-label {
          font-size: 12px;
          text-transform: uppercase;
          opacity: 0.8;
          font-weight: 600;
          letter-spacing: 1px;
          color: #ffffff;
        }

        .stat-val {
          font-size: 28px;
          font-weight: 800;
          color: #ffffff;
        }

        /* Right Content Area */
        .mega-details {
          width: 65%;
          padding: 40px;
          background: #ffffff;
        }

        .grid-layout .details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px 30px;
        }

        .detail-item {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          transition: transform 0.2s;
          cursor: pointer;
        }

        .detail-item:hover {
          transform: translateX(4px);
        }

        .detail-icon {
          color: #6b7280; /* Neutral gray outline icon */
        }
        
        .detail-item:hover .detail-icon {
          color: var(--primary-red);
        }

        .detail-text h4 {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-heading);
          margin-bottom: 6px;
        }

        .detail-text p {
          font-size: 13px;
          color: var(--text-body);
          line-height: 1.5;
        }

        /* Simple List Layout (Industries) */
        .simple-list-columns {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .list-link {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 15px;
          font-weight: 600;
          color: var(--text-heading);
          transition: all 0.2s;
        }

        .list-link svg {
          color: #9ca3af;
        }

        .list-link:hover {
          color: var(--primary-red);
        }
        
        .list-link:hover svg {
          color: var(--primary-red);
        }

        /* Nav Actions */
        .contact-btn {
          font-size: 14px;
          padding: 12px 24px;
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-heading);
        }

        @media (max-width: 1024px) {
          .nav-links { display: none; }
          .mobile-toggle { display: block; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
