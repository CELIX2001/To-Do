import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Target, 
  Zap, 
  Award, 
  BarChart3, 
  PieChart, 
  Activity,
  Calendar,
  CheckCircle,
  AlertCircle,
  Star,
  Heart,
  Share2,
  Download,
  Upload,
  Settings,
  Bell,
  Search,
  Filter,
  Plus,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  Sparkles,
  Rocket,
  Crown,
  Flame,
  Thunder,
  Diamond,
  Trophy,
  Medal,
  Badge,
  Shield,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  RefreshCw,
  Play,
  Pause,
  Stop,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
  RotateCw,
  Move,
  Copy,
  Trash2,
  Edit2,
  Save,
  X,
  Check,
  XCircle,
  Info,
  HelpCircle,
  ExternalLink,
  Link,
  Mail,
  Phone,
  MessageSquare,
  Video,
  Camera,
  Mic,
  Headphones,
  Speaker,
  Wifi,
  WifiOff,
  Battery,
  Signal,
  Globe,
  MapPin,
  Navigation,
  Compass,
  Route,
  Flag,
  Home,
  Building,
  Office,
  School,
  Hospital,
  Store,
  Factory,
  Warehouse,
  Bank,
  Church,
  Mosque,
  Temple,
  Library,
  Museum,
  Theater,
  Stadium,
  Park,
  Beach,
  Mountain,
  Forest,
  Desert,
  Ocean,
  River,
  Lake,
  Island,
  Bridge,
  Tower,
  Castle,
  Palace,
  Villa,
  Apartment,
  House,
  Tent,
  Car,
  Bus,
  Train,
  Plane,
  Ship,
  Bike,
  Scooter,
  Motorcycle,
  Truck,
  Van,
  Taxi,
  Ambulance,
  FireTruck,
  Police,
  Helicopter,
  Rocket,
  Satellite,
  Drone,
  Robot,
  Computer,
  Laptop,
  Tablet,
  Smartphone,
  Watch,
  Headphones as HeadphonesIcon,
  Speaker as SpeakerIcon,
  Microphone,
  Camera as CameraIcon,
  Video as VideoIcon,
  Monitor,
  Keyboard,
  Mouse,
  Printer,
  Scanner,
  Fax,
  Copier,
  Calculator,
  Abacus,
  Ruler,
  Compass as CompassIcon,
  Protractor,
  Triangle,
  Square,
  Circle,
  Hexagon,
  Pentagon,
  Octagon,
  Diamond as DiamondIcon,
  Star as StarIcon,
  Heart as HeartIcon,
  Smile,
  Frown,
  Meh,
  Wink,
  Laugh,
  Cry,
  Angry,
  Surprised,
  Confused,
  Kiss,
  Tongue,
  Wink2,
  Laugh2,
  Cry2,
  Angry2,
  Surprised2,
  Confused2,
  Kiss2,
  Tongue2,
  Wink3,
  Laugh3,
  Cry3,
  Angry3,
  Surprised3,
  Confused3,
  Kiss3,
  Tongue3,
  Wink4,
  Laugh4,
  Cry4,
  Angry4,
  Surprised4,
  Confused4,
  Kiss4,
  Tongue4,
  Wink5,
  Laugh5,
  Cry5,
  Angry5,
  Surprised5,
  Confused5,
  Kiss5,
  Tongue5,
  Wink6,
  Laugh6,
  Cry6,
  Angry6,
  Surprised6,
  Confused6,
  Kiss6,
  Tongue6,
  Wink7,
  Laugh7,
  Cry7,
  Angry7,
  Surprised7,
  Confused7,
  Kiss7,
  Tongue7,
  Wink8,
  Laugh8,
  Cry8,
  Angry8,
  Surprised8,
  Confused8,
  Kiss8,
  Tongue8,
  Wink9,
  Laugh9,
  Cry9,
  Angry9,
  Surprised9,
  Confused9,
  Kiss9,
  Tongue9,
  Wink10,
  Laugh10,
  Cry10,
  Angry10,
  Surprised10,
  Confused10,
  Kiss10,
  Tongue10
} from 'lucide-react';

