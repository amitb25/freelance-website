import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight } from 'lucide-react';
import './Portfolio.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'website', label: 'Websites' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'ecommerce', label: 'eCommerce' }
  ];

  const projects = [
    {
      id: 1,
      title: 'TechStart SaaS Platform',
      category: 'website',
      description: 'A modern SaaS dashboard application built with React and Node.js for managing startup operations.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      link: '#'
    },
    {
      id: 2,
      title: 'FoodieApp - Food Delivery',
      category: 'mobile',
      description: 'Cross-platform food delivery app with real-time tracking, payments, and restaurant management.',
      technologies: ['React Native', 'Firebase', 'Stripe', 'Google Maps'],
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop',
      link: '#'
    },
    {
      id: 3,
      title: 'StyleHub Fashion Store',
      category: 'ecommerce',
      description: 'Premium fashion eCommerce store with advanced filtering, wishlist, and multi-currency support.',
      technologies: ['Shopify', 'Liquid', 'JavaScript', 'Custom Theme'],
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
      link: '#'
    },
    {
      id: 4,
      title: 'HealthTrack Fitness App',
      category: 'mobile',
      description: 'iOS and Android fitness tracking app with workout plans, progress tracking, and social features.',
      technologies: ['React Native', 'Redux', 'HealthKit', 'Google Fit'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
      link: '#'
    },
    {
      id: 5,
      title: 'GreenLeaf Organic Store',
      category: 'ecommerce',
      description: 'WooCommerce-based organic products store with subscription boxes and local delivery.',
      technologies: ['WordPress', 'WooCommerce', 'PHP', 'Custom Plugin'],
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop',
      link: '#'
    },
    {
      id: 6,
      title: 'CloudSync Business Portal',
      category: 'website',
      description: 'Enterprise web application for team collaboration, document management, and workflow automation.',
      technologies: ['React', 'Laravel', 'PostgreSQL', 'AWS'],
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop',
      link: '#'
    },
    {
      id: 7,
      title: 'BookNest Reading App',
      category: 'mobile',
      description: 'E-book reading app with offline support, bookmarks, highlights, and reading statistics.',
      technologies: ['React Native', 'SQLite', 'PDF.js', 'EPUB'],
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop',
      link: '#'
    },
    {
      id: 8,
      title: 'LuxuryWatches Premium Store',
      category: 'ecommerce',
      description: 'Custom Laravel eCommerce for luxury watches with authentication, EMI options, and AR preview.',
      technologies: ['Laravel', 'Vue.js', 'MySQL', 'Razorpay'],
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop',
      link: '#'
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="portfolio-page">
      {/* Hero Section */}
      <section className="page-hero portfolio-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="section-subtitle">Our Work</span>
            <h1>Portfolio</h1>
            <p>
              Explore our recent projects across web development, mobile apps, and eCommerce solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section portfolio-section">
        <div className="container">
          {/* Filters */}
          <div className="portfolio-filters">
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="portfolio-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="portfolio-card">
                <div className="portfolio-image">
                  <img src={project.image} alt={project.title} />
                  <div className="portfolio-overlay">
                    <a href={project.link} className="portfolio-link" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={20} />
                      View Project
                    </a>
                  </div>
                </div>
                <div className="portfolio-content">
                  <span className="portfolio-category">{project.category}</span>
                  <h3 className="portfolio-title">{project.title}</h3>
                  <p className="portfolio-description">{project.description}</p>
                  <div className="portfolio-tech">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="portfolio-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Have a Project in Mind?</h2>
            <p>Let's work together to create something amazing.</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Start a Project
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
