import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Target,
  Heart,
  Award,
  CheckCircle,
  MessageSquare,
  Lightbulb,
  Rocket,
  ArrowRight,
  ExternalLink,
  Code,
  PenTool,
  Briefcase,
  Globe
} from 'lucide-react';
import './About.css';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passion for Quality',
      description: 'We pour our heart into every project, ensuring top-notch quality in everything we deliver.'
    },
    {
      icon: Users,
      title: 'Client-First Approach',
      description: 'Your success is our priority. We work collaboratively to understand and exceed your expectations.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Driven',
      description: 'We stay ahead of the curve, embracing new technologies and creative solutions.'
    },
    {
      icon: MessageSquare,
      title: 'Clear Communication',
      description: 'Transparent and regular communication throughout the project lifecycle.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We start by understanding your business, goals, and requirements through detailed discussions and research.'
    },
    {
      step: '02',
      title: 'Design & Prototype',
      description: 'Our designers create wireframes and visual designs, ensuring the solution aligns with your brand and user needs.'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Our developers bring the designs to life using clean, efficient code and best practices.'
    },
    {
      step: '04',
      title: 'Testing & QA',
      description: 'Rigorous testing ensures your product is bug-free, secure, and performs optimally across all devices.'
    },
    {
      step: '05',
      title: 'Launch & Deploy',
      description: 'We handle the deployment process, ensuring a smooth launch of your product.'
    },
    {
      step: '06',
      title: 'Support & Maintenance',
      description: 'Post-launch support and maintenance to keep your product running smoothly and up-to-date.'
    }
  ];

  const stats = [
    { number: '50+', label: 'Projects Delivered' },
    { number: '30+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '98%', label: 'Client Satisfaction' }
  ];

  const team = [
    
    {
      id: 'gajala-anjum',
      name: 'Gajala Anjum Ahemad',
      role: 'Business Development Manager',
      icon: Briefcase,
      image: '/team/gajala-anjum.jpg',
      description: 'Strategic thinker driving business growth and building lasting client relationships.',
      skills: ['Sales Strategy', 'Client Relations', 'Project Management', 'Marketing'],
      portfolioLink: '/team/gajala-anjum'
    },
    {
      id: 'amit-balapure',
      name: 'Amit Balapure',
      role: 'Lead Developer',
      icon: Code,
      image: '/team/amit-balapure.jpg',
      description: 'Full-stack developer with expertise in React, Node.js, PHP (Laravel) and cloud technologies.',
      skills: ['React', 'Node.js', 'Laravel', 'AWS'],
      portfolioLink: '/team/amit-balapure'
    },
    {
      id: 'shafaat-khan',
      name: 'Shafaat Khan',
      role: 'WordPress & Shopify Developer',
      icon: Globe,
      image: '/team/shafaat-khan.jpg',
      description: 'Expert in building custom WordPress themes, plugins and Shopify stores for businesses.',
      skills: ['WordPress', 'Shopify', 'WooCommerce', 'PHP'],
      portfolioLink: '/team/shafaat-khan'
    },
    {
      id: 'chaitanya-thakre',
      name: 'Chaitanya Thakre',
      role: 'Graphics & Video Editor',
      icon: PenTool,
      image: '/team/chaitanya-thakre.jpg',
      description: 'Creative professional crafting stunning graphics and engaging video content for brands.',
      skills: ['Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects'],
      portfolioLink: '/team/chaitanya-thakre'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="page-hero about-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="section-subtitle">About Us</span>
            <h1>Building Digital Solutions That Matter</h1>
            <p>
              We're a passionate team of developers and designers dedicated to helping businesses succeed in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="section who-we-are-section">
        <div className="container">
          <div className="who-we-are-grid">
            <div className="who-we-are-content">
              <span className="section-subtitle">Who We Are</span>
              <h2>Your Partner in Digital Success</h2>
              <p>
                <strong>Bluematrixsolutions</strong> is a team of skilled developers, designers, and digital strategists who are passionate about creating exceptional digital experiences.
              </p>
              <p>
                Founded with a mission to help startups and small businesses thrive in the digital landscape, we combine technical expertise with creative thinking to deliver solutions that not only look great but also drive real business results.
              </p>
              <p>
                We believe in building long-term partnerships with our clients, understanding their unique challenges, and providing tailored solutions that help them achieve their goals. Whether it's a stunning website, a powerful mobile app, or a feature-rich eCommerce store, we're here to make it happen.
              </p>
              <div className="about-features">
                <div className="about-feature">
                  <CheckCircle size={20} />
                  <span>Dedicated project managers</span>
                </div>
                <div className="about-feature">
                  <CheckCircle size={20} />
                  <span>Transparent communication</span>
                </div>
                <div className="about-feature">
                  <CheckCircle size={20} />
                  <span>On-time delivery</span>
                </div>
                <div className="about-feature">
                  <CheckCircle size={20} />
                  <span>Post-launch support</span>
                </div>
              </div>
            </div>
            <div className="who-we-are-visual">
              <div className="visual-card">
                <Target size={48} />
                <h4>Our Mission</h4>
                <p>To empower businesses with innovative digital solutions that drive growth and success.</p>
              </div>
              <div className="visual-card">
                <Rocket size={48} />
                <h4>Our Vision</h4>
                <p>To be the trusted technology partner for businesses looking to make their mark in the digital world.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats-section">
        <div className="container">
          <div className="about-stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="about-stat-item">
                <span className="about-stat-number">{stat.number}</span>
                <span className="about-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Our Team</span>
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-description">
              A talented team of developers, designers, and creative professionals dedicated to bringing your vision to life.
            </p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image-wrapper">
                  <div className="team-image-placeholder">
                    <member.icon size={48} />
                  </div>
                  {/* Replace with actual image when available */}
                  {/* <img src={member.image} alt={member.name} className="team-image" /> */}
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p className="team-description">{member.description}</p>
                  <div className="team-skills">
                    {member.skills.map((skill, idx) => (
                      <span key={idx} className="team-skill-tag">{skill}</span>
                    ))}
                  </div>
                  <Link to={member.portfolioLink} className="team-portfolio-link">
                    View Portfolio
                    <ExternalLink size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Our Values</span>
            <h2 className="section-title">What Drives Us</h2>
            <p className="section-description">
              Our core values guide everything we do and how we work with our clients.
            </p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card card">
                <div className="card-icon">
                  <value.icon size={28} />
                </div>
                <h3 className="card-title">{value.title}</h3>
                <p className="card-description">{value.description}</p>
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
              A proven, transparent process that ensures successful project delivery.
            </p>
          </div>
          <div className="about-process-grid">
            {process.map((item, index) => (
              <div key={index} className="about-process-card">
                <div className="process-step-number">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <Award size={48} />
            <h2>Ready to Work Together?</h2>
            <p>Let's discuss how we can help bring your digital vision to life.</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Get in Touch
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
