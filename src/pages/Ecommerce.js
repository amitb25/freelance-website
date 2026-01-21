import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Package,
  CreditCard,
  Percent,
  ClipboardList,
  Shield,
  Search,
  TrendingUp,
  Truck,
  BarChart,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import './Ecommerce.css';

const Ecommerce = () => {
  const features = [
    {
      icon: Package,
      title: 'Product & Category Management',
      description: 'Easy-to-use admin panel to manage products, categories, variants, and inventory with bulk upload support.'
    },
    {
      icon: ShoppingCart,
      title: 'Cart & Checkout System',
      description: 'Seamless shopping cart experience with guest checkout, saved carts, and one-click ordering.'
    },
    {
      icon: Percent,
      title: 'Coupon & Discount System',
      description: 'Flexible promotional tools including percentage discounts, fixed amounts, free shipping, and BOGO offers.'
    },
    {
      icon: ClipboardList,
      title: 'Inventory & Order Management',
      description: 'Real-time inventory tracking, low stock alerts, and comprehensive order management dashboard.'
    },
    {
      icon: Shield,
      title: 'Secure Payment Integration',
      description: 'PCI-compliant payment processing with Razorpay, Stripe, PayPal, and other major gateways.'
    },
    {
      icon: Search,
      title: 'SEO-Friendly Product Pages',
      description: 'Optimized product pages with schema markup, meta tags, and clean URLs for better search rankings.'
    },
    {
      icon: Truck,
      title: 'Shipping & Delivery',
      description: 'Multi-carrier shipping integration, real-time rates, tracking, and delivery management.'
    },
    {
      icon: BarChart,
      title: 'Analytics & Reports',
      description: 'Comprehensive sales reports, customer insights, and conversion analytics to grow your business.'
    }
  ];

  const platforms = [
    {
      name: 'Shopify',
      description: 'Perfect for businesses wanting a hosted, easy-to-manage solution with extensive app ecosystem.',
      features: ['Hosted solution', 'App marketplace', 'Built-in payments', 'Easy setup'],
      best: 'Small to medium businesses'
    },
    {
      name: 'WooCommerce',
      description: 'Ideal for WordPress users wanting full control and flexibility with thousands of plugins.',
      features: ['WordPress integration', 'Highly customizable', 'Large plugin library', 'Full ownership'],
      best: 'WordPress users & SMBs'
    },
    {
      name: 'Custom Laravel Store',
      description: 'Tailored solution for complex requirements, unique business logic, and complete ownership.',
      features: ['Fully customized', 'Scalable architecture', 'Complete ownership', 'Unique features'],
      best: 'Enterprise & unique needs'
    }
  ];

  const benefits = [
    'Mobile-responsive design',
    'Multi-currency support',
    'Customer accounts & wishlists',
    'Product reviews & ratings',
    'Email notifications',
    'Social media integration',
    'Multiple payment options',
    'Advanced search & filters',
    'Abandoned cart recovery',
    'Multi-language support'
  ];

  return (
    <div className="ecommerce-page">
      {/* Hero Section */}
      <section className="page-hero ecommerce-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="section-subtitle">eCommerce Development</span>
            <h1>Build Your Online Store & Grow Your Business</h1>
            <p>
              Launch a powerful eCommerce store with Shopify, WooCommerce, or a custom Laravel solution tailored to your business needs.
            </p>
            <Link to="/contact" className="btn btn-primary btn-lg hero-cta">
              Start Your Store
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section ecommerce-features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Features</span>
            <h2 className="section-title">Everything You Need to Sell Online</h2>
            <p className="section-description">
              Our eCommerce solutions come packed with features to help you manage and grow your online business.
            </p>
          </div>
          <div className="ecommerce-features-grid">
            {features.map((feature, index) => (
              <div key={index} className="ecommerce-feature-card card">
                <div className="card-icon">
                  <feature.icon size={24} />
                </div>
                <h3 className="card-title">{feature.title}</h3>
                <p className="card-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="section platforms-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Platforms</span>
            <h2 className="section-title">Choose Your Platform</h2>
            <p className="section-description">
              We work with leading eCommerce platforms to match your business requirements.
            </p>
          </div>
          <div className="platforms-grid">
            {platforms.map((platform, index) => (
              <div key={index} className="platform-card">
                <h3 className="platform-name">{platform.name}</h3>
                <p className="platform-description">{platform.description}</p>
                <ul className="platform-features">
                  {platform.features.map((feature, idx) => (
                    <li key={idx}>
                      <CheckCircle size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="platform-best">
                  <span className="best-label">Best for:</span>
                  <span className="best-value">{platform.best}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section benefits-list-section">
        <div className="container">
          <div className="benefits-list-grid">
            <div className="benefits-list-content">
              <span className="section-subtitle">More Features</span>
              <h2>Additional Capabilities</h2>
              <p>
                Beyond the core features, our eCommerce solutions include everything needed for a successful online store.
              </p>
              <ul className="benefits-list">
                {benefits.map((benefit, index) => (
                  <li key={index}>
                    <CheckCircle size={18} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="benefits-list-visual">
              <div className="benefits-visual-card">
                <TrendingUp size={48} />
                <h4>Grow Your Sales</h4>
                <p>Our eCommerce solutions are designed to maximize conversions and help you scale your business.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Gateways */}
      <section className="section payment-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Payment Integration</span>
            <h2 className="section-title">Secure Payment Gateways</h2>
            <p className="section-description">
              Accept payments globally with our secure payment gateway integrations.
            </p>
          </div>
          <div className="payment-grid">
            <div className="payment-card">
              <CreditCard size={32} />
              <span>Razorpay</span>
            </div>
            <div className="payment-card">
              <CreditCard size={32} />
              <span>Stripe</span>
            </div>
            <div className="payment-card">
              <CreditCard size={32} />
              <span>PayPal</span>
            </div>
            <div className="payment-card">
              <CreditCard size={32} />
              <span>PayU</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="ecommerce-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Launch Your Online Store?</h2>
            <p>Let's discuss your eCommerce requirements and build the perfect store for your business.</p>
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

export default Ecommerce;
