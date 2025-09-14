import React, { useState, useMemo } from 'react';

const Resources = () => {
  const [selectedResource, setSelectedResource] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [downloads, setDownloads] = useState({});

  const resources = [
    {
      id: 1,
      title: "Complete Career Planning Guide",
      description: "A comprehensive 50-page guide covering all aspects of career planning, from self-assessment to job search strategies.",
      type: "PDF",
      category: "Career Planning",
      tags: ["planning", "guide", "comprehensive"],
      targetAudience: "All Levels",
      fileSize: "2.3 MB",
      pages: 50,
      downloadCount: 1250,
      rating: 4.8,
      preview: "This comprehensive guide will help you navigate your career journey from start to finish. Whether you're just starting out or looking to make a career change, this resource provides step-by-step guidance...",
      content: "Career planning is a lifelong process that involves understanding yourself, exploring opportunities, and making informed decisions about your professional future. This guide covers...",
      author: "Career Development Institute",
      lastUpdated: "2024-01-15",
      featured: true
    },
    {
      id: 2,
      title: "Resume Writing Checklist",
      description: "A detailed checklist to ensure your resume stands out to employers and passes ATS systems.",
      type: "PDF",
      category: "Job Search",
      tags: ["resume", "checklist", "job search"],
      targetAudience: "Job Seekers",
      fileSize: "0.8 MB",
      pages: 12,
      downloadCount: 2100,
      rating: 4.9,
      preview: "Your resume is often the first impression you make on potential employers. This checklist ensures you include all the essential elements...",
      content: "1. Contact Information: Include your full name, phone number, email address, and LinkedIn profile. 2. Professional Summary: Write a compelling 2-3 sentence summary...",
      author: "HR Professionals Association",
      lastUpdated: "2024-01-20",
      featured: true
    },
    {
      id: 3,
      title: "Interview Preparation Workbook",
      description: "Interactive workbook with practice questions, answer frameworks, and preparation strategies for various interview types.",
      type: "PDF",
      category: "Job Search",
      tags: ["interview", "preparation", "workbook"],
      targetAudience: "Job Seekers",
      fileSize: "1.5 MB",
      pages: 35,
      downloadCount: 1800,
      rating: 4.7,
      preview: "Ace your next interview with this comprehensive preparation workbook. Includes common questions, behavioral examples, and industry-specific guidance...",
      content: "Interview preparation is crucial for success. This workbook covers: 1. Research strategies 2. Common question types 3. STAR method for behavioral questions...",
      author: "Interview Success Co.",
      lastUpdated: "2024-01-25"
    },
    {
      id: 4,
      title: "Salary Negotiation Guide",
      description: "Learn how to research salaries, prepare for negotiations, and secure the compensation you deserve.",
      type: "PDF",
      category: "Career Advancement",
      tags: ["salary", "negotiation", "compensation"],
      targetAudience: "Professionals",
      fileSize: "1.2 MB",
      pages: 28,
      downloadCount: 950,
      rating: 4.6,
      preview: "Don't leave money on the table. This guide teaches you how to research market rates, prepare your case, and negotiate confidently...",
      content: "Salary negotiation is an art that can significantly impact your lifetime earnings. This guide covers: 1. Market research techniques 2. Building your case...",
      author: "Compensation Experts",
      lastUpdated: "2024-02-01"
    },
    {
      id: 5,
      title: "Networking Strategies Infographic",
      description: "Visual guide to building and maintaining professional relationships that advance your career.",
      type: "PNG",
      category: "Career Advancement",
      tags: ["networking", "infographic", "relationships"],
      targetAudience: "All Levels",
      fileSize: "3.1 MB",
      pages: 1,
      downloadCount: 3200,
      rating: 4.5,
      preview: "Networking is essential for career growth. This infographic provides visual strategies for building meaningful professional relationships...",
      content: "Networking isn't just about collecting business cards. It's about building genuine relationships that provide mutual value. Key strategies include...",
      author: "Professional Development Hub",
      lastUpdated: "2024-01-30"
    },
    {
      id: 6,
      title: "Industry Analysis Report 2024",
      description: "Comprehensive analysis of job market trends, emerging roles, and industry growth projections for 2024.",
      type: "PDF",
      category: "Market Research",
      tags: ["industry", "trends", "analysis"],
      targetAudience: "All Levels",
      fileSize: "4.2 MB",
      pages: 75,
      downloadCount: 2800,
      rating: 4.8,
      preview: "Stay ahead of the curve with this detailed analysis of industry trends, emerging job roles, and market opportunities...",
      content: "The job market is constantly evolving. This report analyzes: 1. Industry growth projections 2. Emerging job roles 3. Skills in demand...",
      author: "Market Research Institute",
      lastUpdated: "2024-02-05",
      featured: true
    },
    {
      id: 7,
      title: "Skills Assessment Tool",
      description: "Interactive tool to evaluate your current skills, identify gaps, and create a development plan.",
      type: "Interactive",
      category: "Self-Assessment",
      tags: ["skills", "assessment", "development"],
      targetAudience: "All Levels",
      fileSize: "N/A",
      pages: "Interactive",
      downloadCount: 4500,
      rating: 4.9,
      preview: "Take this comprehensive skills assessment to identify your strengths, weaknesses, and areas for development...",
      content: "This interactive tool helps you: 1. Evaluate current skills 2. Identify skill gaps 3. Create development plans 4. Track progress over time...",
      author: "Skills Development Center",
      lastUpdated: "2024-02-10"
    },
    {
      id: 8,
      title: "Entrepreneurship Roadmap",
      description: "Step-by-step guide for aspiring entrepreneurs, from idea validation to business launch.",
      type: "PDF",
      category: "Entrepreneurship",
      tags: ["entrepreneurship", "business", "startup"],
      targetAudience: "Entrepreneurs",
      fileSize: "2.8 MB",
      pages: 42,
      downloadCount: 1200,
      rating: 4.7,
      preview: "Turn your business idea into reality with this comprehensive entrepreneurship roadmap covering all stages from concept to launch...",
      content: "Starting a business requires careful planning and execution. This roadmap covers: 1. Idea validation 2. Business planning 3. Funding strategies...",
      author: "Entrepreneur Institute",
      lastUpdated: "2024-01-28"
    }
  ];

  const categories = ['all', 'Career Planning', 'Job Search', 'Career Advancement', 'Market Research', 'Self-Assessment', 'Entrepreneurship'];

  const filteredResources = useMemo(() => {
    return resources.filter(resource => {
      const matchesFilter = filter === 'all' || resource.category === filter;
      const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchTerm]);

  const handleDownload = (resourceId) => {
    setDownloads(prev => ({
      ...prev,
      [resourceId]: (prev[resourceId] || 0) + 1
    }));
    // In a real app, this would trigger actual download
    alert(`Downloading ${resources.find(r => r.id === resourceId)?.title}...`);
  };

  const getResourceIcon = (type) => {
    switch (type) {
      case 'PDF':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        );
      case 'PNG':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        );
      case 'Interactive':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Career Planning': 'from-blue-500 to-blue-600',
      'Job Search': 'from-green-500 to-green-600',
      'Career Advancement': 'from-purple-500 to-purple-600',
      'Market Research': 'from-orange-500 to-orange-600',
      'Self-Assessment': 'from-pink-500 to-pink-600',
      'Entrepreneurship': 'from-indigo-500 to-indigo-600'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const totalDownloads = resources.reduce((sum, resource) => sum + resource.downloadCount, 0);
  const averageRating = (resources.reduce((sum, resource) => sum + resource.rating, 0) / resources.length).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 opacity-10 dark:opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 dark:from-white dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-6">
              Resource Library
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Discover comprehensive guides, templates, and tools to accelerate your career journey. 
              Download, learn, and advance your professional development.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="glass-card p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {resources.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Resources</div>
              </div>
              <div className="glass-card p-6 text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                  {totalDownloads.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Downloads</div>
              </div>
              <div className="glass-card p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  {averageRating}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Search and Filters */}
        <div className="mb-12">
          <div className="glass-card p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search resources, topics, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
                />
              </div>
              <div className="relative">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="appearance-none pl-4 pr-10 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-gray-900 dark:text-white transition-all duration-200 min-w-[200px]"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((resource) => (
            <div
              key={resource.id}
              className={`group relative glass-card overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 ${
                resource.featured ? 'ring-2 ring-blue-500/50' : ''
              }`}
            >
              {resource.featured && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                    Featured
                  </span>
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${getCategoryColor(resource.category)} text-white`}>
                      {getResourceIcon(resource.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {resource.title}
                      </h3>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={`px-3 py-1 bg-gradient-to-r ${getCategoryColor(resource.category)} text-white rounded-full text-xs font-medium`}>
                          {resource.category}
                        </span>
                        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs">
                          {resource.targetAudience}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                  {resource.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {resource.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                  {resource.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg text-xs">
                      +{resource.tags.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      {resource.fileSize}
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      {resource.pages}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                    <span className="font-medium">{resource.rating}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {resource.downloadCount.toLocaleString()} downloads
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedResource(resource)}
                      className="px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105"
                    >
                      Preview
                    </button>
                    <button
                      onClick={() => handleDownload(resource.id)}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 text-sm font-medium hover:scale-105 transform"
                    >
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No resources found</h3>
            <p className="text-gray-600 dark:text-gray-400">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>

      {/* Resource Preview Modal */}
      {selectedResource && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-hidden animate-in fade-in-0 zoom-in-95 duration-300">
            <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${getCategoryColor(selectedResource.category)} text-white`}>
                  {getResourceIcon(selectedResource.type)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedResource.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    by {selectedResource.author} • Updated {new Date(selectedResource.lastUpdated).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedResource(null)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Details</h4>
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex justify-between">
                        <span>Type:</span>
                        <span className="font-medium">{selectedResource.type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Size:</span>
                        <span className="font-medium">{selectedResource.fileSize}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pages:</span>
                        <span className="font-medium">{selectedResource.pages}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Category:</span>
                        <span className="font-medium">{selectedResource.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Audience:</span>
                        <span className="font-medium">{selectedResource.targetAudience}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Statistics</h4>
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex justify-between">
                        <span>Downloads:</span>
                        <span className="font-medium">{selectedResource.downloadCount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rating:</span>
                        <span className="font-medium flex items-center">
                          <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                          {selectedResource.rating}/5.0
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Your Downloads:</span>
                        <span className="font-medium">{downloads[selectedResource.id] || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedResource.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-lg text-xs font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Description</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{selectedResource.description}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Preview</h4>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{selectedResource.preview}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-4 p-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setSelectedResource(null)}
                className="px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleDownload(selectedResource.id);
                  setSelectedResource(null);
                }}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 font-medium hover:scale-105 transform"
              >
                Download Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Resources;