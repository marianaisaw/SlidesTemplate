import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaCandyCane, FaChartLine, FaShieldAlt, FaDollarSign, FaExclamationTriangle, FaUserFriends, FaBullseye, FaCogs, FaCheckCircle, FaHandshake, FaClock } from 'react-icons/fa';
import './App.css';

const slides = [
  {
    id: 0,
    title: "Motivation",
    icon: <FaCandyCane />,
    content: {
      subtitle: "Why Girly Pop?",
      description: "We're revolutionizing the lollipop industry by creating unique, high-quality treats that bring joy and nostalgia to people of all ages. Our mission is to make every moment sweeter.",
      highlights: [
        "Premium quality ingredients",
        "Unique flavor combinations",
        "Sustainable packaging",
        "Made with love and care"
      ]
    }
  },
  {
    id: 1,
    title: "Market Pain & Opportunity",
    icon: <FaChartLine />,
    content: {
      subtitle: "The Sweet Spot in the Market",
      description: "The global confectionery market is worth $200B+ with lollipops representing a $15B segment. Current offerings lack innovation and quality differentiation.",
      highlights: [
        "Market Size: $15B lollipop segment",
        "Growth Rate: 4.2% CAGR",
        "Target: Premium confectionery consumers",
        "Pain Point: Lack of innovative, high-quality options"
      ]
    }
  },
  {
    id: 2,
    title: "Product Solution",
    icon: <FaCandyCane />,
    content: {
      subtitle: "Girly Pop - The Future of Lollipops",
      description: "Our proprietary manufacturing process creates lollipops with unique textures, flavors, and visual appeal that stand out in the market.",
      highlights: [
        "Proprietary flavor technology",
        "Unique visual designs",
        "Premium ingredients only",
        "Eco-friendly packaging"
      ]
    }
  },
  {
    id: 3,
    title: "Competition & Moat",
    icon: <FaShieldAlt />,
    content: {
      subtitle: "Our Competitive Advantage",
      description: "While major players focus on mass production, we've built a moat through unique recipes, direct-to-consumer relationships, and brand loyalty.",
      highlights: [
        "Unique flavor combinations",
        "Direct customer relationships",
        "Strong brand identity",
        "Proprietary recipes"
      ]
    }
  },
  {
    id: 4,
    title: "Business Model",
    icon: <FaDollarSign />,
    content: {
      subtitle: "Revenue Streams & Unit Economics",
      description: "Multiple revenue streams with strong unit economics. Direct-to-consumer model with premium pricing strategy.",
      highlights: [
        "DTC: $8-12 per unit",
        "Wholesale: $3-5 per unit",
        "Subscription: $25/month",
        "Gross Margin: 65-75%"
      ]
    }
  },
  {
    id: 5,
    title: "Financial Projections",
    icon: <FaChartLine />,
    content: {
      subtitle: "5-Year Growth Plan",
      description: "Conservative projections showing strong growth potential with multiple expansion opportunities.",
      highlights: [
        "Year 1: $500K revenue",
        "Year 3: $5M revenue",
        "Year 5: $25M revenue",
        "EBITDA: 25-30% by Year 3"
      ]
    }
  },
  {
    id: 6,
    title: "Risk Analysis",
    icon: <FaExclamationTriangle />,
    content: {
      subtitle: "Risk Mitigation Strategy",
      description: "Comprehensive risk assessment with mitigation strategies for each identified risk factor.",
      highlights: [
        "Supply chain diversification",
        "IP protection strategy",
        "Regulatory compliance",
        "Market competition monitoring"
      ]
    }
  },
  {
    id: 7,
    title: "Team",
    icon: <FaUserFriends />,
    content: {
      subtitle: "The Sweet Team",
      description: "Experienced team with deep industry knowledge and complementary skills.",
      highlights: [
        "CEO: 10+ years confectionery experience",
        "CTO: Food science PhD",
        "CMO: Brand building expert",
        "CFO: Startup finance veteran"
      ]
    }
  },
  {
    id: 8,
    title: "Go-to-Market",
    icon: <FaBullseye />,
    content: {
      subtitle: "Launch Strategy",
      description: "Multi-channel approach focusing on digital-first, then expanding to retail partnerships.",
      highlights: [
        "Phase 1: DTC launch",
        "Phase 2: Influencer partnerships",
        "Phase 3: Retail expansion",
        "Phase 4: International markets"
      ]
    }
  },
  {
    id: 9,
    title: "Technology & Scale",
    icon: <FaCogs />,
    content: {
      subtitle: "Scalable Infrastructure",
      description: "Proprietary manufacturing process designed for scale with automation and quality control.",
      highlights: [
        "Automated production lines",
        "Quality control systems",
        "Inventory management",
        "Customer data platform"
      ]
    }
  },
  {
    id: 10,
    title: "Progress to Date",
    icon: <FaCheckCircle />,
    content: {
      subtitle: "What We've Accomplished",
      description: "Strong foundation with key milestones already achieved.",
      highlights: [
        "MVP developed and tested",
        "Initial customer base: 1,000+",
        "Manufacturing partnerships secured",
        "IP filings in progress"
      ]
    }
  },
  {
    id: 11,
    title: "Investment Opportunity",
    icon: <FaHandshake />,
    content: {
      subtitle: "The Deal",
      description: "Seeking $2M Series A to accelerate growth and market expansion.",
      highlights: [
        "Round: $2M Series A",
        "Valuation: $10M pre-money",
        "Use of funds: 40% marketing, 30% operations, 30% team",
        "Milestones: 10x revenue growth in 18 months"
      ]
    }
  },
  {
    id: 12,
    title: "Why Now?",
    icon: <FaClock />,
    content: {
      subtitle: "Perfect Timing",
      description: "Market conditions and consumer trends align perfectly with our product offering.",
      highlights: [
        "Premiumization trend in confectionery",
        "DTC adoption at all-time high",
        "Supply chain optimization opportunities",
        "First-mover advantage in premium lollipops"
      ]
    }
  }
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event) => {
      switch (event.key) {
        case 'ArrowRight':
        case ' ':
          event.preventDefault();
          nextSlide();
          break;
        case 'ArrowLeft':
          event.preventDefault();
          prevSlide();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="app">
      <div className="header">
        <motion.h1 
          className="company-name"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Girly Pop
        </motion.h1>
        <div className="slide-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>

      <div className="slide-container">
        <button className="nav-button left" onClick={prevSlide}>
          <FaChevronLeft />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="slide"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <div className="slide-header">
              <motion.div 
                className="slide-icon"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {slides[currentSlide].icon}
              </motion.div>
              <motion.h2 
                className="slide-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {slides[currentSlide].title}
              </motion.h2>
            </div>

            <div className="slide-content">
              <motion.h3 
                className="slide-subtitle"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {slides[currentSlide].content.subtitle}
              </motion.h3>
              
              <motion.p 
                className="slide-description"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {slides[currentSlide].content.description}
              </motion.p>

              <motion.div 
                className="highlights"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                {slides[currentSlide].content.highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    className="highlight-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  >
                    <span className="highlight-bullet">•</span>
                    {highlight}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <button className="nav-button right" onClick={nextSlide}>
          <FaChevronRight />
        </button>
      </div>

      <div className="footer">
        <span className="slide-counter">
          {currentSlide + 1} / {slides.length}
        </span>
      </div>
    </div>
  );
}

export default App;
