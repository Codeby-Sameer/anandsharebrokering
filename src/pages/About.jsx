import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  BarChart3, 
  Shield, 
  Cpu, 
  Brain, 
  Bot, 
  TrendingUp, 
  CloudLightning,
  Rocket,
  Lock,
  Sparkles,
  BarChart,
  LineChart as LineChartIcon,
  Smartphone,
  Cctv,
  Fingerprint,
  Award,
  Users,
  Clock,
  Activity
} from 'lucide-react';

const About = () => {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const isInView1 = useInView(ref1, { once: true, threshold: 0.3 });
  const isInView2 = useInView(ref2, { once: true, threshold: 0.3 });
  const isInView3 = useInView(ref3, { once: true, threshold: 0.3 });

  // Trading data for charts
  const marketData = {
    nifty: [17500, 17800, 17650, 17900, 18100, 18300, 18500, 18700, 18900, 19100],
    sensex: [58000, 59000, 58500, 59500, 60000, 60500, 61000, 61500, 62000, 62500],
    volume: [45000, 52000, 48000, 55000, 60000, 58000, 62000, 65000, 63000, 67000]
  };

  const tradingFeatures = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning-Fast Execution",
      description: "Trade execution in milliseconds with our advanced infrastructure",
      speed: "99.7% Order Success Rate"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Advanced Charting",
      description: "Professional trading tools with 100+ technical indicators",
      speed: "Real-time Data"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure Platform",
      description: "Bank-level encryption and multi-layer security protocols",
      speed: "256-bit SSL Security"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Insights",
      description: "Smart analytics and predictive algorithms for better decisions",
      speed: "AI-Driven Signals"
    }
  ];

  const marketStats = [
    { number: "50,000+", label: "Active Traders", suffix: "Trusting Our Platform" },
    { number: "₹500+", label: "Crore Daily", suffix: "Trading Volume" },
    { number: "15+", label: "Years Experience", suffix: "In Financial Markets" },
    { number: "99.9%", label: "Platform Uptime", suffix: "Reliability Guarantee" }
  ];

  const technologyStack = [
    {
      category: "Trading Platforms",
      items: ["Web Trader", "Mobile App", "Desktop Application", "API Trading"],
      icon: <Cpu className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      category: "AI Market Analysis",
      items: ["AI-Powered Charts", "Predictive Analytics", "Sentiment Analysis", "Algorithmic Tools"],
      icon: <Brain className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      category: "Security Features",
      items: ["2-Factor Authentication", "Biometric Login", "End-to-End Encryption", "AI Fraud Detection"],
      icon: <Lock className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500"
    }
  ];

  const achievements = [
    {
      year: "2021",
      achievement: "Customer Excellence",
      detail: "98% Client Satisfaction"
    },
    {
      year: "2022",
      achievement: "AI Technology Innovation",
      detail: "AI-Powered Trading Assistant Launched"
    },
    {
      year: "2023",
      achievement: "Fastest Growing Broker",
      detail: "50% YoY Growth"
    },
    {
      year: "2024",
      achievement: "Best Trading Platform Award",
      detail: "Recognized by Financial Times"
    }
  ];

  // Chart Components
  const LineChart = ({ data, color, title, height = 80 }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    
    return (
      <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
          <LineChartIcon className="w-3 h-3" />
          {title}
        </div>
        <div className="relative" style={{ height: `${height}px` }}>
          <svg width="100%" height="100%" className="overflow-visible">
            {/* Grid Lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
              <line
                key={i}
                x1="0"
                y1={ratio * height}
                x2="100%"
                y2={ratio * height}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
            ))}
            
            {/* Data Line */}
            <path
              d={`M 0 ${height - ((data[0] - min) / (max - min)) * height} ${data.map((point, i) => 
                `L ${(i / (data.length - 1)) * 100}% ${height - ((point - min) / (max - min)) * height}`
              ).join(' ')}`}
              fill="none"
              stroke={color}
              strokeWidth="2"
              className="animate-draw"
            />
            
            {/* Data Points */}
            {data.map((point, i) => (
              <circle
                key={i}
                cx={`${(i / (data.length - 1)) * 100}%`}
                cy={height - ((point - min) / (max - min)) * height}
                r="2"
                fill={color}
                className="animate-pulse"
              />
            ))}
          </svg>
        </div>
      </div>
    );
  };

  const VolumeChart = ({ data, color }) => {
    const max = Math.max(...data);
    
    return (
      <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
          <Activity className="w-3 h-3" />
          Trading Volume
        </div>
        <div className="flex items-end justify-between h-16 gap-1">
          {data.map((value, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${(value / max) * 80}%` }}
              transition={{ duration: 1, delay: i * 0.1 }}
              className="flex-1 bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 cursor-pointer"
              style={{ minHeight: '2px' }}
              whileHover={{ scale: 1.1 }}
            />
          ))}
        </div>
      </div>
    );
  };

  const TradingMetrics = () => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
      {[
        { label: "NIFTY 50", value: "18,942.15", change: "+1.25%", icon: <TrendingUp className="w-3 h-3" /> },
        { label: "SENSEX", value: "63,284.45", change: "+1.12%", icon: <TrendingUp className="w-3 h-3" /> },
        { label: "BANK NIFTY", value: "44,218.30", change: "+1.45%", icon: <TrendingUp className="w-3 h-3" /> },
        { label: "VOLUME", value: "2.4L Cr", change: "+8.3%", icon: <Activity className="w-3 h-3" /> }
      ].map((metric, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="bg-slate-800/60 rounded-lg p-2 border border-slate-700/50 backdrop-blur-sm"
        >
          <div className="flex items-center gap-1 text-xs text-gray-400">
            {metric.icon}
            {metric.label}
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-white font-bold text-sm">{metric.value}</div>
            <div className={`text-xs ${metric.change.includes('+') ? 'text-green-400' : 'text-red-400'}`}>
              {metric.change}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 overflow-x-hidden">
      {/* Compact Hero Section */}
      <section className="relative py-12 md:py-16 bg-slate-900 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/50 to-purple-900">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>
        </div>
        
        {/* Animated Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-6 items-center">
              {/* Left: Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-white"
              >
                {/* Main Title */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-6"
                >
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                      ANAND
                    </span>
                    <span className="block text-xl sm:text-2xl text-gray-200 mt-1">
                      SHARE BROKING
                    </span>
                  </h1>
                  
                  <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mb-4"></div>
                  
                  <p className="text-lg sm:text-xl font-light text-gray-200 mb-3">
                    Real-time Trading. <span className="font-semibold text-cyan-300">Smart Investments.</span>
                  </p>
                  <p className="text-base text-gray-300 mb-4">
                    Advanced charts, lightning execution, and AI-powered tools for every trader.
                  </p>
                </motion.div>

                {/* Trading Metrics */}
                <TradingMetrics />

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-2 mt-4"
                >
                  <Link to='/contact'>
                  <button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                    Start Trading Now
                  </button></Link>
                </motion.div>
              </motion.div>

              {/* Right: Trading Charts */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-3"
              >
                {/* NIFTY Chart */}
                <LineChart 
                  data={marketData.nifty} 
                  color="#22d3ee" 
                  title="NIFTY 50 - Live Chart"
                  height={80}
                />
                
                {/* SENSEX Chart */}
                <LineChart 
                  data={marketData.sensex} 
                  color="#3b82f6" 
                  title="SENSEX - Live Chart"
                  height={70}
                />
                
                {/* Volume Chart */}
                <VolumeChart 
                  data={marketData.volume}
                  color="#06b6d4"
                />

                {/* Performance Stats */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "AI Success Rate", value: "97.3%", trend: "up", icon: <Brain className="w-3 h-3" /> },
                    { label: "Avg. Speed", value: "0.8ms", trend: "down", icon: <Zap className="w-3 h-3" /> },
                    { label: "Uptime", value: "99.95%", trend: "stable", icon: <Activity className="w-3 h-3" /> }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                      className="bg-slate-800/60 rounded-lg p-2 text-center border border-slate-700/50 backdrop-blur-sm"
                    >
                      <div className="flex items-center justify-center gap-1 text-cyan-400 font-bold text-xs">
                        {stat.icon}
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 md:gap-12 items-start">
              
              {/* Left: Image card */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex justify-center w-full lg:justify-start"
              >
                <div className="relative group w-full max-w-sm md:max-w-md mx-auto">
                  <div className="w-full h-[500px] md:h-[480px] rounded-xl overflow-hidden shadow-lg ring-1 ring-gray-100 bg-white transform transition-all duration-500 group-hover:shadow-xl group-hover:scale-[1.02] group-hover:ring-2 group-hover:ring-blue-200">
                    <img
                      src="./images/image.png"
                      alt="Founder & CEO - Anand Share Broking"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      viewport={{ once: true }}
                      className="absolute left-3 bottom-3 transform group-hover:scale-110 transition-transform duration-300"
                    >
                      <div className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow text-xs font-semibold text-gray-700 border border-gray-100 group-hover:border-blue-200 group-hover:shadow-md transition-all duration-300">
                        <div className="text-xs text-gray-500 group-hover:text-blue-500 transition-colors">Founder & CEO</div>
                        <div className="uppercase text-xs tracking-wide group-hover:text-green-600 transition-colors">ANAND Share Broking</div>
                      </div>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="mt-4 group"
                  >
                    <div className="bg-gradient-to-r from-blue-50/50 to-cyan-50/50 rounded-lg p-4 border-l-4 border-blue-500 shadow transition-all duration-300 group-hover:shadow-md group-hover:border-blue-600">
                      <div className="flex items-start gap-2">
                        <Brain className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <p className="text-gray-700 italic text-sm leading-relaxed">
                          "We don't just execute trades; we empower financial dreams. Our platform combines 
                          cutting-edge AI technology with human expertise to create opportunities that transform 
                          lives and build lasting wealth for generations."
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Right: Content */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="space-y-4 md:space-y-6 w-full"
              >
                <div className="w-full">
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center lg:text-left">Anand</h2>
                  <p className="text-base md:text-lg text-blue-500 font-semibold mt-1 text-center lg:text-left">Founder & CEO</p>

                  <div className="mt-3 md:mt-4 text-gray-700 space-y-2 md:space-y-3 w-full">
                    <p className="text-sm md:text-base leading-relaxed">
                      A visionary in financial technology, Anand founded Anand Share Broking with a mission 
                      to democratize stock market investing. With 15+ years of expertise in capital markets 
                      and AI technology innovation, he has revolutionized how retail investors access 
                      institutional-grade trading tools.
                    </p>
                    <p className="text-sm md:text-base leading-relaxed">
                      His leadership has positioned Anand Share Broking as a pioneer in AI-powered digital trading 
                      solutions, combining advanced algorithms with personalized advisory services to 
                      create unparalleled value for investors.
                    </p>
                    
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-3 md:p-4 mt-3 border-l-4 border-cyan-500">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-5 h-5 text-cyan-500" />
                        <h4 className="font-bold text-slate-800 text-base md:text-lg">AI-Powered Trading Vision</h4>
                      </div>
                      <p className="text-gray-700 text-xs md:text-sm">
                        "To create a seamless ecosystem where AI technology meets financial expertise, 
                        empowering every investor to make informed decisions and achieve their financial 
                        goals with confidence and security."
                      </p>
                    </div>
                  </div>

                  {/* Stats Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                    viewport={{ once: true }}
                    className="mt-4 md:mt-6 w-full"
                  >
                    <div className="grid grid-cols-2 gap-2 md:gap-3 w-full max-w-md">
                      <EnhancedStatCard title="50K+" subtitle="Active Clients" delay={0} icon={<Users className="w-4 h-4" />} />
                      <EnhancedStatCard title="₹500Cr+" subtitle="Daily Volume" delay={0.1} icon={<Activity className="w-4 h-4" />} />
                      <EnhancedStatCard title="15+" subtitle="Years Experience" delay={0.2} icon={<Clock className="w-4 h-4" />} />
                      <EnhancedStatCard title="99.9%" subtitle="Uptime" delay={0.3} icon={<Shield className="w-4 h-4" />} />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Trading Features - CENTERED CARDS */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-slate-900 to-purple-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 md:mb-12"
          >
            <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                Next-Gen Trading Platform
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
              Experience the future of trading with our AI-powered, lightning-fast platform
            </p>
          </motion.div>

          {/* CENTERED CARDS GRID */}
          <div className="flex justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl px-4">
              {tradingFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-gradient-to-br from-slate-800 to-blue-800 rounded-xl p-5 md:p-6 group hover:from-cyan-900 hover:to-blue-900 transition-all duration-300 border border-slate-700 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 flex flex-col items-center text-center h-full"
                >
                  <div className="text-cyan-400 mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 mb-3 md:mb-4 leading-relaxed text-sm md:text-base flex-grow">
                    {feature.description}
                  </p>
                  <div className="text-cyan-400 text-xs md:text-sm font-semibold bg-cyan-400/10 px-3 py-1 rounded-full">
                    {feature.speed}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Technology Stack */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 md:mb-12"
          >
            <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-3 md:mb-4">
              Advanced <span className="text-blue-600">Technology</span> Stack
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Powered by cutting-edge AI technology for seamless trading experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
            {technologyStack.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 md:p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center text-center">
                  
                  {/* Animated Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
                    viewport={{ once: true }}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${tech.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow`}
                  >
                    {tech.icon}
                  </motion.div>

                  <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {tech.category}
                  </h3>
                  
                  <div className="space-y-2 w-full">
                    {tech.items.map((item, itemIndex) => (
                      <motion.div
                        key={itemIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ 
                          duration: 0.3, 
                          delay: index * 0.15 + itemIndex * 0.08,
                        }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center space-x-2 group/item"
                      >
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover/item:scale-150 transition-transform duration-300"></div>
                        <span className="text-gray-700 text-sm">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 md:mb-12"
          >
            <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-3 md:mb-4">
              Our <span className="text-blue-600">Journey</span> of Excellence
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              From humble beginnings to industry leadership - our growth story
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4 md:space-y-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4 group"
                >
                  {/* Year Badge */}
                  <div className="flex-shrink-0 w-16 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow group-hover:scale-110 transition-transform duration-300 mx-auto md:mx-0">
                    {achievement.year}
                  </div>
                  
                  {/* Content Card */}
                  <div className="bg-white rounded-lg p-3 shadow border border-gray-200 flex-1 group-hover:shadow-md group-hover:border-blue-200 transition-all duration-300 w-full">
                    <div className="flex items-center gap-2 mb-1">
                      {achievement.year === "2022" ? (
                        <Brain className="w-4 h-4 text-blue-500" />
                      ) : (
                        <Award className="w-4 h-4 text-blue-500" />
                      )}
                      <h3 className="text-base font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {achievement.achievement}
                      </h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                      {achievement.detail}
                    </p>
                    
                    {/* Progress Line for Mobile */}
                    {index < achievements.length - 1 && (
                      <div className="md:hidden mt-3 flex justify-center">
                        <div className="w-1 h-6 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full"></div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-4">
              <Rocket className="w-10 h-10 text-cyan-400" />
            </div>
            <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">
              Ready to <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">Transform</span> Your Trading?
            </h2>
            <p className="text-base md:text-lg text-gray-300 mb-4 md:mb-6 max-w-2xl mx-auto">
              Join 50,000+ successful traders who trust our AI-powered platform for their financial journey. 
              Experience the difference of next-generation trading technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 md:gap-3 justify-center">
              <Link to='/contact'>
              <button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                <Brain className="w-4 h-4" />
                Open Free Demat Account
              </button></Link>
              <Link to='/contact'>
              <button className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2">
                <Users className="w-4 h-4" />
                Schedule Expert Call
              </button></Link>
            </div>
            <p className="text-gray-400 mt-3 text-xs flex items-center justify-center gap-2">
              <Sparkles className="w-3 h-3" />
              Zero account opening fees • 24/7 AI Support • Advanced Trading Tools
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;

/* Enhanced Stat Card Component */
function EnhancedStatCard({ title, subtitle, delay = 0, icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -2 }}
      className="group"
    >
      <div className="bg-white rounded-lg shadow p-3 flex flex-col items-center justify-center ring-1 ring-gray-100 hover:ring-2 hover:ring-blue-200 hover:shadow-md transition-all duration-300 text-center">
        <div className="flex items-center gap-2 text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
          {icon}
          {title}
        </div>
        <div className="text-xs text-gray-500 mt-1 group-hover:text-gray-700 transition-colors duration-300">
          {subtitle}
        </div>
      </div>
    </motion.div>
  );
}