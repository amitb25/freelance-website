import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code,
  Smartphone,
  ShoppingCart,
  Palette,
  Server,
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  Clock,
  PenTool,
  Film
} from 'lucide-react';
import './Home.css';

const Home = () => {
  const services = [
    {
      icon: Code,
      title: 'Website Development',
      description: 'Modern, responsive websites built with React, Next.js and cutting-edge technologies.',
      link: '/services'
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile apps for Android and iOS that users love.',
      link: '/mobile-apps'
    },
    {
      icon: ShoppingCart,
      title: 'eCommerce Solutions',
      description: 'Powerful online stores with Shopify, WooCommerce, or custom Laravel solutions.',
      link: '/ecommerce'
    },
    {
      icon: Server,
      title: 'Backend Development',
      description: 'Scalable backend systems and APIs built with Laravel and modern PHP.',
      link: '/services'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that enhance user experience and engagement.',
      link: '/services'
    },
    {
      icon: PenTool,
      title: 'Graphics Design',
      description: 'Eye-catching logos, banners, and marketing materials that elevate your brand.',
      link: '/services'
    },
    {
      icon: Film,
      title: 'Video Editing',
      description: 'Professional video editing for promotional content, reels, and YouTube videos.',
      link: '/services'
    }
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '30+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '24/7', label: 'Support Available' }
  ];

  const features = [
    'Clean, maintainable code',
    'Mobile-first responsive design',
    'SEO optimized solutions',
    'Fast loading performance',
    'Secure payment integration',
    'Scalable architecture'
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text animate-fade-in-up">
              <span className="hero-badge">
                <Award size={16} />
                Trusted by Startups & Businesses
              </span>
              <h1 className="hero-title">
                We build powerful <span className="text-gradient">websites</span>, <span className="text-gradient">mobile apps</span>, software & <span className="text-gradient">eCommerce</span> solutions.
              </h1>
              <p className="hero-description">
                Partner with our skilled team to bring your digital vision to life. We deliver innovative, high-quality solutions that help startups and businesses grow and succeed.
              </p>
              <div className="hero-actions">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  Get a Free Consultation
                  <ArrowRight size={20} />
                </Link>
                <Link to="/portfolio" className="btn btn-secondary btn-lg">
                  View Our Work
                </Link>
              </div>
              <div className="hero-features">
                {features.slice(0, 3).map((feature, index) => (
                  <div key={index} className="hero-feature">
                    <CheckCircle size={18} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-visual animate-fade-in">
              <div className="hero-card hero-card-1">
                <Code size={24} />
                <span>React</span>
              </div>
              <div className="hero-card hero-card-2">
                <Smartphone size={24} />
                <span>Mobile</span>
              </div>
              <div className="hero-card hero-card-3">
                <ShoppingCart size={24} />
                <span>eCommerce</span>
              </div>
              <div className="hero-shape hero-shape-1"></div>
              <div className="hero-shape hero-shape-2"></div>
              <div className="hero-shape hero-shape-3"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">What We Do</span>
            <h2 className="section-title">Our Services</h2>
            <p className="section-description">
              From concept to deployment, we provide end-to-end digital solutions tailored to your business needs.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <Link
                to={service.link}
                key={index}
                className="service-card card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-icon">
                  <service.icon size={28} />
                </div>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-description">{service.description}</p>
                <span className="service-link">
                  Learn More <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section why-us-section">
        <div className="container">
          <div className="why-us-grid">
            <div className="why-us-content">
              <span className="section-subtitle">Why Choose Us</span>
              <h2 className="section-title text-left">Building digital solutions that drive results</h2>
              <p className="why-us-description">
                We combine technical expertise with creative thinking to deliver solutions that not only look great but also perform exceptionally. Our collaborative approach ensures your vision becomes reality.
              </p>
              <ul className="why-us-features">
                {features.map((feature, index) => (
                  <li key={index}>
                    <CheckCircle size={20} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn btn-primary">
                Learn More About Us
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="why-us-visual">
              <div className="why-us-card">
                <div className="why-us-icon">
                  <Users size={32} />
                </div>
                <h4>Dedicated Team</h4>
                <p>Skilled developers and designers committed to your success</p>
              </div>
              <div className="why-us-card">
                <div className="why-us-icon">
                  <Clock size={32} />
                </div>
                <h4>On-Time Delivery</h4>
                <p>We respect deadlines and deliver projects on schedule</p>
              </div>
              <div className="why-us-card">
                <div className="why-us-icon">
                  <Award size={32} />
                </div>
                <h4>Quality Focused</h4>
                <p>High standards in every line of code we write</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to start your project?</h2>
            <p>Let's discuss how we can help bring your ideas to life.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get a Free Consultation
                <ArrowRight size={20} />
              </Link>
              <Link to="/portfolio" className="btn btn-outline btn-lg">
                View Our Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
