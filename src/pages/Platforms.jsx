import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Globe,
  Monitor,
  Cpu,
  BarChart3,
  Zap,
  TrendingUp,
  Search,
  Layout,
  Bot,
  Target,
  Rocket,
  Wrench,
  Server,
  ArrowRight,
  Eye,
  Users,
  ChevronRight,
  Smartphone,
  Tablet,
  Laptop
} from 'lucide-react';

const TradingPlatforms = () => {
  const [activePlatform, setActivePlatform] = useState('web');
  const [selectedFeature, setSelectedFeature] = useState(null);

  const platforms = [
    {
      id: 'web',
      name: 'Web Platform',
      icon: <Globe className="w-6 h-6" />,
      mobileIcon: <Tablet className="w-5 h-5" />,
      description: 'Advanced web-based trading',
      tagline: 'Trade anywhere, anytime',
      image: '/images/web-platform.png',
      features: [
        {
          title: 'Advanced Charting',
          description: '100+ technical indicators',
          icon: <BarChart3 className="w-5 h-5" />,
          details: ['Multiple chart types', 'Real-time data', 'Custom indicators', 'Save layouts']
        },
        {
          title: 'Order Management',
          description: 'Advanced order types',
          icon: <Zap className="w-5 h-5" />,
          details: ['Bracket Orders', 'Cover Orders', 'GTT Orders', 'One-Click Trading']
        },
        {
          title: 'Portfolio Analytics',
          description: 'Comprehensive insights',
          icon: <TrendingUp className="w-5 h-5" />,
          details: ['Real-time P&L', 'Asset Allocation', 'Performance Charts', 'Tax Reports']
        },
        {
          title: 'Market Depth',
          description: 'Real-time order book',
          icon: <Search className="w-5 h-5" />,
          details: ['Level 3 Data', 'Bid-Ask Spread', 'Volume Analysis', 'Market Trends']
        }
      ],
      specs: {
        compatibility: 'All browsers',
        updates: 'Real-time',
        security: '256-bit SSL',
        support: '24/7 Support'
      },
      cta: {
        text: 'Launch Web',
        link: '/platform/web'
      }
    },
    {
      id: 'desktop',
      name: 'Desktop App',
      icon: <Monitor className="w-6 h-6" />,
      mobileIcon: <Laptop className="w-5 h-5" />,
      description: 'Professional desktop platform',
      tagline: 'Institutional-grade tools',
      image: '/images/desktop-app.png',
      features: [
        {
          title: 'Multi-Monitor',
          description: 'Multi-screen setup',
          icon: <Layout className="w-5 h-5" />,
          details: ['Unlimited Workspaces', 'Custom Layouts', 'Screen Profiles']
        },
        {
          title: 'Algo Trading',
          description: 'Automated strategies',
          icon: <Bot className="w-5 h-5" />,
          details: ['Strategy Builder', 'Backtesting', 'Live Execution']
        },
        {
          title: 'Advanced Analytics',
          description: 'Professional tools',
          icon: <BarChart3 className="w-5 h-5" />,
          details: ['Advanced Charts', 'Market Scanner', 'Option Chain']
        },
        {
          title: 'Custom Indicators',
          description: 'Create your own',
          icon: <Target className="w-5 h-5" />,
          details: ['Indicator Builder', 'Custom Scripts', 'Backtesting']
        }
      ],
      specs: {
        compatibility: 'Win & macOS',
        updates: 'Automatic',
        security: 'Enterprise',
        support: 'Dedicated'
      },
      cta: {
        text: 'Download',
        link: '/download/desktop'
      }
    },
    {
      id: 'api',
      name: 'API Trading',
      icon: <Cpu className="w-6 h-6" />,
      mobileIcon: <Server className="w-5 h-5" />,
      description: 'Direct market access',
      tagline: 'Build your own apps',
      image: '/images/api-platform.png',
      features: [
        {
          title: 'Low Latency API',
          description: 'High-speed access',
          icon: <Zap className="w-5 h-5" />,
          details: ['WebSocket API', 'REST API', 'FIX Protocol']
        },
        {
          title: 'Strategy Deployment',
          description: 'Manage algorithms',
          icon: <Rocket className="w-5 h-5" />,
          details: ['Algorithm Hosting', 'Performance Monitoring', 'Risk Controls']
        },
        {
          title: 'Market Data',
          description: 'Real-time feeds',
          icon: <Server className="w-5 h-5" />,
          details: ['Tick-by-Tick', 'Historical Data', 'Market Depth']
        },
        {
          title: 'Dev Tools',
          description: 'SDK and docs',
          icon: <Wrench className="w-5 h-5" />,
          details: ['Python SDK', 'Java SDK', 'Comprehensive Docs']
        }
      ],
      specs: {
        compatibility: 'Multi-language',
        updates: 'Versioning',
        security: 'API Keys',
        support: 'Dev Support'
      },
      cta: {
        text: 'API Docs',
        link: '/api/docs'
      }
    }
  ];

  const platformStats = [
    { metric: 'Order Speed', value: '<100ms', platform: 'all' },
    { metric: 'Uptime', value: '99.9%', platform: 'all' },
    { metric: 'Security', value: '256-bit', platform: 'all' },
    { metric: 'Chart Tools', value: '100+', platform: 'web' },
    { metric: 'API Latency', value: '<50ms', platform: 'api' }
  ];

  const currentPlatform = platforms.find(p => p.id === activePlatform);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-6 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header - MOBILE OPTIMIZED */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-16 px-2"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6 leading-tight">
            Advanced <span className="text-blue-600">Trading Platforms</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Choose the perfect trading platform that matches your style and requirements.
          </p>
        </motion.div>

        {/* Platform Selector - MOBILE FRIENDLY */}
        <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
          <div className="flex justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full px-2 sm:px-4">
              {platforms.map((platform) => (
                <motion.button
                  key={platform.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActivePlatform(platform.id)}
                  className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl transition-all duration-300 ${activePlatform === platform.id
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg sm:shadow-2xl'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md sm:shadow-lg'
                    }`}
                >
                  <div className="text-2xl sm:text-3xl mb-2 sm:mb-3 flex justify-center">
                    <span className="hidden sm:block">{platform.icon}</span>
                    <span className="block sm:hidden">{platform.mobileIcon || platform.icon}</span>
                  </div>
                  <div className="font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 text-center">{platform.name}</div>
                  <div className="text-xs sm:text-sm opacity-80 leading-relaxed text-center">
                    {platform.description}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Platform Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePlatform}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-7xl mx-auto"
          >
            {/* Platform Hero - MOBILE OPTIMIZED */}
            <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-lg sm:shadow-xl lg:shadow-2xl overflow-hidden mb-8 sm:mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Platform Info */}
                <div className="p-6 sm:p-8 lg:p-12">
                  <div className="flex items-center mb-4 sm:mb-6">
                    <div className="text-2xl sm:text-3xl md:text-4xl mr-3 sm:mr-4 text-blue-500">
                      {currentPlatform.icon}
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                        {currentPlatform.name}
                      </h2>
                      <p className="text-blue-600 font-semibold text-sm sm:text-base md:text-lg mt-1">
                        {currentPlatform.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed">
                    {currentPlatform.description}
                  </p>

                  {/* Quick Stats - MOBILE GRID */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                    {platformStats
                      .filter(stat => stat.platform === 'all' || stat.platform === activePlatform)
                      .slice(0, 4)
                      .map((stat, index) => (
                        <div key={index} className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl">
                          <div className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600">{stat.value}</div>
                          <div className="text-xs sm:text-sm text-gray-600 mt-1">{stat.metric}</div>
                        </div>
                      ))}
                  </div>

                  {/* CTA Buttons - MOBILE STACK */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base md:text-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      {currentPlatform.cta.text}
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.button>
                    <button className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base md:text-lg transition-all duration-300 flex items-center justify-center gap-2">
                      <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="hidden sm:inline">Watch</span> Demo
                    </button>
                  </div>
                </div>

                {/* Platform Visual - MOBILE OPTIMIZED */}
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center p-6 sm:p-8 min-h-[200px] sm:min-h-[300px] lg:min-h-auto">
                  <div className="text-white text-center">
                    <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4 flex justify-center">
                      {currentPlatform.icon}
                    </div>
                    <div className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">Platform Preview</div>
                    <div className="text-blue-100 text-sm sm:text-base">Interactive demo available</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Grid - MOBILE OPTIMIZED */}
            <div className="mb-8 sm:mb-16 px-2">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 text-center mb-6 sm:mb-12">
                Key <span className="text-blue-600">Features</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {currentPlatform.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -3 }}
                    onClick={() => setSelectedFeature(selectedFeature === index ? null : index)}
                    className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-md border border-gray-200 cursor-pointer hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start space-x-3 sm:space-x-4">
                     {/* Replace the icon wrapper div with this: */}
<div className="flex-shrink-0">
  {React.cloneElement(feature.icon, { 
    className: "w-5 h-5 sm:w-6 sm:h-6 text-blue-500"
  })}
</div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base sm:text-lg md:text-xl font-bold text-slate-800 mb-1 sm:mb-2 truncate">
                          {feature.title}
                        </h4>
                        <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4 line-clamp-2">
                          {feature.description}
                        </p>

                        <AnimatePresence>
                          {selectedFeature === index && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {feature.details.map((detail, detailIndex) => (
                                  <div key={detailIndex} className="flex items-center text-xs sm:text-sm text-gray-700">
                                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full mr-2 flex-shrink-0"></div>
                                    <span className="truncate">{detail}</span>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="text-blue-500 text-xs sm:text-sm font-semibold mt-2 sm:mt-3">
                          {selectedFeature === index ? 'Collapse details' : 'Expand details'}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technical Specifications - MOBILE OPTIMIZED */}
            <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-lg sm:shadow-xl lg:shadow-2xl p-6 sm:p-8 mb-8 sm:mb-12">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 text-center mb-6 sm:mb-8">
                Technical <span className="text-blue-600">Specifications</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {Object.entries(currentPlatform.specs).map(([key, value], index) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-center p-4 sm:p-6 bg-gray-50 rounded-lg sm:rounded-xl hover:bg-blue-50 transition-colors duration-300"
                  >
                    <div className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2 uppercase font-medium tracking-wide">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="text-sm sm:text-base md:text-lg font-bold text-slate-800 truncate">
                      {value}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Platform Comparison CTA - MOBILE OPTIMIZED */}
            <div className="text-center mb-8 sm:mb-12 px-2">
              <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-xl sm:rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-12 text-white relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 sm:w-60 sm:h-60 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl sm:blur-2xl opacity-20"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 sm:w-60 sm:h-60 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl sm:blur-2xl opacity-20"></div>

                <div className="relative z-10">
                  <div className="flex justify-center mb-4 sm:mb-6">
                    <Users className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-cyan-400" />
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black mb-3 sm:mb-4 px-2">
                    Still Not Sure?
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
                    Compare all platforms side by side and find the perfect match.
                  </p>
                  <Link to="/about">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base md:text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
                    >
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      Learn About Us
                    </motion.button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quick Access Footer - MOBILE OPTIMIZED */}
        <div className="mt-8 sm:mt-16 bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-lg sm:shadow-xl p-6 sm:p-8">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-slate-900 text-center mb-6 sm:mb-8">
            Quick <span className="text-blue-600">Access</span>
          </h3>
          <div className="flex justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-4xl px-2 sm:px-4">
              {platforms.map((platform) => (
                <motion.a
                  key={platform.id}
                  href={platform.cta.link}
                  whileHover={{ scale: 1.03 }}
                  className="bg-gray-50 hover:bg-blue-50 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center transition-all duration-300 group flex flex-col items-center"
                >
                  <div className="mb-2 group-hover:scale-110 transition-transform duration-300">
                    {React.cloneElement(platform.icon, { className: 'w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-500 group-hover:text-blue-600' })}
                  </div>
                  <div className="font-semibold text-xs sm:text-sm md:text-base text-slate-800 group-hover:text-blue-600 transition-colors truncate w-full">
                    {platform.cta.text}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingPlatforms;