import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Monitor,
  TrendingUp,
  Zap,
  Target,
  Globe,
  Smartphone,
  Cpu,
  Plug,
  Briefcase,
  PieChart,
  Rocket,
  FileSearch,
  User,
  Shield,
  Clock,
  Lock,
  Headphones,
  BarChart3,
  Wallet,
  Users,
  Award,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Banknote,
  LineChart,
  ShieldCheck,
  CheckCircle
} from 'lucide-react';

const Services = () => {
  const [activeTab, setActiveTab] = useState('trading');
  const [hoveredService, setHoveredService] = useState(null);

  const serviceCategories = [
    {
      id: 'trading',
      name: 'Trading Platforms',
      icon: <Monitor className="w-6 h-6" />,
      description: 'Advanced trading solutions for every investor'
    },
    {
      id: 'investment',
      name: 'Investment Services',
      icon: <TrendingUp className="w-6 h-6" />,
      description: 'Wealth management and portfolio solutions'
    },
    {
      id: 'derivatives',
      name: 'Derivatives & F&O',
      icon: <Zap className="w-6 h-6" />,
      description: 'Advanced derivative trading tools'
    },
    {
      id: 'advisory',
      name: 'Advisory Services',
      icon: <Target className="w-6 h-6" />,
      description: 'Expert guidance and research'
    }
  ];

  const tradingServices = [
    {
      id: 1,
      title: "Web Trading Platform",
      description: "Feature-rich web platform with real-time charts, advanced order types, and comprehensive portfolio analysis.",
      features: ["Real-time Market Data", "Advanced Charting", "Multiple Order Types", "Portfolio Manager"],
      pricing: "Zero Brokerage on Equity Delivery",
      icon: <Globe className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500",
      popular: true
    },
    {
      id: 2,
      title: "Mobile Trading App",
      description: "Trade on-the-go with our powerful mobile app featuring all desktop capabilities in your pocket.",
      features: ["Live Market Watch", "One-tap Trading", "Push Notifications", "Biometric Login"],
      pricing: "Free Download",
      icon: <Smartphone className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500",
      popular: false
    },
    {
      id: 3,
      title: "Algorithmic Trading",
      description: "Automated trading strategies with backtesting, live execution, and performance analytics.",
      features: ["Strategy Builder", "Backtesting Engine", "Live Execution", "Performance Analytics"],
      pricing: "Custom Pricing",
      icon: <Cpu className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500",
      popular: false
    },
    {
      id: 4,
      title: "API Trading",
      description: "Direct market access API for institutional clients and algorithmic traders.",
      features: ["Low Latency API", "FIX Protocol", "Market Data Feeds", "Order Management"],
      pricing: "Enterprise Pricing",
      icon: <Plug className="w-8 h-8" />,
      color: "from-orange-500 to-red-500",
      popular: false
    }
  ];

  const investmentServices = [
    {
      id: 1,
      title: "Portfolio Management",
      description: "Professional portfolio management with personalized investment strategies and regular rebalancing.",
      features: ["Custom Portfolio", "Risk Assessment", "Regular Rebalancing", "Performance Tracking"],
      pricing: "1% Annual Fee",
      icon: <Briefcase className="w-8 h-8" />,
      color: "from-teal-500 to-cyan-500",
      popular: true
    },
    {
      id: 2,
      title: "Mutual Fund Investments",
      description: "Comprehensive mutual fund platform with SIP, SWP, and systematic transfer plans.",
      features: ["3000+ Funds", "SIP & SWP", "Goal Planning", "Tax Saving"],
      pricing: "Zero Commission",
      icon: <PieChart className="w-8 h-8" />,
      color: "from-indigo-500 to-purple-500",
      popular: false
    },
    {
      id: 3,
      title: "IPO & NFO Services",
      description: "End-to-end IPO application services with ASBA facility and application tracking.",
      features: ["Online Applications", "ASBA Facility", "Allotment Status", "Grey Market Updates"],
      pricing: "Free Applications",
      icon: <Rocket className="w-8 h-8" />,
      color: "from-amber-500 to-orange-500",
      popular: false
    },
    {
      id: 4,
      title: "Stock Advisory",
      description: "Expert stock recommendations with entry-exit points and risk management strategies.",
      features: ["Daily Calls", "Technical Analysis", "Risk Management", "Portfolio Review"],
      pricing: "Premium Service",
      icon: <BarChart3 className="w-8 h-8" />,
      color: "from-rose-500 to-pink-500",
      popular: false
    }
  ];

  const derivativesServices = [
    {
      id: 1,
      title: "Futures Trading",
      description: "Advanced futures trading with real-time Greeks, margin calculator, and strategy builder.",
      features: ["Real-time Greeks", "Margin Calculator", "Strategy Builder", "Risk Management"],
      pricing: "₹20 per lot",
      icon: <LineChart className="w-8 h-8" />,
      color: "from-red-500 to-pink-500",
      popular: true
    },
    {
      id: 2,
      title: "Options Trading",
      description: "Comprehensive options trading platform with strategy visualizer and probability calculator.",
      features: ["Options Chain", "Strategy Visualizer", "Probability Calculator", "IV Analysis"],
      pricing: "₹20 per lot",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "from-violet-500 to-purple-500",
      popular: false
    },
    {
      id: 3,
      title: "Options Strategies",
      description: "Advanced options strategies including spreads, straddles, and iron condors.",
      features: ["Strategy Builder", "Risk Graph", "P&L Calculator", "Margin Requirements"],
      pricing: "₹20 per lot",
      icon: <Target className="w-8 h-8" />,
      color: "from-blue-500 to-indigo-500",
      popular: false
    }
  ];

  const advisoryServices = [
    {
      id: 1,
      title: "Research & Analysis",
      description: "Daily research reports, technical analysis, and fundamental research from expert analysts.",
      features: ["Daily Reports", "Technical Analysis", "Fundamental Research", "Sector Updates"],
      pricing: "Free for Clients",
      icon: <FileSearch className="w-8 h-8" />,
      color: "from-blue-500 to-indigo-500",
      popular: true
    },
    {
      id: 2,
      title: "Personalized Advisory",
      description: "One-on-one advisory sessions with senior analysts and customized investment plans.",
      features: ["Dedicated Advisor", "Custom Plans", "Regular Reviews", "Risk Management"],
      pricing: "Premium Service",
      icon: <User className="w-8 h-8" />,
      color: "from-rose-500 to-pink-500",
      popular: false
    },
    {
      id: 3,
      title: "Wealth Management",
      description: "Comprehensive wealth management services for HNIs and institutional clients.",
      features: ["Asset Allocation", "Tax Planning", "Estate Planning", "Risk Management"],
      pricing: "Custom Pricing",
      icon: <Wallet className="w-8 h-8" />,
      color: "from-emerald-500 to-green-500",
      popular: false
    }
  ];

  const platformStats = [
    { number: "99.9%", label: "Platform Uptime", icon: <ShieldCheck className="w-6 h-6" /> },
    { number: "<100ms", label: "Order Execution", icon: <Zap className="w-6 h-6" /> },
    { number: "256-bit", label: "SSL Encryption", icon: <Lock className="w-6 h-6" /> },
    { number: "24/7", label: "Customer Support", icon: <Headphones className="w-6 h-6" /> }
  ];

  const getCurrentServices = () => {
    switch (activeTab) {
      case 'trading': return tradingServices;
      case 'investment': return investmentServices;
      case 'derivatives': return derivativesServices;
      case 'advisory': return advisoryServices;
      default: return tradingServices;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black mb-6"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                Comprehensive Financial Services
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
            >
              Advanced trading and investment solutions powered by cutting-edge technology
            </motion.p>

            {/* Platform Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-12"
            >
              {platformStats.map((stat, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <div className="flex justify-center text-cyan-300 mb-2">
                    {stat.icon}
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-white">{stat.number}</div>
                  <div className="text-sm text-gray-300 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Service Categories Tabs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
              Our <span className="text-blue-600">Service Portfolio</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from our wide range of services designed for traders and investors of all levels
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {serviceCategories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(category.id)}
                  className={`p-6 rounded-2xl transition-all duration-300 border ${
                    activeTab === category.id
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-2xl border-transparent'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200 hover:border-blue-200 hover:shadow-lg'
                  }`}
                >
                  <div className={`mb-3 ${activeTab === category.id ? 'text-white' : 'text-blue-500'}`}>
                    {category.icon}
                  </div>
                  <div className="font-bold text-base">{category.name}</div>
                  <div className="text-xs opacity-80 mt-2">{category.description}</div>
                  <div className="mt-4 flex items-center justify-center">
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                      activeTab === category.id ? 'translate-x-1' : ''
                    }`} />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-7xl mx-auto"
            >
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {getCurrentServices().map((service, index) => (
                  <motion.div
                    key={service.id}
                    variants={itemVariants}
                    whileHover={{ y: -8, scale: 1.02 }}
                    onHoverStart={() => setHoveredService(service.id)}
                    onHoverEnd={() => setHoveredService(null)}
                    className="relative group"
                  >
                    <div className={`bg-gradient-to-br ${service.color} rounded-3xl p-8 h-full transform transition-all duration-500 group-hover:shadow-2xl flex flex-col`}>
                      
                      {/* Popular Badge */}
                      {service.popular && (
                        <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          MOST POPULAR
                        </div>
                      )}

                      {/* Service Icon */}
                      <div className="text-white mb-4 transform group-hover:scale-110 transition-transform duration-300">
                        {service.icon}
                      </div>

                      {/* Service Title */}
                      <h3 className="text-2xl font-black text-white mb-3">
                        {service.title}
                      </h3>

                      {/* Service Description */}
                      <p className="text-blue-100 mb-6 leading-relaxed flex-grow">
                        {service.description}
                      </p>

                      {/* Features List */}
                      <div className="space-y-3 mb-6">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center text-white/90">
                            <CheckCircle className="w-4 h-4 text-white mr-3 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Pricing */}
                      <div className="border-t border-white/20 pt-4 mt-auto">
                        <div className="flex items-center justify-between">
                          <div className="text-white font-bold text-lg">
                            {service.pricing}
                          </div>
                          <ArrowRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                      </div>

                      {/* CTA Button */}
                      <Link to="/contact">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-full mt-6 bg-white text-slate-900 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2"
                        >
                          Get Started
                          <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      </Link>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
              Why <span className="text-blue-600">Choose Anand Share Broking?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the difference with our customer-first approach and advanced technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <Award className="w-8 h-8" />,
                title: "15+ Years Experience",
                description: "Trusted by 50,000+ investors with proven track record in financial markets"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Bank-Grade Security",
                description: "Your investments are protected with advanced encryption and security protocols"
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Expert Support Team",
                description: "Dedicated relationship managers and 24/7 customer support"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100 hover:border-blue-300 transition-all duration-300"
              >
                <div className="text-blue-500 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-6">
              <Rocket className="w-12 h-12 text-cyan-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-6">
              Start Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">Financial Journey</span> Today!
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of successful traders and investors who trust Anand Share Broking for their financial goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Banknote className="w-5 h-5" />
                  Open Demat Account
                </motion.button>
              </Link>
              <Link to="/services" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Briefcase className="w-5 h-5" />
                  Explore All Services
                </motion.button>
              </Link>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Zero account opening fees
              </div>
              <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4" />
                24/7 Expert Support
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Advanced Trading Tools
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;