import React, { useState, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import { useAuth } from '../contexts/AuthContext';

// Lazy load the modal component
const CareerModal = lazy(() => import('../components/CareerModal'));

const Careers = () => {
  const { user, isAuthenticated } = useAuth();
  const [filteredCareers, setFilteredCareers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    salary: 'all',
    demand: 'all',
    experience: 'all',
    workType: 'all',
    skills: []
  });
  const [sortBy, setSortBy] = useState('title');
  const [viewMode, setViewMode] = useState('grid');
  const [bookmarks, setBookmarks] = useState([]);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  // Optimized smaller career database
  const careerDatabase = useMemo(() => [
    {
      id: 1,
      title: "Software Engineer",
      category: "Technology",
      description: "Design, develop, and maintain software applications and systems.",
      salary: { min: 70000, max: 150000 },
      demand: "High",
      growth: 22,
      skills: ["JavaScript", "Python", "React", "Node.js"],
      experience: "0-2 years",
      workType: "Remote/Office",
      companies: ["Google", "Microsoft", "Amazon"],
      locations: ["San Francisco", "Seattle", "New York"],
      rating: 4.5,
      reviews: 1200,
      featured: true,
      image: process.env.PUBLIC_URL + "/careers/SoftwareEngineer.jpg",
      icon: "💻"
    },
    {
      id: 2,
      title: "Data Scientist",
      category: "Technology",
      description: "Analyze complex data to help organizations make informed decisions.",
      salary: { min: 80000, max: 160000 },
      demand: "High",
      growth: 31,
      skills: ["Python", "R", "SQL", "Machine Learning"],
      experience: "1-3 years",
      workType: "Remote/Office",
      companies: ["Netflix", "Uber", "Airbnb"],
      locations: ["San Francisco", "New York", "Seattle"],
      rating: 4.6,
      reviews: 890,
      featured: true,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop&crop=center&q=80",
      icon: "📊"
    },
    {
      id: 3,
      title: "Cybersecurity Analyst",
      category: "Technology",
      description: "Protect organizations from cyber threats and implement security measures.",
      salary: { min: 65000, max: 130000 },
      demand: "Very High",
      growth: 33,
      skills: ["Security Analysis", "Network Security", "Incident Response"],
      experience: "1-3 years",
      workType: "Office/Remote",
      companies: ["IBM", "Cisco", "Palo Alto Networks"],
      locations: ["Washington DC", "San Francisco", "Austin"],
      rating: 4.4,
      reviews: 650,
      featured: false,
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=350&fit=crop&crop=center&q=80",
      icon: "🔒"
    },
    {
      id: 4,
      title: "Registered Nurse",
      category: "Healthcare",
      description: "Provide direct patient care and coordinate with healthcare teams.",
      salary: { min: 50000, max: 90000 },
      demand: "Very High",
      growth: 9,
      skills: ["Patient Care", "Medical Knowledge", "Communication"],
      experience: "0-1 years",
      workType: "Office",
      companies: ["Mayo Clinic", "Johns Hopkins", "Cleveland Clinic"],
      locations: ["New York", "Los Angeles", "Chicago"],
      rating: 4.2,
      reviews: 2100,
      featured: true,
      image: "/careers/RegisteredNurse.jpg",
      icon: "🏥"
    },
    {
      id: 5,
      title: "Physical Therapist",
      category: "Healthcare",
      description: "Help patients recover from injuries through therapeutic exercises.",
      salary: { min: 60000, max: 95000 },
      demand: "High",
      growth: 18,
      skills: ["Anatomy", "Exercise Therapy", "Patient Assessment"],
      experience: "1-2 years",
      workType: "Office",
      companies: ["ATI Physical Therapy", "Select Medical"],
      locations: ["Chicago", "Houston", "Phoenix"],
      rating: 4.4,
      reviews: 950,
      featured: false,
      image: "/careers/PhysicalTherapist.jpg",
      icon: "🏃‍♂️"
    },
    {
      id: 6,
      title: "Financial Analyst",
      category: "Business & Finance",
      description: "Analyze financial data to help businesses make investment decisions.",
      salary: { min: 55000, max: 100000 },
      demand: "High",
      growth: 6,
      skills: ["Financial Modeling", "Excel", "Data Analysis"],
      experience: "0-2 years",
      workType: "Office/Remote",
      companies: ["Goldman Sachs", "JPMorgan Chase", "Bank of America"],
      locations: ["New York", "San Francisco", "Chicago"],
      rating: 4.1,
      reviews: 1100,
      featured: true,
      image: "/careers/FinancialAnalyst.jpg",
      icon: "💰"
    },
    {
      id: 7,
      title: "Marketing Manager",
      category: "Business & Finance",
      description: "Develop and execute marketing strategies to promote products and services.",
      salary: { min: 50000, max: 110000 },
      demand: "High",
      growth: 10,
      skills: ["Digital Marketing", "Content Creation", "Analytics"],
      experience: "2-4 years",
      workType: "Office/Remote",
      companies: ["Procter & Gamble", "Coca-Cola", "Nike"],
      locations: ["New York", "Los Angeles", "Chicago"],
      rating: 4.0,
      reviews: 850,
      featured: false,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=350&fit=crop&crop=center&q=80",
      icon: "📈"
    },
    {
      id: 8,
      title: "Elementary School Teacher",
      category: "Education",
      description: "Educate young students and create positive learning environments.",
      salary: { min: 40000, max: 70000 },
      demand: "High",
      growth: 4,
      skills: ["Teaching", "Curriculum Development", "Classroom Management"],
      experience: "0-1 years",
      workType: "Office",
      companies: ["Public Schools", "Private Schools", "Charter Schools"],
      locations: ["Los Angeles", "Chicago", "Houston"],
      rating: 4.3,
      reviews: 1800,
      featured: true,
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&h=350&fit=crop&crop=center&q=80",
      icon: "👩‍🏫"
    },
    {
      id: 9,
      title: "Graphic Designer",
      category: "Creative Arts",
      description: "Create visual concepts to communicate ideas and inspire consumers.",
      salary: { min: 35000, max: 75000 },
      demand: "Medium",
      growth: 3,
      skills: ["Adobe Creative Suite", "Typography", "Branding"],
      experience: "0-2 years",
      workType: "Remote/Office",
      companies: ["Adobe", "Canva", "Design Agencies"],
      locations: ["New York", "Los Angeles", "San Francisco"],
      rating: 4.0,
      reviews: 950,
      featured: false,
      image: "/careers/GraphicDesigner.jpg",
      icon: "🎨"
    },
    {
      id: 10,
      title: "Civil Engineer",
      category: "Engineering",
      description: "Design and maintain infrastructure projects like roads and bridges.",
      salary: { min: 60000, max: 110000 },
      demand: "Medium",
      growth: 8,
      skills: ["AutoCAD", "Project Management", "Structural Analysis"],
      experience: "1-3 years",
      workType: "Office/Field",
      companies: ["AECOM", "Jacobs", "Fluor"],
      locations: ["Houston", "Dallas", "Denver"],
      rating: 4.1,
      reviews: 650,
      featured: false,
      image: process.env.PUBLIC_URL + "/careers/CivilEngineer.jpg",
      icon: "🏗️"
    },
    {
      id: 11,
      title: "Nurse Practitioner",
      category: "Healthcare",
      description: "Provide advanced nursing care and prescribe medications under physician supervision.",
      salary: { min: 95000, max: 150000 },
      demand: "Very High",
      growth: 46,
      skills: ["Patient Assessment", "Diagnosis", "Treatment Planning"],
      experience: "2-4 years",
      workType: "Office",
      companies: ["Mayo Clinic", "Cleveland Clinic", "Johns Hopkins"],
      locations: ["New York", "Los Angeles", "Chicago"],
      rating: 4.7,
      reviews: 1200,
      featured: true,
      image: "/careers/NursePractitioner.jpg",
      icon: "👩‍⚕️"
    },
    {
      id: 12,
      title: "AI Engineer",
      category: "Technology",
      description: "Develop and implement artificial intelligence solutions and machine learning models.",
      salary: { min: 100000, max: 200000 },
      demand: "Very High",
      growth: 35,
      skills: ["Python", "TensorFlow", "PyTorch", "NLP"],
      experience: "2-5 years",
      workType: "Remote/Office",
      companies: ["OpenAI", "Google", "Microsoft"],
      locations: ["San Francisco", "Seattle", "New York"],
      rating: 4.8,
      reviews: 450,
      featured: true,
      image: process.env.PUBLIC_URL + "/careers/AIEngineer.jpg",
      icon: "🤖"
    },
    {
      id: 13,
      title: "Wind Turbine Technician",
      category: "Engineering",
      description: "Install, maintain, and repair wind turbines for renewable energy generation.",
      salary: { min: 45000, max: 80000 },
      demand: "Very High",
      growth: 60,
      skills: ["Electrical Systems", "Mechanical Repair", "Safety Protocols"],
      experience: "1-2 years",
      workType: "Field",
      companies: ["Vestas", "GE Renewable Energy", "Siemens Gamesa"],
      locations: ["Texas", "Iowa", "California"],
      rating: 4.3,
      reviews: 320,
      featured: true,
      image: "/careers/WindTurbineTechnician.jpg",
      icon: "🌬️"
    },
    {
      id: 14,
      title: "Physician",
      category: "Healthcare",
      description: "Diagnose and treat medical conditions, providing comprehensive patient care.",
      salary: { min: 200000, max: 400000 },
      demand: "High",
      growth: 3,
      skills: ["Medical Diagnosis", "Patient Care", "Surgery"],
      experience: "8+ years",
      workType: "Office",
      companies: ["Mayo Clinic", "Cleveland Clinic", "Johns Hopkins"],
      locations: ["New York", "Los Angeles", "Chicago"],
      rating: 4.6,
      reviews: 800,
      featured: true,
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&h=350&fit=crop&crop=center&q=80",
      icon: "👨‍⚕️"
    },
    {
      id: 15,
      title: "Solar Photovoltaic Installer",
      category: "Engineering",
      description: "Install and maintain solar panel systems for residential and commercial buildings.",
      salary: { min: 35000, max: 65000 },
      demand: "Very High",
      growth: 48,
      skills: ["Electrical Wiring", "Solar Technology", "Safety Procedures"],
      experience: "0-1 years",
      workType: "Field",
      companies: ["Sunrun", "Tesla Energy", "SunPower"],
      locations: ["California", "Texas", "Florida"],
      rating: 4.2,
      reviews: 180,
      featured: false,
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=500&h=350&fit=crop&crop=center&q=80",
      icon: "☀️"
    },
    {
      id: 16,
      title: "Information Security Analyst",
      category: "Technology",
      description: "Plan and implement security measures to protect computer networks and systems.",
      salary: { min: 75000, max: 150000 },
      demand: "Very High",
      growth: 33,
      skills: ["Security Protocols", "Risk Assessment", "Compliance"],
      experience: "2-4 years",
      workType: "Office/Remote",
      companies: ["IBM", "Cisco", "Palo Alto Networks"],
      locations: ["Washington DC", "San Francisco", "Austin"],
      rating: 4.5,
      reviews: 420,
      featured: false,
      image: "/careers/InformationSecurityAnalyst.jpg",
      icon: "🔐"
    },
    {
      id: 17,
      title: "DevOps Engineer",
      category: "Technology",
      description: "Bridge development and operations to improve software delivery and infrastructure.",
      salary: { min: 90000, max: 170000 },
      demand: "Very High",
      growth: 25,
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
      experience: "2-5 years",
      workType: "Remote/Office",
      companies: ["Amazon", "Google", "Microsoft"],
      locations: ["Seattle", "San Francisco", "Austin"],
      rating: 4.6,
      reviews: 680,
      featured: false,
      image: "/careers/DevOpsEngineer.jpg",
      icon: "⚙️"
    },
    {
      id: 18,
      title: "UX/UI Designer",
      category: "Creative Arts",
      description: "Design user experiences and interfaces for digital products and applications.",
      salary: { min: 60000, max: 120000 },
      demand: "High",
      growth: 15,
      skills: ["Figma", "User Research", "Prototyping"],
      experience: "1-3 years",
      workType: "Remote/Office",
      companies: ["Apple", "Google", "Adobe"],
      locations: ["San Francisco", "New York", "Seattle"],
      rating: 4.4,
      reviews: 720,
      featured: false,
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=500&h=350&fit=crop&crop=center&q=80",
      icon: "🎨"
    },
    {
      id: 19,
      title: "Project Manager",
      category: "Business & Finance",
      description: "Plan, execute, and oversee projects to ensure successful completion.",
      salary: { min: 65000, max: 130000 },
      demand: "High",
      growth: 7,
      skills: ["Project Planning", "Team Leadership", "Risk Management"],
      experience: "3-5 years",
      workType: "Office/Remote",
      companies: ["Microsoft", "Amazon", "IBM"],
      locations: ["Seattle", "New York", "Austin"],
      rating: 4.3,
      reviews: 1400,
      featured: false,
      image: "/careers/ProjectManager.jpg",
      icon: "📋"
    },
    {
      id: 20,
      title: "Pharmacist",
      category: "Healthcare",
      description: "Dispense medications and provide pharmaceutical care to patients.",
      salary: { min: 120000, max: 180000 },
      demand: "High",
      growth: 2,
      skills: ["Medication Management", "Patient Counseling", "Drug Interactions"],
      experience: "4-6 years",
      workType: "Office",
      companies: ["CVS Health", "Walgreens", "Rite Aid"],
      locations: ["New York", "Los Angeles", "Chicago"],
      rating: 4.5,
      reviews: 950,
      featured: false,
      image: process.env.PUBLIC_URL + "/careers/Pharmacist.jpg",
      icon: "💊"
    },
    {
      id: 21,
      title: "Software Architect",
      category: "Technology",
      description: "Design and oversee the development of complex software systems and applications.",
      salary: { min: 120000, max: 200000 },
      demand: "High",
      growth: 20,
      skills: ["System Design", "Cloud Architecture", "Microservices"],
      experience: "5-8 years",
      workType: "Remote/Office",
      companies: ["Google", "Microsoft", "Amazon"],
      locations: ["Seattle", "San Francisco", "New York"],
      rating: 4.7,
      reviews: 580,
      featured: false,
      image: "/careers/SoftwareArchitect.jpg",
      icon: "🏗️"
    },
    {
      id: 22,
      title: "Dental Hygienist",
      category: "Healthcare",
      description: "Clean teeth, examine patients for oral diseases, and provide preventive dental care.",
      salary: { min: 55000, max: 85000 },
      demand: "High",
      growth: 11,
      skills: ["Dental Cleaning", "Patient Education", "X-ray Analysis"],
      experience: "0-1 years",
      workType: "Office",
      companies: ["Aspen Dental", "Pacific Dental", "Heartland Dental"],
      locations: ["Los Angeles", "Chicago", "Houston"],
      rating: 4.3,
      reviews: 650,
      featured: false,
      image: "/careers/DentalHygienist.jpg",
      icon: "🦷"
    },
    {
      id: 23,
      title: "Cloud Engineer",
      category: "Technology",
      description: "Design, implement, and manage cloud infrastructure and services.",
      salary: { min: 85000, max: 160000 },
      demand: "Very High",
      growth: 28,
      skills: ["AWS", "Azure", "Google Cloud", "Kubernetes"],
      experience: "2-4 years",
      workType: "Remote/Office",
      companies: ["Amazon", "Microsoft", "Google"],
      locations: ["Seattle", "San Francisco", "Austin"],
      rating: 4.6,
      reviews: 520,
      featured: false,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=350&fit=crop&crop=center&q=80",
      icon: "☁️"
    },
    {
      id: 24,
      title: "Occupational Therapist",
      category: "Healthcare",
      description: "Help patients develop, recover, and improve skills needed for daily living and working.",
      salary: { min: 65000, max: 100000 },
      demand: "High",
      growth: 14,
      skills: ["Patient Assessment", "Therapy Planning", "Adaptive Equipment"],
      experience: "1-2 years",
      workType: "Office",
      companies: ["ATI Physical Therapy", "Select Medical", "Encompass Health"],
      locations: ["Chicago", "Houston", "Phoenix"],
      rating: 4.4,
      reviews: 780,
      featured: false,
      image: "/careers/OccupationalTherapist.jpg",
      icon: "🤲"
    },
    {
      id: 25,
      title: "Product Manager",
      category: "Business & Finance",
      description: "Lead product development from conception to launch, working with cross-functional teams.",
      salary: { min: 80000, max: 150000 },
      demand: "High",
      growth: 12,
      skills: ["Product Strategy", "Market Research", "Agile Development"],
      experience: "3-5 years",
      workType: "Office/Remote",
      companies: ["Google", "Apple", "Microsoft"],
      locations: ["San Francisco", "Seattle", "New York"],
      rating: 4.5,
      reviews: 890,
      featured: false,
      image: "/careers/ProductManager.jpg",
      icon: "📦"
    }
  ], []);

  // Load bookmarks from localStorage only for authenticated users
  useEffect(() => {
    if (isAuthenticated && user) {
      const savedBookmarks = JSON.parse(localStorage.getItem(`careerBookmarks_${user.id}`) || '[]');
    setBookmarks(savedBookmarks);
    } else {
      setBookmarks([]);
    }
  }, [isAuthenticated, user]);

  // Filter and sort careers
  useEffect(() => {
    let filtered = careerDatabase.filter(career => {
      const matchesSearch = career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           career.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           career.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = filters.category === 'all' || career.category === filters.category;
      const matchesSalary = filters.salary === 'all' || 
        (filters.salary === 'low' && career.salary.max < 60000) ||
        (filters.salary === 'medium' && career.salary.min >= 60000 && career.salary.max <= 100000) ||
        (filters.salary === 'high' && career.salary.min > 100000);
      const matchesDemand = filters.demand === 'all' || career.demand === filters.demand;
      const matchesExperience = filters.experience === 'all' || career.experience === filters.experience;
      const matchesWorkType = filters.workType === 'all' || career.workType.includes(filters.workType);
      
      return matchesSearch && matchesCategory && matchesSalary && matchesDemand && matchesExperience && matchesWorkType;
    });

    // Sort careers
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'salary':
          return b.salary.min - a.salary.min;
        case 'rating':
          return b.rating - a.rating;
        case 'demand':
          const demandOrder = { 'Very High': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
          return demandOrder[b.demand] - demandOrder[a.demand];
        default:
          return 0;
      }
    });

    setFilteredCareers(filtered);
  }, [careerDatabase, searchTerm, filters, sortBy]);

  const toggleBookmark = useCallback((careerId) => {
    if (!isAuthenticated || !user) {
      // Show login prompt
      setShowLoginPrompt(true);
      return;
    }

    setBookmarks(prevBookmarks => {
      const isBookmarked = prevBookmarks.includes(careerId);
      const newBookmarks = isBookmarked 
        ? prevBookmarks.filter(id => id !== careerId)
        : [...prevBookmarks, careerId];
      
      localStorage.setItem(`careerBookmarks_${user.id}`, JSON.stringify(newBookmarks));
      return newBookmarks;
    });
  }, [isAuthenticated, user]);

  const handleLearnMore = useCallback((career) => {
    setSelectedCareer(career);
    setShowModal(true);
  }, []);

  const categories = [...new Set(careerDatabase.map(career => career.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Career Explorer
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover your perfect career path with our comprehensive database of opportunities
          </p>
        </div>

        {/* Search and Filters */}
        <div className="glass-card rounded-2xl p-8 mb-8 backdrop-blur-xl border border-white/20 dark:border-purple-500/30 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Search */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                🔍 Search Careers
              </label>
              <div className="relative">
              <input
                type="text"
                placeholder="Search by title, description, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:ring-purple-400 dark:focus:border-purple-400 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-300 shadow-sm hover:shadow-md"
                />
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                📂 Category
              </label>
              <div className="relative">
              <select
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-4 py-3 pr-10 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:ring-purple-400 dark:focus:border-purple-400 text-gray-900 dark:text-white transition-all duration-300 shadow-sm hover:shadow-md appearance-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Sort By */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                🔄 Sort By
              </label>
              <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 pr-10 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:ring-purple-400 dark:focus:border-purple-400 text-gray-900 dark:text-white transition-all duration-300 shadow-sm hover:shadow-md appearance-none cursor-pointer"
              >
                <option value="title">Title</option>
                <option value="salary">Salary</option>
                <option value="rating">Rating</option>
                <option value="demand">Demand</option>
              </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                💰 Salary Range
              </label>
              <div className="relative">
              <select
                value={filters.salary}
                onChange={(e) => setFilters(prev => ({ ...prev, salary: e.target.value }))}
                  className="w-full px-4 py-3 pr-10 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:ring-purple-400 dark:focus:border-purple-400 text-gray-900 dark:text-white transition-all duration-300 shadow-sm hover:shadow-md appearance-none cursor-pointer"
              >
                <option value="all">All Salaries</option>
                <option value="low">Under $60k</option>
                <option value="medium">$60k - $100k</option>
                <option value="high">Over $100k</option>
              </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                📈 Demand Level
              </label>
              <div className="relative">
              <select
                value={filters.demand}
                onChange={(e) => setFilters(prev => ({ ...prev, demand: e.target.value }))}
                  className="w-full px-4 py-3 pr-10 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:ring-purple-400 dark:focus:border-purple-400 text-gray-900 dark:text-white transition-all duration-300 shadow-sm hover:shadow-md appearance-none cursor-pointer"
              >
                <option value="all">All Demand Levels</option>
                <option value="Very High">Very High</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                🎯 Experience
              </label>
              <div className="relative">
              <select
                value={filters.experience}
                onChange={(e) => setFilters(prev => ({ ...prev, experience: e.target.value }))}
                  className="w-full px-4 py-3 pr-10 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:ring-purple-400 dark:focus:border-purple-400 text-gray-900 dark:text-white transition-all duration-300 shadow-sm hover:shadow-md appearance-none cursor-pointer"
              >
                <option value="all">All Experience Levels</option>
                <option value="0-1 years">Entry Level (0-1 years)</option>
                <option value="0-2 years">Junior (0-2 years)</option>
                <option value="1-3 years">Mid Level (1-3 years)</option>
                <option value="2-4 years">Senior (2-4 years)</option>
                <option value="5+ years">Expert (5+ years)</option>
              </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                🏢 Work Type
              </label>
              <div className="relative">
              <select
                value={filters.workType}
                onChange={(e) => setFilters(prev => ({ ...prev, workType: e.target.value }))}
                  className="w-full px-4 py-3 pr-10 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:ring-purple-400 dark:focus:border-purple-400 text-gray-900 dark:text-white transition-all duration-300 shadow-sm hover:shadow-md appearance-none cursor-pointer"
              >
                <option value="all">All Work Types</option>
                <option value="Remote">Remote</option>
                <option value="Office">Office</option>
                <option value="Field">Field</option>
                <option value="Hybrid">Hybrid</option>
              </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600 dark:text-gray-300">
            Showing {filteredCareers.length} of {careerDatabase.length} careers
          </p>
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
            >
              List
            </button>
          </div>
        </div>

        {/* Career Cards */}
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {filteredCareers.map((career) => (
            <div
              key={career.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={career.image}
                  alt={career.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => toggleBookmark(career.id)}
                    className={`p-2 rounded-full transition-all duration-300 ${
                      bookmarks.includes(career.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
                    }`}
                    title={!isAuthenticated ? 'Please log in to save careers' : bookmarks.includes(career.id) ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {bookmarks.includes(career.id) ? '❤️' : '🤍'}
                  </button>
                </div>
                {career.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-semibold">
                      Featured
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {career.title}
                  </h3>
                  <span className="text-2xl">{career.icon}</span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                  {career.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {career.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">⭐</span>
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {career.rating} ({career.reviews})
                    </span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Salary:</span>
                    <span className="text-gray-900 dark:text-white font-medium">
                      ${career.salary.min.toLocaleString()} - ${career.salary.max.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Demand:</span>
                    <span className={`font-medium ${
                      career.demand === 'Very High' ? 'text-red-600' :
                      career.demand === 'High' ? 'text-orange-600' :
                      career.demand === 'Medium' ? 'text-yellow-600' : 'text-gray-600'
                    }`}>
                      {career.demand}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Experience:</span>
                    <span className="text-gray-900 dark:text-white font-medium">
                      {career.experience}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {career.skills.slice(0, 3).map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                  {career.skills.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                      +{career.skills.length - 3} more
                    </span>
                  )}
                </div>

                <button
                  onClick={() => handleLearnMore(career)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCareers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No careers found
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Try adjusting your search criteria or filters
            </p>
          </div>
        )}
      </div>

      {/* Career Modal */}
      {showModal && selectedCareer && (
        <Suspense fallback={<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        </div>}>
          <CareerModal
            career={selectedCareer}
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            isBookmarked={isAuthenticated && bookmarks.includes(selectedCareer.id)}
            onToggleBookmark={() => toggleBookmark(selectedCareer.id)}
            isAuthenticated={isAuthenticated}
          />
        </Suspense>
      )}

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="glass-card rounded-2xl p-8 max-w-md mx-4 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🔒</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Login Required
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Please log in to save careers to your favorites and access personalized features.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowLoginPrompt(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowLoginPrompt(false);
                    // Navigate to login page or open login modal
                    window.location.href = '/login';
                  }}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;