const ViralDashboard = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [animatedStats, setAnimatedStats] = useState({
    tasksCompleted: 0,
    productivityScore: 0,
    timeSaved: 0,
    streak: 0
  });

  const stats = [
    {
      title: "Tasks Completed",
      value: "2,847",
      change: "+12.5%",
      trend: "up",
      icon: <CheckCircle className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Productivity Score",
      value: "94.2%",
      change: "+8.3%",
      trend: "up",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Time Saved",
      value: "47.2h",
      change: "+15.7%",
      trend: "up",
      icon: <Clock className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Current Streak",
      value: "23 days",
      change: "+5 days",
      trend: "up",
      icon: <Flame className="w-8 h-8" />,
      color: "from-orange-500 to-red-500"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: "task_completed",
      title: "Completed 'Design System Update'",
      time: "2 minutes ago",
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      user: "Sarah Chen"
    },
    {
      id: 2,
      type: "team_join",
      title: "New team member joined",
      time: "15 minutes ago",
      icon: <Users className="w-5 h-5 text-blue-500" />,
      user: "Marcus Johnson"
    },
    {
      id: 3,
      type: "milestone",
      title: "Project milestone reached",
      time: "1 hour ago",
      icon: <Trophy className="w-5 h-5 text-yellow-500" />,
      user: "Emily Rodriguez"
    },
    {
      id: 4,
      type: "deadline",
      title: "Deadline approaching",
      time: "2 hours ago",
      icon: <AlertCircle className="w-5 h-5 text-orange-500" />,
      user: "System"
    }
  ];

  const topPerformers = [
    {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      tasks: 47,
      score: 98.5,
      rank: 1
    },
    {
      name: "Marcus Johnson",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      tasks: 42,
      score: 96.2,
      rank: 2
    },
    {
      name: "Emily Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      tasks: 38,
      score: 94.8,
      rank: 3
    }
  ];

  const achievements = [
    {
      title: "Productivity Master",
      description: "Completed 100+ tasks in a week",
      icon: <Crown className="w-8 h-8" />,
      color: "from-yellow-500 to-orange-500",
      unlocked: true
    },
    {
      title: "Team Player",
      description: "Collaborated on 50+ projects",
      icon: <Users className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500",
      unlocked: true
    },
    {
      title: "Time Saver",
      description: "Saved 100+ hours with AI suggestions",
      icon: <Zap className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500",
      unlocked: true
    },
    {
      title: "Consistency King",
      description: "30-day productivity streak",
      icon: <Flame className="w-8 h-8" />,
      color: "from-red-500 to-pink-500",
      unlocked: false
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    // Animate stats
    const animateStats = () => {
      setAnimatedStats(prev => ({
        tasksCompleted: Math.min(prev.tasksCompleted + 10, 2847),
        productivityScore: Math.min(prev.productivityScore + 0.5, 94.2),
        timeSaved: Math.min(prev.timeSaved + 0.2, 47.2),
        streak: Math.min(prev.streak + 1, 23)
      }));
    };

    const interval = setInterval(animateStats, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="bg-white/5 backdrop-blur-sm border-b border-white/10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  TaskFlow Pro
                </h1>
                <p className="text-sm text-gray-400">Welcome back, Sarah!</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tasks, projects..."
                  className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              
              <button className="relative p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              
              <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Your Productivity Dashboard
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              Track your progress, celebrate achievements, and stay motivated with real-time insights.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className={`group bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                   style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    {stat.icon}
                  </div>
                  <div className="flex items-center space-x-1">
                    {stat.trend === 'up' ? (
                      <ArrowUp className="w-4 h-4 text-green-400" />
                    ) : (
                      <ArrowDown className="w-4 h-4 text-red-400" />
                    )}
                    <span className={`text-sm font-semibold ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.title}</div>
              </div>
            ))}
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Recent Activity */}
            <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Recent Activity</h3>
                <button className="text-purple-400 hover:text-purple-300 transition-colors">
                  View All
                </button>
              </div>
              
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <div className="flex-shrink-0">
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.title}</p>
                      <p className="text-sm text-gray-400">{activity.user} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Performers */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Top Performers</h3>
                <Crown className="w-6 h-6 text-yellow-500" />
              </div>
              
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                        {performer.rank}
                      </div>
                    </div>
                    <img 
                      src={performer.avatar} 
                      alt={performer.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{performer.name}</p>
                      <p className="text-sm text-gray-400">{performer.tasks} tasks • {performer.score}% score</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-semibold">{performer.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Achievements</h3>
              <Trophy className="w-6 h-6 text-yellow-500" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <div key={index} className={`group relative overflow-hidden rounded-xl p-6 transition-all duration-300 hover:scale-105 ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30' 
                    : 'bg-white/5 border border-white/10'
                }`}>
                  <div className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    {achievement.icon}
                  </div>
                  <h4 className="font-bold mb-2">{achievement.title}</h4>
                  <p className="text-sm text-gray-400 mb-4">{achievement.description}</p>
                  
                  {achievement.unlocked ? (
                    <div className="flex items-center space-x-2 text-green-400">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-semibold">Unlocked</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Lock className="w-5 h-5" />
                      <span className="text-sm">Locked</span>
                    </div>
                  )}
                  
                  {achievement.unlocked && (
                    <div className="absolute top-2 right-2">
                      <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-6">Quick Actions</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="group flex flex-col items-center space-y-3 p-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Plus className="w-6 h-6 text-white" />
                </div>
                <span className="font-semibold">New Task</span>
              </button>
              
              <button className="group flex flex-col items-center space-y-3 p-6 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl hover:from-blue-500/30 hover:to-cyan-500/30 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="font-semibold">Invite Team</span>
              </button>
              
              <button className="group flex flex-col items-center space-y-3 p-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl hover:from-green-500/30 hover:to-emerald-500/30 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <span className="font-semibold">View Reports</span>
              </button>
              
              <button className="group flex flex-col items-center space-y-3 p-6 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl hover:from-orange-500/30 hover:to-red-500/30 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <span className="font-semibold">Settings</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ViralDashboard;




