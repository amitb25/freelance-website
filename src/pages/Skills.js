import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code,
  Smartphone,
  Server,
  Globe,
  ShoppingCart,
  CreditCard,
  GitBranch,
  ArrowRight
} from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const techCategories = [
    {
      icon: Code,
      title: 'Frontend',
      description: 'Modern frontend technologies for building responsive, interactive user interfaces.',
      technologies: [
        { name: 'React', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'HTML5', level: 95 },
        { name: 'CSS3 / Sass', level: 90 },
        { name: 'Next.js', level: 85 }
      ]
    },
    {
      icon: Smartphone,
      title: 'Mobile',
      description: 'Cross-platform and native mobile development technologies.',
      technologies: [
        { name: 'React Native', level: 90 },
        { name: 'Android (Kotlin)', level: 80 },
        { name: 'iOS (Swift)', level: 75 },
        { name: 'Flutter', level: 70 }
      ]
    },
    {
      icon: Server,
      title: 'Backend',
      description: 'Robust server-side technologies for scalable applications.',
      technologies: [
        { name: 'Laravel', level: 95 },
        { name: 'PHP', level: 90 },
        { name: 'Node.js', level: 80 },
        { name: 'MySQL', level: 90 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'MongoDB', level: 75 }
      ]
    },
    {
      icon: Globe,
      title: 'CMS',
      description: 'Content management systems for easy content updates.',
      technologies: [
        { name: 'WordPress', level: 95 },
        { name: 'Elementor', level: 90 },
        { name: 'ACF Pro', level: 85 },
        { name: 'Headless CMS', level: 80 }
      ]
    },
    {
      icon: ShoppingCart,
      title: 'eCommerce',
      description: 'Platforms and solutions for online stores.',
      technologies: [
        { name: 'Shopify', level: 90 },
        { name: 'WooCommerce', level: 95 },
        { name: 'Custom Laravel Store', level: 85 },
        { name: 'Magento', level: 70 }
      ]
    },
    {
      icon: CreditCard,
      title: 'Payments',
      description: 'Secure payment gateway integrations.',
      technologies: [
        { name: 'Razorpay', level: 95 },
        { name: 'Stripe', level: 90 },
        { name: 'PayPal', level: 90 },
        { name: 'PayU', level: 85 }
      ]
    },
    {
      icon: GitBranch,
      title: 'Tools & DevOps',
      description: 'Development tools and deployment technologies.',
      technologies: [
        { name: 'Git / GitHub', level: 95 },
        { name: 'REST APIs', level: 95 },
        { name: 'Docker', level: 80 },
        { name: 'AWS / DigitalOcean', level: 85 },
        { name: 'CI/CD', level: 80 },
        { name: 'Linux Server', level: 85 }
      ]
    }
  ];

  const allTechnologies = [
    'React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Sass',
    'React Native', 'Laravel', 'PHP', 'Node.js', 'Express', 'MySQL', 'PostgreSQL',
    'MongoDB', 'Redis', 'WordPress', 'Shopify', 'WooCommerce', 'Magento',
    'Stripe', 'Razorpay', 'PayPal', 'Git', 'GitHub', 'Docker', 'AWS', 'Figma'
  ];

  return (
    <div className="skills-page">
      {/* Hero Section */}
      <section className="page-hero skills-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="section-subtitle">Tech Stack</span>
            <h1>Technologies We Work With</h1>
            <p>
              We use modern, industry-standard technologies to build scalable, secure, and high-performance applications.
            </p>
          </div>
        </div>
      </section>

      {/* Tech Cloud Section */}
      <section className="section tech-cloud-section">
        <div className="container">
          <div className="tech-cloud">
            {allTechnologies.map((tech, index) => (
              <span
                key={index}
                className="tech-cloud-item"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Categories Section */}
      <section className="section tech-categories-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Our Expertise</span>
            <h2 className="section-title">Skills & Technologies</h2>
            <p className="section-description">
              Comprehensive expertise across the full development stack.
            </p>
          </div>
          <div className="tech-categories-grid">
            {techCategories.map((category, index) => (
              <div key={index} className="tech-category-card card">
                <div className="tech-category-header">
                  <div className="card-icon">
                    <category.icon size={24} />
                  </div>
                  <div>
                    <h3 className="card-title">{category.title}</h3>
                    <p className="tech-category-desc">{category.description}</p>
                  </div>
                </div>
                <div className="tech-skills-list">
                  {category.technologies.map((tech, idx) => (
                    <div key={idx} className="tech-skill-item">
                      <div className="tech-skill-header">
                        <span className="tech-skill-name">{tech.name}</span>
                        <span className="tech-skill-level">{tech.level}%</span>
                      </div>
                      <div className="tech-skill-bar">
                        <div
                          className="tech-skill-progress"
                          style={{ width: `${tech.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="skills-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Have a Project in Mind?</h2>
            <p>Let's discuss how our technical expertise can help bring your vision to life.</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Start a Conversation
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;
