import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Star, 
  Users, 
  Zap, 
  Shield, 
  CheckCircle, 
  Play,
  Download,
  Heart,
  Share2,
  Twitter,
  Facebook,
  Linkedin,
  Instagram,
  Github,
  Sparkles,
  Rocket,
  Target,
  Award,
  TrendingUp,
  Globe,
  Lock,
  Clock,
  BarChart3,
  Brain,
  Mic,
  Camera,
  MessageSquare,
  Bell,
  Settings,
  Menu,
  X,
  Eye,
  MousePointer,
  Keyboard,
  Wifi,
  Battery,
  Signal,
  ChevronDown,
  Activity,
  Calendar,
  FolderOpen,
  Palette
} from 'lucide-react';

const ViralLanding = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isTyping, setIsTyping] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [particleCount, setParticleCount] = useState(50);
  const [particles, setParticles] = useState([]);
  const [scrollY, setScrollY] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationText, setNotificationText] = useState('');
  const [stats, setStats] = useState({
    users: 0,
    tasks: 0,
    productivity: 0,
    satisfaction: 0
  });

  const typingTexts = [
    "Transform your productivity",
    "Achieve your goals faster", 
    "Master your time",
    "Boost your efficiency",
    "Unlock your potential",
    "Revolutionize your workflow"
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Product Manager at Google",
      content: "This app increased my productivity by 300%. It's like having a personal AI assistant!",
      avatar: "SC",
      rating: 5,
      company: "Google"
    },
    {
      name: "Marcus Johnson",
      role: "CEO at TechStart",
      content: "The best productivity tool I've ever used. My team's efficiency has skyrocketed!",
      avatar: "MJ",
      rating: 5,
      company: "TechStart"
    },
    {
      name: "Emily Rodriguez",
      role: "Designer at Apple",
      content: "Beautiful interface, powerful features. This is the future of task management.",
      avatar: "ER",
      rating: 5,
      company: "Apple"
    },
    {
      name: "David Kim",
      role: "Engineer at Microsoft",
      content: "The AI features are incredible. It learns my patterns and suggests optimal workflows.",
      avatar: "DK",
      rating: 5,
      company: "Microsoft"
    }
  ];

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Insights",
      description: "Get intelligent suggestions and optimize your workflow",
      color: "from-blue-500 to-purple-600",
      delay: "0ms"
    },
    {
      icon: <Mic className="w-8 h-8" />,
      title: "Voice Commands",
      description: "Control everything with your voice for hands-free productivity",
      color: "from-green-500 to-teal-600",
      delay: "100ms"
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Real-time Analytics",
      description: "Track your progress with beautiful data visualizations",
      color: "from-orange-500 to-red-600",
      delay: "200ms"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Smart Scheduling",
      description: "AI automatically schedules tasks based on your patterns",
      color: "from-purple-500 to-pink-600",
      delay: "300ms"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Collaboration",
      description: "Work seamlessly with your team in real-time",
      color: "from-indigo-500 to-blue-600",
      delay: "400ms"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Enterprise Security",
      description: "Bank-level security with end-to-end encryption",
      color: "from-gray-500 to-slate-600",
      delay: "500ms"
    }
  ];

  const statsData = [
    { label: "Active Users", value: "2.5M+", icon: <Users className="w-6 h-6" /> },
    { label: "Tasks Completed", value: "50M+", icon: <CheckCircle className="w-6 h-6" /> },
    { label: "Productivity Boost", value: "300%", icon: <TrendingUp className="w-6 h-6" /> },
    { label: "User Satisfaction", value: "99.8%", icon: <Star className="w-6 h-6" /> }
  ];

  const socialProof = [
    { platform: "Twitter", followers: "2.3M", engagement: "98%" },
    { platform: "LinkedIn", followers: "1.8M", engagement: "95%" },
    { platform: "Instagram", followers: "3.1M", engagement: "97%" },
    { platform: "YouTube", followers: "1.2M", engagement: "94%" }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    // Animate stats
    const animateStats = () => {
      setStats(prev => ({
        users: Math.min(prev.users + 1000, 2500000),
        tasks: Math.min(prev.tasks + 50000, 50000000),
        productivity: Math.min(prev.productivity + 5, 300),
        satisfaction: Math.min(prev.satisfaction + 0.1, 99.8)
      }));
    };

    // Typing animation
    const typingInterval = setInterval(() => {
      if (textIndex < typingTexts.length) {
        const currentTextToType = typingTexts[textIndex];
        if (currentText.length < currentTextToType.length) {
          setCurrentText(currentTextToType.slice(0, currentText.length + 1));
        } else {
          setTimeout(() => {
            setCurrentText('');
            setTextIndex((textIndex + 1) % typingTexts.length);
          }, 2000);
        }
      }
    }, 100);

    // Mouse tracking
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Scroll tracking
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setIsScrolling(window.scrollY > 100);
    };

    // Particle system
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < particleCount; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.5 + 0.1,
          color: ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981'][Math.floor(Math.random() * 4)]
        });
      }
      setParticles(newParticles);
    };

    const animateParticles = () => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        x: particle.x + particle.vx,
        y: particle.y + particle.vy,
        x: particle.x > window.innerWidth ? 0 : particle.x < 0 ? window.innerWidth : particle.x,
        y: particle.y > window.innerHeight ? 0 : particle.y < 0 ? window.innerHeight : particle.y
      })));
    };

    // Random notifications
    const showRandomNotification = () => {
      const notifications = [
        "Sarah just completed 5 tasks! 🎉",
        "New user joined from San Francisco! 🌟",
        "Team productivity increased by 15%! 📈",
        "AI suggested 3 new optimizations! 🤖",
        "Weekly goal achieved! 🏆"
      ];
      setNotificationText(notifications[Math.floor(Math.random() * notifications.length)]);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    };

    const interval = setInterval(animateStats, 50);
    const particleInterval = setInterval(animateParticles, 50);
    const notificationInterval = setInterval(showRandomNotification, 8000);
    
    generateParticles();
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(interval);
      clearInterval(typingInterval);
      clearInterval(particleInterval);
      clearInterval(notificationInterval);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [textIndex, currentText, particleCount]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden relative">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating particles */}
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full animate-pulse"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              opacity: particle.opacity,
              transform: `translate(${Math.sin(Date.now() * 0.001 + particle.id) * 10}px, ${Math.cos(Date.now() * 0.001 + particle.id) * 10}px)`
            }}
          />
        ))}
        
        {/* Gradient orbs */}
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            left: mousePosition.x - 200,
            top: mousePosition.y - 200,
            transform: `scale(${1 + Math.sin(Date.now() * 0.001) * 0.1})`
          }}
        />
        <div 
          className="absolute w-64 h-64 bg-gradient-to-r from-pink-500/20 to-orange-500/20 rounded-full blur-2xl animate-pulse"
          style={{
            right: 100,
            top: 200,
            transform: `scale(${1 + Math.cos(Date.now() * 0.001) * 0.1})`
          }}
        />
      </div>

      {/* Floating notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span className="text-sm font-medium">{notificationText}</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolling ? 'bg-black/20 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">ProductivityPro</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
              <a href="#testimonials" className="hover:text-blue-400 transition-colors">Reviews</a>
              <a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a>
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2 rounded-full hover:scale-105 transition-transform">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            {/* Animated badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 mb-8 animate-pulse">
              <Sparkles className="w-4 h-4 mr-2 text-blue-400" />
              <span className="text-sm font-medium">Join 2.5M+ users worldwide</span>
            </div>

            {/* Dynamic typing headline */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              {currentText}
              <span className="animate-pulse">|</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              The most advanced productivity platform powered by AI. 
              Transform how you work, collaborate, and achieve your goals.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button 
                className="group bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25"
                onClick={() => setIsPlaying(true)}
              >
                <div className="flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Watch Demo
                </div>
              </button>
              
              <button className="group border-2 border-white/20 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  Download App
                </div>
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-wrap justify-center items-center gap-8 mb-16 text-sm text-gray-400">
              {socialProof.map((platform, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span>{platform.followers} followers</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statsData.map((stat, index) => (
              <div 
                key={index}
                className="text-center group hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl mb-4 group-hover:shadow-lg group-hover:shadow-blue-500/25">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to supercharge your productivity and achieve your goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative p-8 rounded-3xl bg-gradient-to-br ${feature.color} bg-opacity-10 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
                style={{ 
                  animationDelay: feature.delay,
                  animation: 'fadeInUp 0.6s ease-out forwards'
                }}
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-white/20 to-white/10 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Join thousands of satisfied users who have transformed their productivity
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <div className="max-w-4xl mx-auto text-center">
                      <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10">
                        <div className="flex justify-center mb-6">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                          ))}
                        </div>
                        
                        <blockquote className="text-2xl md:text-3xl font-medium mb-8 text-white leading-relaxed">
                          "{testimonial.content}"
                        </blockquote>
                        
                        <div className="flex items-center justify-center space-x-4">
                          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                            {testimonial.avatar}
                          </div>
                          <div className="text-left">
                            <div className="font-semibold text-lg text-white">{testimonial.name}</div>
                            <div className="text-gray-400">{testimonial.role}</div>
                            <div className="text-blue-400 text-sm">{testimonial.company}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Testimonial indicators */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial ? 'bg-blue-500' : 'bg-white/30'
                  }`}
                  onClick={() => setActiveTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-3xl p-12 border border-white/10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Ready to Transform Your Productivity?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join millions of users who have already revolutionized their workflow
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25">
                <div className="flex items-center gap-2">
                  <Rocket className="w-5 h-5" />
                  Start Free Trial
                </div>
              </button>
              
              <button className="group border-2 border-white/20 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Contact Sales
                </div>
              </button>
            </div>
            
            <div className="mt-8 text-sm text-gray-400">
              <div className="flex items-center justify-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Free 14-day trial • No credit card required • Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold">ProductivityPro</span>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-400">
            <p>&copy; 2024 ProductivityPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ViralLanding;