import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Mail,
  Linkedin,
  Github,
  Code,
  PenTool,
  Briefcase,
  Globe,
  Calendar,
  Award,
  CheckCircle
} from 'lucide-react';
import './TeamPortfolio.css';

const TeamPortfolio = () => {
  const { memberId } = useParams();

  const teamData = {
    'amit-balapure': {
      name: 'Amit Balapure',
      role: 'Lead Developer',
      icon: Code,
      image: '/team/amit-balapure.jpg',
      bio: 'Full-stack developer with expertise in building scalable web applications. Passionate about clean code, performance optimization, and creating seamless user experiences using modern technologies.',
      skills: ['React', 'Next.js', 'Node.js', 'Laravel', 'PHP', 'MySQL', 'MongoDB', 'AWS', 'Docker', 'Git'],
      experience: '5+ Years',
      projectsCompleted: '40+',
      email: 'amit@bluematrixsolutions.com',
      linkedin: 'https://linkedin.com/in/amit-balapure',
      github: 'https://github.com/amit-balapure',
      projects: [
        {
          title: 'E-Commerce Platform',
          description: 'Built a complete e-commerce solution with React and Laravel, featuring payment integration, inventory management, and admin dashboard.',
          technologies: ['React', 'Laravel', 'MySQL', 'Stripe'],
          image: '/portfolio/ecommerce.jpg'
        },
        {
          title: 'Healthcare Management System',
          description: 'Developed a comprehensive healthcare platform for appointment booking, patient records, and telemedicine features.',
          technologies: ['Next.js', 'Node.js', 'MongoDB', 'WebRTC'],
          image: '/portfolio/healthcare.jpg'
        },
        {
          title: 'Real Estate Listing Portal',
          description: 'Created a property listing website with advanced search, map integration, and virtual tour capabilities.',
          technologies: ['React', 'Node.js', 'PostgreSQL', 'Google Maps API'],
          image: '/portfolio/realestate.jpg'
        }
      ]
    },
    'gajala-anjum': {
      name: 'Gajala Anjum Ahemad',
      role: 'Business Development Manager',
      icon: Briefcase,
      image: '/team/gajala-anjum.jpg',
      bio: 'Strategic business leader with expertise in client relations, project management, and driving business growth. Dedicated to building long-term partnerships and delivering exceptional results.',
      skills: ['Business Strategy', 'Client Relations', 'Project Management', 'Sales', 'Marketing', 'Team Leadership', 'Negotiation', 'CRM', 'Agile Methodology', 'Communication'],
      experience: '4+ Years',
      projectsCompleted: '50+',
      email: 'gajala@bluematrixsolutions.com',
      linkedin: 'https://linkedin.com/in/gajala-anjum',
      projects: [
        {
          title: 'Enterprise Client Acquisition',
          description: 'Successfully onboarded 15+ enterprise clients, resulting in significant revenue growth.',
          technologies: ['Sales Strategy', 'CRM', 'Negotiation'],
          image: '/portfolio/enterprise.jpg'
        },
        {
          title: 'Project Delivery Excellence',
          description: 'Managed 30+ projects with 98% on-time delivery rate and 100% client satisfaction.',
          technologies: ['Project Management', 'Agile', 'Communication'],
          image: '/portfolio/projectmgmt.jpg'
        },
        {
          title: 'Strategic Partnerships',
          description: 'Established partnerships with leading technology providers, expanding service offerings.',
          technologies: ['Business Development', 'Partnerships', 'Strategy'],
          image: '/portfolio/partnerships.jpg'
        }
      ]
    },
    'shafaat-khan': {
      name: 'Shafaat Khan',
      role: 'WordPress & Shopify Developer',
      icon: Globe,
      image: '/team/shafaat-khan.jpg',
      bio: 'Expert in building custom WordPress themes, plugins and Shopify stores. Specialized in creating high-converting e-commerce experiences and CMS solutions for businesses of all sizes.',
      skills: ['WordPress', 'Shopify', 'WooCommerce', 'PHP', 'Liquid', 'CSS', 'JavaScript', 'Theme Development', 'Plugin Development', 'SEO'],
      experience: '4+ Years',
      projectsCompleted: '60+',
      email: 'shafaat@bluematrixsolutions.com',
      linkedin: 'https://linkedin.com/in/shafaat-khan',
      github: 'https://github.com/shafaat-khan',
      projects: [
        {
          title: 'Fashion E-Commerce Store',
          description: 'Built a complete Shopify store for a fashion brand with custom theme, product filters, and seamless checkout.',
          technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
          image: '/portfolio/fashion-store.jpg'
        },
        {
          title: 'Business Directory Website',
          description: 'Developed a WordPress-based business directory with custom search, listing management, and membership features.',
          technologies: ['WordPress', 'PHP', 'MySQL', 'ACF'],
          image: '/portfolio/directory.jpg'
        },
        {
          title: 'Multi-Vendor Marketplace',
          description: 'Created a WooCommerce multi-vendor marketplace with vendor dashboards and commission management.',
          technologies: ['WordPress', 'WooCommerce', 'PHP', 'Dokan'],
          image: '/portfolio/marketplace.jpg'
        }
      ]
    },
    'chaitanya-thakre': {
      name: 'Chaitanya Thakre',
      role: 'Graphics & Video Editor',
      icon: PenTool,
      image: '/team/chaitanya-thakre.jpg',
      bio: 'Creative professional with expertise in both graphic design and video editing. Passionate about visual storytelling, creating stunning brand identities, and producing engaging video content for social media.',
      skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Premiere Pro', 'After Effects', 'Figma', 'Motion Graphics', 'Color Grading', 'Brand Identity', 'Social Media Graphics', 'Video Production'],
      experience: '3+ Years',
      projectsCompleted: '100+',
      email: 'chaitanya@bluematrixsolutions.com',
      linkedin: 'https://linkedin.com/in/chaitanya-thakre',
      behance: 'https://behance.net/chaitanya-thakre',
      projects: [
        {
          title: 'Tech Startup Branding',
          description: 'Complete brand identity design including logo, color palette, typography, and brand guidelines for a tech startup.',
          technologies: ['Illustrator', 'Photoshop', 'Figma'],
          image: '/portfolio/branding1.jpg'
        },
        {
          title: 'Brand Promotional Video',
          description: 'Created a cinematic promotional video for a brand launch with motion graphics and professional voice-over.',
          technologies: ['Premiere Pro', 'After Effects', 'Audition'],
          image: '/portfolio/promo1.jpg'
        },
        {
          title: 'Social Media Content Package',
          description: 'Designed graphics and produced video reels for a social media marketing campaign across multiple platforms.',
          technologies: ['Photoshop', 'Premiere Pro', 'After Effects'],
          image: '/portfolio/socialmedia.jpg'
        }
      ]
    }
  };

  const member = teamData[memberId];

  if (!member) {
    return (
      <div className="team-portfolio-page">
        <div className="container">
          <div className="not-found">
            <h1>Team Member Not Found</h1>
            <p>The team member you're looking for doesn't exist.</p>
            <Link to="/about" className="btn btn-primary">
              <ArrowLeft size={18} />
              Back to About
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const IconComponent = member.icon;

  return (
    <div className="team-portfolio-page">
      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="container">
          <Link to="/about" className="back-link">
            <ArrowLeft size={20} />
            Back to Team
          </Link>
          <div className="portfolio-hero-content">
            <div className="portfolio-hero-image">
              <div className="portfolio-image-placeholder">
                <IconComponent size={80} />
              </div>
              {/* <img src={member.image} alt={member.name} /> */}
            </div>
            <div className="portfolio-hero-info">
              <span className="portfolio-role">{member.role}</span>
              <h1>{member.name}</h1>
              <p className="portfolio-bio">{member.bio}</p>
              <div className="portfolio-stats">
                <div className="portfolio-stat">
                  <Calendar size={20} />
                  <div>
                    <span className="stat-value">{member.experience}</span>
                    <span className="stat-label">Experience</span>
                  </div>
                </div>
                <div className="portfolio-stat">
                  <Award size={20} />
                  <div>
                    <span className="stat-value">{member.projectsCompleted}</span>
                    <span className="stat-label">Projects</span>
                  </div>
                </div>
              </div>
              <div className="portfolio-social">
                <a href={`mailto:${member.email}`} className="social-link">
                  <Mail size={20} />
                </a>
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                    <Linkedin size={20} />
                  </a>
                )}
                {member.github && (
                  <a href={member.github} target="_blank" rel="noopener noreferrer" className="social-link">
                    <Github size={20} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section portfolio-skills-section">
        <div className="container">
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="portfolio-skills">
            {member.skills.map((skill, index) => (
              <span key={index} className="portfolio-skill-tag">
                <CheckCircle size={14} />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section portfolio-projects-section">
        <div className="container">
          <h2 className="section-title">Featured Work</h2>
          <div className="portfolio-projects-grid">
            {member.projects.map((project, index) => (
              <div key={index} className="portfolio-project-card">
                <div className="project-image">
                  <div className="project-image-placeholder">
                    <IconComponent size={40} />
                  </div>
                  {/* <img src={project.image} alt={project.title} /> */}
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="project-tech-tag">{tech}</span>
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
            <h2>Want to work with {member.name.split(' ')[0]}?</h2>
            <p>Get in touch to discuss your project requirements.</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Contact Us
              <ExternalLink size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamPortfolio;
