import React, { useState, useEffect } from 'react';

const Multimedia = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [ratings, setRatings] = useState({});
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const multimediaContent = [
    // Career Planning & Guidance
    {
      id: 1,
      title: "How to Choose the Right Career Path for You",
      description: "A comprehensive guide to self-discovery and career decision-making. Learn about personality assessments, skills evaluation, and industry research.",
      thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/O3m14PVOq_g",
      duration: "15:42",
      category: "Career Planning",
      tags: ["career-planning", "self-discovery", "decision-making"],
      transcript: "Welcome to our comprehensive career planning guide. Today we'll explore the essential steps to choosing the right career path. First, let's discuss self-assessment - understanding your interests, values, and skills is crucial. We'll cover various assessment tools and how to interpret results effectively...",
      rating: 4.8,
      views: 12500,
      uploadDate: "2024-01-15",
      type: "video",
      instructor: "Dr. Sarah Johnson",
      level: "Beginner"
    },
    {
      id: 2,
      title: "Building Your Professional Network",
      description: "Master the art of networking and learn how to build meaningful professional relationships that can advance your career.",
      thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/5BesUAyNvFY",
      duration: "12:18",
      category: "Career Planning",
      tags: ["networking", "professional-development", "career-growth"],
      transcript: "Networking is one of the most powerful tools for career advancement. In this session, we'll cover effective networking strategies, both online and offline. Learn how to approach new connections, maintain relationships, and leverage your network for opportunities...",
      rating: 4.6,
      views: 8900,
      uploadDate: "2024-01-22",
      type: "video",
      instructor: "Michael Chen",
      level: "Intermediate"
    },

    // Technology Careers
    {
      id: 3,
      title: "Software Engineering Career Paths",
      description: "Explore different specializations in software engineering, from frontend development to machine learning engineering.",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/07IViT_Ezuc",
      duration: "18:35",
      category: "Technology",
      tags: ["software-engineering", "programming", "tech-careers"],
      transcript: "Software engineering offers diverse career paths. We'll explore frontend development, backend systems, full-stack development, DevOps, and specialized areas like AI/ML engineering. Each path requires different skills and offers unique challenges and opportunities...",
      rating: 4.9,
      views: 15600,
      uploadDate: "2024-01-28",
      type: "video",
      instructor: "Alex Rodriguez",
      level: "All Levels"
    },
    {
      id: 4,
      title: "Data Science: From Beginner to Expert",
      description: "Complete roadmap for becoming a data scientist, including required skills, tools, and real-world applications.",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/9R3X0JoCLyU",
      duration: "22:14",
      category: "Technology",
      tags: ["data-science", "analytics", "machine-learning"],
      transcript: "Data science is one of the most in-demand fields today. This comprehensive guide covers the complete learning path from statistics and programming to advanced machine learning techniques. We'll also discuss industry applications and career opportunities...",
      rating: 4.7,
      views: 11200,
      uploadDate: "2024-02-05",
      type: "video",
      instructor: "Dr. Emily Watson",
      level: "Beginner"
    },

    // Healthcare Careers
    {
      id: 5,
      title: "Healthcare Career Opportunities",
      description: "Discover various healthcare professions, educational requirements, and career advancement opportunities.",
      thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/MHwRlZDQPvg",
      duration: "16:28",
      category: "Healthcare",
      tags: ["healthcare", "medicine", "nursing"],
      transcript: "Healthcare offers numerous rewarding career paths. We'll explore clinical roles like physicians and nurses, allied health professions, and non-clinical positions in healthcare administration, research, and technology...",
      rating: 4.5,
      views: 9800,
      uploadDate: "2024-02-12",
      type: "video",
      instructor: "Dr. Maria Garcia",
      level: "All Levels"
    },
    {
      id: 6,
      title: "Nursing Specializations Explained",
      description: "Learn about different nursing specialties, from critical care to public health nursing, and how to choose your path.",
      thumbnail: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/jyhdK82fg0E",
      duration: "14:52",
      category: "Healthcare",
      tags: ["nursing", "specializations", "healthcare-careers"],
      transcript: "Nursing offers incredible diversity in career paths. We'll cover critical care nursing, pediatric nursing, mental health nursing, and many other specializations. Each area requires specific training and offers unique rewards...",
      rating: 4.4,
      views: 7600,
      uploadDate: "2024-02-18",
      type: "video",
      instructor: "Jennifer Lee, RN",
      level: "Intermediate"
    },

    // Business & Finance
    {
      id: 7,
      title: "Investment Banking Career Guide",
      description: "Complete overview of investment banking careers, including roles, responsibilities, and how to break into the industry.",
      thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/eVu99Mr45H8",
      duration: "19:41",
      category: "Business",
      tags: ["investment-banking", "finance", "wall-street"],
      transcript: "Investment banking is one of the most competitive and rewarding fields in finance. We'll cover different roles from analyst to managing director, required skills, work-life balance, and strategies for breaking into the industry...",
      rating: 4.6,
      views: 13400,
      uploadDate: "2024-02-25",
      type: "video",
      instructor: "David Thompson",
      level: "Advanced"
    },
    {
      id: 8,
      title: "Entrepreneurship: Starting Your Own Business",
      description: "Learn the fundamentals of entrepreneurship, from idea validation to funding and scaling your business.",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/eHJnEHyyN1Y",
      duration: "21:33",
      category: "Business",
      tags: ["entrepreneurship", "startup", "business-creation"],
      transcript: "Starting your own business is both exciting and challenging. This comprehensive guide covers idea validation, business planning, funding options, marketing strategies, and scaling your venture. Learn from successful entrepreneurs and avoid common pitfalls...",
      rating: 4.8,
      views: 16800,
      uploadDate: "2024-03-03",
      type: "video",
      instructor: "Lisa Park",
      level: "All Levels"
    },

    // Creative Arts
    {
      id: 9,
      title: "UX/UI Design Career Path",
      description: "Complete guide to becoming a UX/UI designer, including portfolio building, tools, and industry insights.",
      thumbnail: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/4VoDExPTcu4",
      duration: "17:26",
      category: "Creative",
      tags: ["ux-design", "ui-design", "design-careers"],
      transcript: "UX/UI design combines creativity with user psychology and business strategy. Learn about the design process, essential tools like Figma and Sketch, portfolio development, and how to transition into this exciting field...",
      rating: 4.7,
      views: 10200,
      uploadDate: "2024-03-10",
      type: "video",
      instructor: "Sophie Chen",
      level: "Beginner"
    },
    {
      id: 10,
      title: "Digital Marketing Strategies",
      description: "Master digital marketing techniques including SEO, social media, content marketing, and analytics.",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/Stvu6pcAaWY",
      duration: "20:15",
      category: "Creative",
      tags: ["digital-marketing", "seo", "social-media"],
      transcript: "Digital marketing is essential for modern businesses. This comprehensive guide covers SEO optimization, social media strategies, content marketing, email campaigns, and analytics. Learn how to measure success and optimize your marketing efforts...",
      rating: 4.5,
      views: 8900,
      uploadDate: "2024-03-17",
      type: "video",
      instructor: "Mark Wilson",
      level: "Intermediate"
    },

    // Engineering
    {
      id: 11,
      title: "Civil Engineering Specializations",
      description: "Explore different areas of civil engineering including structural, transportation, and environmental engineering.",
      thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/SQMwtOPyqew",
      duration: "18:44",
      category: "Engineering",
      tags: ["civil-engineering", "infrastructure", "construction"],
      transcript: "Civil engineering shapes our built environment. We'll explore structural engineering, transportation systems, water resources, environmental engineering, and geotechnical engineering. Each specialization offers unique challenges and career opportunities...",
      rating: 4.6,
      views: 7200,
      uploadDate: "2024-03-24",
      type: "video",
      instructor: "Dr. Robert Kim",
      level: "All Levels"
    },
    {
      id: 12,
      title: "Mechanical Engineering in Industry",
      description: "Learn about mechanical engineering applications in automotive, aerospace, manufacturing, and energy sectors.",
      thumbnail: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/v1VGoe7-VfA",
      duration: "16:37",
      category: "Engineering",
      tags: ["mechanical-engineering", "manufacturing", "automotive"],
      transcript: "Mechanical engineering is one of the broadest engineering disciplines. This session covers applications in automotive design, aerospace engineering, manufacturing processes, and renewable energy systems. Learn about career paths and industry trends...",
      rating: 4.4,
      views: 6500,
      uploadDate: "2024-03-31",
      type: "video",
      instructor: "Dr. Amanda Foster",
      level: "Intermediate"
    },

    // Podcasts
    {
      id: 13,
      title: "Career Change Success Stories",
      description: "Inspiring stories from professionals who successfully changed careers, including challenges and lessons learned.",
      thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/MIjH8MCbONI",
      duration: "45:22",
      category: "Career Planning",
      tags: ["career-change", "success-stories", "motivation"],
      transcript: "In this inspiring podcast, we interview professionals who successfully transitioned between careers. Learn about their challenges, strategies, and the lessons they wish they knew earlier. From teacher to tech, lawyer to entrepreneur, these stories will motivate your own career journey...",
      rating: 4.9,
      views: 21000,
      uploadDate: "2024-04-07",
      type: "podcast",
      instructor: "Career Stories Team",
      level: "All Levels"
    },
    {
      id: 14,
      title: "Future of Work: AI and Automation",
      description: "Expert discussion on how artificial intelligence and automation will reshape careers and industries.",
      thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&h=300&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/QOKLW5ITEiI",
      duration: "38:15",
      category: "Technology",
      tags: ["future-of-work", "ai", "automation"],
      transcript: "Join our panel of experts as they discuss the future of work in an AI-driven world. Learn which jobs are at risk, which will be created, and how to prepare for the changing landscape. Essential insights for career planning in the digital age...",
      rating: 4.7,
      views: 15600,
      uploadDate: "2024-04-14",
      type: "podcast",
      instructor: "Tech Futures Panel",
      level: "All Levels"
    }
  ];

  const categories = ['all', 'Career Planning', 'Technology', 'Healthcare', 'Business', 'Creative', 'Engineering'];
  const contentTypes = ['all', 'video', 'podcast'];

  const filteredContent = multimediaContent.filter(item => {
    const matchesFilter = filter === 'all' || item.category === filter;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = activeTab === 'all' || item.type === activeTab;
    return matchesFilter && matchesSearch && matchesType;
  });

  const handleRating = (videoId, rating) => {
    setRatings(prev => ({
      ...prev,
      [videoId]: rating
    }));
    localStorage.setItem('videoRatings', JSON.stringify({
      ...ratings,
      [videoId]: rating
    }));
  };

  const getStarRating = (videoId) => {
    return ratings[videoId] || multimediaContent.find(v => v.id === videoId)?.rating || 0;
  };

  useEffect(() => {
    const savedRatings = localStorage.getItem('videoRatings');
    if (savedRatings) {
      setRatings(JSON.parse(savedRatings));
    }
  }, []);

  return (
    <div className="min-h-screen smooth-gradient-layout py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            🎥 Multimedia Learning Center
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover your career path through expert-led videos, podcasts, and interactive content. 
            Learn from industry professionals and take your career to the next level.
          </p>
        </div>

        {/* Content Type Tabs */}
        <div className="flex justify-center mb-8">
          <div className="glass-card rounded-xl p-2 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
            <div className="flex space-x-2">
              {[
                { id: 'all', name: 'All Content', icon: '🎬' },
                { id: 'video', name: 'Videos', icon: '📹' },
                { id: 'podcast', name: 'Podcasts', icon: '🎧' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search videos, topics, or instructors..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 pl-12 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-w-[200px]"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-white text-xl">📹</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{filteredContent.filter(c => c.type === 'video').length}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Videos</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-white text-xl">🎧</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{filteredContent.filter(c => c.type === 'podcast').length}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Podcasts</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-white text-xl">👨‍🏫</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{new Set(filteredContent.map(c => c.instructor)).size}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Instructors</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-white text-xl">⭐</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {filteredContent.length > 0 
                    ? (filteredContent.reduce((sum, c) => sum + c.rating, 0) / filteredContent.length).toFixed(1)
                    : '4.7'
                  }
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredContent.map((video) => (
            <div
              key={video.id}
              className="glass-card rounded-xl overflow-hidden backdrop-blur-xl border border-white/20 dark:border-purple-500/30 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 relative group"
            >
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-48 object-cover cursor-pointer"
                  onClick={() => setSelectedVideo(video)}
                />
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded-lg text-sm font-medium">
                  {video.duration}
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                    video.type === 'video' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-purple-500 text-white'
                  }`}>
                    {video.type === 'video' ? '📹 Video' : '🎧 Podcast'}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-8 h-8 text-blue-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </div>
              
              <div className="p-6 cursor-pointer" onClick={() => setSelectedVideo(video)}>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium">
                    {video.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                      {getStarRating(video.id).toFixed(1)}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {video.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {video.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 mb-3">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    {video.instructor}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    video.level === 'Beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    video.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }`}>
                    {video.level}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 mb-3">
                  <span>{video.views.toLocaleString()} views</span>
                  <span>{new Date(video.uploadDate).toLocaleDateString()}</span>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {video.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                  {video.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-xs">
                      +{video.tags.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Player Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="glass-card rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
              <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                    selectedVideo.type === 'video' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-purple-500 text-white'
                  }`}>
                    {selectedVideo.type === 'video' ? '📹 Video' : '🎧 Podcast'}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {selectedVideo.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-white hover:text-gray-200 bg-black/50 hover:bg-black/70 p-3 rounded-full transition-all duration-200 backdrop-blur-sm border border-white/20"
                  title="Close video"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="p-6">
                <div className="aspect-video bg-black rounded-xl mb-6">
                  <iframe
                    src={selectedVideo.videoUrl}
                    title={selectedVideo.title}
                    className="w-full h-full rounded-xl"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    frameBorder="0"
                  />
                </div>
                
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => handleRating(selectedVideo.id, star)}
                              className={`w-6 h-6 transition-colors ${
                                star <= getStarRating(selectedVideo.id)
                                  ? 'text-yellow-400'
                                  : 'text-gray-300 dark:text-gray-600'
                              }`}
                            >
                              <svg fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                              </svg>
                            </button>
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Rate this content
                        </span>
                      </div>
                      
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span className="font-medium">Instructor:</span>
                        <span className="ml-2">{selectedVideo.instructor}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-medium">Duration:</span>
                        <span className="ml-2">{selectedVideo.duration}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span className="font-medium">Views:</span>
                        <span className="ml-2">{selectedVideo.views.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {selectedVideo.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {selectedVideo.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Multimedia;