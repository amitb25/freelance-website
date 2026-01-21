import React from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  Apple,
  Layers,
  Palette,
  Settings,
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
  RefreshCw
} from 'lucide-react';
import './MobileApps.css';

const MobileApps = () => {
  const services = [
    {
      icon: Smartphone,
      title: 'Android App Development',
      description: 'Native Android applications built with modern technologies and best practices. We create apps that are fast, reliable, and provide excellent user experience.',
      features: [
        'Native Android development',
        'Material Design UI',
        'Offline functionality',
        'Push notifications',
        'Google Play deployment',
        'Analytics integration'
      ]
    },
    {
      icon: Apple,
      title: 'iOS App Development',
      description: 'Beautiful iOS applications designed for iPhone and iPad. We follow Apple\'s Human Interface Guidelines to create intuitive and engaging experiences.',
      features: [
        'Native iOS development',
        'SwiftUI & UIKit',
        'Apple ecosystem integration',
        'App Store optimization',
        'TestFlight beta testing',
        'In-app purchases'
      ]
    },
    {
      icon: Layers,
      title: 'Cross-Platform Apps',
      description: 'Cost-effective cross-platform solutions using React Native. Build once, deploy everywhere - saving time and resources without compromising quality.',
      features: [
        'React Native development',
        'Shared codebase',
        'Native performance',
        'Hot reloading',
        'Code reusability',
        'Faster time to market'
      ]
    },
    {
      icon: Palette,
      title: 'App UI/UX Design',
      description: 'User-centered design that makes your app stand out. We create beautiful interfaces that are intuitive, accessible, and delightful to use.',
      features: [
        'User research',
        'Wireframing & prototyping',
        'Interactive mockups',
        'Design systems',
        'Usability testing',
        'Animation design'
      ]
    },
    {
      icon: Settings,
      title: 'App Maintenance & Updates',
      description: 'Keep your app running smoothly with our maintenance services. We provide regular updates, bug fixes, and performance optimizations.',
      features: [
        'Bug fixes & patches',
        'Performance monitoring',
        'OS compatibility updates',
        'Security updates',
        'Feature enhancements',
        'Technical support'
      ]
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Optimized apps that run smoothly on all devices'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Built with security best practices from the ground up'
    },
    {
      icon: RefreshCw,
      title: 'Scalable Architecture',
      description: 'Apps designed to grow with your business needs'
    },
    {
      icon: Palette,
      title: 'Beautiful Design',
      description: 'Stunning interfaces that users love to interact with'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We understand your requirements, target audience, and business goals.'
    },
    {
      step: '02',
      title: 'Design',
      description: 'Create wireframes, prototypes, and visual designs for your app.'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Build your app with clean code and best practices.'
    },
    {
      step: '04',
      title: 'Testing',
      description: 'Rigorous testing to ensure quality and performance.'
    },
    {
      step: '05',
      title: 'Launch',
      description: 'Deploy to app stores and support your launch.'
    },
    {
      step: '06',
      title: 'Support',
      description: 'Ongoing maintenance and updates to keep your app running.'
    }
  ];

  return (
    <div className="mobile-apps-page">
      {/* Hero Section */}
      <section className="page-hero mobile-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="section-subtitle">Mobile App Development</span>
            <h1>Transform Your Ideas into Powerful Mobile Apps</h1>
            <p>
              We create stunning mobile applications for Android and iOS that engage users and drive business growth.
            </p>
            <Link to="/contact" className="btn btn-primary btn-lg hero-cta">
              Start Your App Project
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section benefits-section">
        <div className="container">
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">
                  <benefit.icon size={28} />
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section mobile-services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">What We Offer</span>
            <h2 className="section-title">Mobile App Development Services</h2>
            <p className="section-description">
              Comprehensive mobile app development solutions tailored to your business needs.
            </p>
          </div>
          <div className="mobile-services-grid">
            {services.map((service, index) => (
              <div key={index} className="mobile-service-card card">
                <div className="card-icon">
                  <service.icon size={28} />
                </div>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-description">{service.description}</p>
                <ul className="service-feature-list">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <CheckCircle size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section process-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">How We Work</span>
            <h2 className="section-title">Our Development Process</h2>
            <p className="section-description">
              A proven process that delivers results consistently.
            </p>
          </div>
          <div className="process-grid">
            {process.map((item, index) => (
              <div key={index} className="process-card">
                <span className="process-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mobile-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Build Your Mobile App?</h2>
            <p>Let's discuss your app idea and create something amazing together.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get a Free Consultation
                <ArrowRight size={20} />
              </Link>
              <Link to="/portfolio" className="btn btn-outline btn-lg">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MobileApps;
