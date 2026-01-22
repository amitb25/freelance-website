import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code,
  Smartphone,
  ShoppingCart,
  Palette,
  Server,
  Headphones,
  Globe,
  Database,
  Layout,
  ArrowRight,
  CheckCircle,
  PenTool,
  Film
} from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Website Development',
      subtitle: 'React / Next.js',
      description: 'We build modern, fast, and responsive websites using React and Next.js. From landing pages to complex web applications, we deliver solutions that engage users and drive conversions.',
      features: [
        'Single Page Applications (SPA)',
        'Server-side rendering (SSR)',
        'Progressive Web Apps (PWA)',
        'API integrations',
        'Performance optimization',
        'SEO-friendly architecture'
      ],
      technologies: ['React', 'Next.js', 'JavaScript', 'TypeScript'],
      link: '/contact'
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      subtitle: 'Android & iOS',
      description: 'Create powerful mobile experiences with our Android and iOS app development services. We build native and cross-platform apps that users love.',
      features: [
        'Native Android apps',
        'Native iOS apps',
        'Cross-platform development',
        'App UI/UX design',
        'Push notifications',
        'App store deployment'
      ],
      technologies: ['React Native', 'Android', 'iOS', 'Flutter'],
      link: '/mobile-apps'
    },
    {
      icon: Server,
      title: 'Backend Development',
      subtitle: 'Laravel / PHP',
      description: 'Robust and scalable backend solutions built with Laravel and PHP. We create secure APIs, database architectures, and server-side logic that powers your applications.',
      features: [
        'RESTful API development',
        'Database design & optimization',
        'Authentication & authorization',
        'Third-party integrations',
        'Cloud deployment',
        'Performance tuning'
      ],
      technologies: ['Laravel', 'PHP', 'MySQL', 'PostgreSQL'],
      link: '/contact'
    },
    {
      icon: Globe,
      title: 'CMS Development',
      subtitle: 'WordPress',
      description: 'Custom WordPress solutions tailored to your needs. From themes to plugins, we build content management systems that are easy to use and powerful.',
      features: [
        'Custom theme development',
        'Plugin development',
        'WooCommerce integration',
        'Performance optimization',
        'Security hardening',
        'Migration services'
      ],
      technologies: ['WordPress', 'PHP', 'MySQL', 'WooCommerce'],
      link: '/contact'
    },
    {
      icon: ShoppingCart,
      title: 'eCommerce Development',
      subtitle: 'Shopify / WooCommerce / Custom',
      description: 'Launch your online store with our eCommerce solutions. We build feature-rich stores using Shopify, WooCommerce, or custom Laravel-based platforms.',
      features: [
        'Custom store design',
        'Payment gateway integration',
        'Inventory management',
        'Order processing',
        'Multi-vendor support',
        'Analytics & reporting'
      ],
      technologies: ['Shopify', 'WooCommerce', 'Laravel', 'Stripe'],
      link: '/ecommerce'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      subtitle: 'User-Centered Design',
      description: 'Beautiful, intuitive designs that enhance user experience. We create interfaces that are not only visually appealing but also functional and user-friendly.',
      features: [
        'User research & analysis',
        'Wireframing & prototyping',
        'Visual design',
        'Responsive design',
        'Design systems',
        'Usability testing'
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
      link: '/contact'
    },
    {
      icon: PenTool,
      title: 'Graphics Design',
      subtitle: 'Creative Visual Solutions',
      description: 'Eye-catching graphics that communicate your brand message effectively. From logos to marketing materials, we create designs that leave a lasting impression.',
      features: [
        'Logo & brand identity',
        'Social media graphics',
        'Marketing materials',
        'Banners & advertisements',
        'Infographics',
        'Print design'
      ],
      technologies: ['Photoshop', 'Illustrator', 'Canva', 'CorelDRAW'],
      link: '/contact'
    },
    {
      icon: Film,
      title: 'Video Editing',
      subtitle: 'Professional Video Production',
      description: 'Transform your raw footage into compelling stories. We provide professional video editing services for promotional videos, social media content, and more.',
      features: [
        'Promotional videos',
        'Social media reels',
        'YouTube video editing',
        'Motion graphics',
        'Color grading',
        'Audio mixing & sync'
      ],
      technologies: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Final Cut'],
      link: '/contact'
    },
    {
      icon: Database,
      title: 'Database Design',
      subtitle: 'MySQL / PostgreSQL / MongoDB',
      description: 'Efficient database architectures that scale with your business. We design and optimize databases for performance, security, and reliability.',
      features: [
        'Schema design',
        'Query optimization',
        'Data migration',
        'Backup strategies',
        'Replication setup',
        'Performance monitoring'
      ],
      technologies: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
      link: '/contact'
    },
    {
      icon: Headphones,
      title: 'Maintenance & Support',
      subtitle: 'Ongoing Care',
      description: 'Keep your digital products running smoothly with our maintenance and support services. We provide regular updates, security patches, and performance optimization.',
      features: [
        'Bug fixes & updates',
        'Security monitoring',
        'Performance optimization',
        'Backup management',
        'Technical support',
        'Feature enhancements'
      ],
      technologies: ['24/7 Support', 'Monitoring', 'Updates', 'Security'],
      link: '/contact'
    }
  ];

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="section-subtitle">Our Services</span>
            <h1>Complete Digital Solutions for Your Business</h1>
            <p>
              From concept to deployment, we provide comprehensive development services that help businesses succeed in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section">
        <div className="container">
          <div className="services-list">
            {services.map((service, index) => (
              <div
                key={index}
                className={`service-detail ${index % 2 !== 0 ? 'reverse' : ''}`}
              >
                <div className="service-info">
                  <div className="service-icon-wrapper">
                    <service.icon size={32} />
                  </div>
                  <span className="service-subtitle">{service.subtitle}</span>
                  <h2 className="service-title">{service.title}</h2>
                  <p className="service-description">{service.description}</p>
                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx}>
                        <CheckCircle size={18} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={service.link} className="btn btn-primary">
                    Get Started
                    <ArrowRight size={18} />
                  </Link>
                </div>
                <div className="service-visual">
                  <div className="service-card">
                    <div className="service-card-header">
                      <Layout size={20} />
                      <span>Technologies</span>
                    </div>
                    <div className="tech-tags">
                      {service.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's discuss how we can help transform your ideas into reality.</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Get a Free Consultation
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
