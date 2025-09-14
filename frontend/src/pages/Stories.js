import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Stories = () => {
  const { user } = useAuth();
  const [stories, setStories] = useState([]);
  const [filter, setFilter] = useState('all');
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);
  const [likedStories, setLikedStories] = useState(new Set());
  const [submissionData, setSubmissionData] = useState({
    title: '',
    domain: '',
    story: '',
    challenges: '',
    outcome: '',
    advice: '',
    contact: ''
  });

  const successStories = useMemo(() => [
    {
      id: 4,
      title: "From Artist to UX Designer",
      author: "Emma Thompson",
      domain: "Creative",
      role: "Senior UX Designer",
      company: "Adobe",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      timeline: [
        {
          phase: "Art School",
          title: "Studied fine arts and graphic design",
          description: "Graduated with a BFA in Fine Arts, specializing in digital media and visual communication.",
          year: "2015-2019"
        },
        {
          phase: "Freelance Work",
          title: "Started as freelance graphic designer",
          description: "Worked with small businesses and startups, building a diverse portfolio of design projects.",
          year: "2019-2020"
        },
        {
          phase: "Discovery",
          title: "Discovered UX design through online courses",
          description: "Took online UX courses and realized the perfect blend of creativity and problem-solving.",
          year: "2020"
        },
        {
          phase: "Transition",
          title: "Built UX portfolio and landed first job",
          description: "Created case studies and prototypes, got hired as junior UX designer at a tech startup.",
          year: "2021"
        },
        {
          phase: "Current Role",
          title: "Senior UX Designer at Adobe",
          description: "Now leading design for creative tools, helping millions of artists and designers worldwide.",
          year: "2022-Present"
        }
      ],
      challenges: "Learning new tools and methodologies, building credibility without formal UX education, adapting artistic skills to user-centered design",
      outcome: "Six-figure salary, leading design teams, creating products used by millions of creative professionals",
      advice: "Your creative background is a superpower in UX. Learn user research and always design with empathy.",
      rating: 4.8,
      likes: 203,
      approved: true,
      featured: true,
      readTime: "6 min read"
    },
    {
      id: 5,
      title: "Teacher to Data Scientist",
      author: "David Kim",
      domain: "Technology",
      role: "Senior Data Scientist",
      company: "Netflix",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      timeline: [
        {
          phase: "Teaching Career",
          title: "High school mathematics teacher",
          description: "Taught advanced mathematics and statistics for 8 years, developed strong analytical skills.",
          year: "2010-2018"
        },
        {
          phase: "Self-Learning",
          title: "Learned programming and data science",
          description: "Took online courses in Python, R, machine learning, and data analysis during evenings and weekends.",
          year: "2018-2019"
        },
        {
          phase: "Career Change",
          title: "Landed first data analyst role",
          description: "Transitioned to data analyst position at a marketing company, applying statistical knowledge to business problems.",
          year: "2019"
        },
        {
          phase: "Growth",
          title: "Advanced to data scientist",
          description: "Moved to data scientist role, building machine learning models and leading data-driven initiatives.",
          year: "2020-2021"
        },
        {
          phase: "Current Role",
          title: "Senior Data Scientist at Netflix",
          description: "Now working on recommendation algorithms and content optimization, impacting millions of users globally.",
          year: "2021-Present"
        }
      ],
      challenges: "Learning programming from scratch, building technical credibility, balancing teaching career with learning",
      outcome: "Tripled salary, working on cutting-edge ML projects, mentoring other career changers",
      advice: "Your teaching skills translate perfectly to data science. Focus on storytelling with data and clear communication.",
      rating: 4.9,
      likes: 278,
      approved: true,
      featured: true,
      readTime: "7 min read"
    },
    {
      id: 6,
      title: "From Lawyer to Product Manager",
      author: "Jessica Martinez",
      domain: "Business",
      role: "Senior Product Manager",
      company: "Spotify",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      timeline: [
        {
          phase: "Legal Career",
          title: "Corporate lawyer for 6 years",
          description: "Worked in corporate law, specializing in technology contracts and intellectual property.",
          year: "2014-2020"
        },
        {
          phase: "Burnout & Discovery",
          title: "Experienced burnout and discovered product management",
          description: "Felt unfulfilled in law, discovered product management through tech meetups and online communities.",
          year: "2020"
        },
        {
          phase: "Learning & Networking",
          title: "Intensive learning and networking",
          description: "Took product management courses, attended tech events, and built relationships in the industry.",
          year: "2020-2021"
        },
        {
          phase: "First PM Role",
          title: "Landed first product manager position",
          description: "Got hired as associate PM at a fintech startup, leveraging legal background for compliance products.",
          year: "2021"
        },
        {
          phase: "Current Role",
          title: "Senior PM at Spotify",
          description: "Now leading product strategy for music discovery features, combining legal expertise with product vision.",
          year: "2022-Present"
        }
      ],
      challenges: "Learning technical concepts, building product intuition, proving transferable skills from law",
      outcome: "Higher job satisfaction, better work-life balance, leading products used by millions",
      advice: "Your analytical and communication skills from law are perfect for PM. Learn the technical side and focus on user needs.",
      rating: 4.7,
      likes: 192,
      approved: true,
      featured: false,
      readTime: "6 min read"
    },
    {
      id: 7,
      title: "Military to Software Engineer",
      author: "Marcus Johnson",
      domain: "Technology",
      role: "Full Stack Developer",
      company: "Microsoft",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      timeline: [
        {
          phase: "Military Service",
          title: "8 years in the US Army",
          description: "Served as communications specialist, gained experience with technology and problem-solving under pressure.",
          year: "2012-2020"
        },
        {
          phase: "Transition Planning",
          title: "Prepared for civilian career transition",
          description: "Used GI Bill benefits to learn programming, took coding bootcamp while still serving.",
          year: "2019-2020"
        },
        {
          phase: "Bootcamp",
          title: "Intensive coding bootcamp",
          description: "Completed 6-month full-stack development program, built several portfolio projects.",
          year: "2020"
        },
        {
          phase: "First Job",
          title: "Junior developer at startup",
          description: "Landed first developer role at a veteran-founded startup, leveraging military leadership skills.",
          year: "2021"
        },
        {
          phase: "Current Role",
          title: "Full Stack Developer at Microsoft",
          description: "Now working on enterprise software, leading development teams and mentoring other veterans in tech.",
          year: "2022-Present"
        }
      ],
      challenges: "Learning programming from scratch, adapting to civilian work culture, proving technical skills without CS degree",
      outcome: "Successful career transition, competitive salary, helping other veterans enter tech",
      advice: "Military discipline and leadership skills are valuable in tech. Focus on continuous learning and building strong networks.",
      rating: 4.8,
      likes: 234,
      approved: true,
      featured: true,
      readTime: "5 min read"
    },
    {
      id: 8,
      title: "From Accountant to Marketing Director",
      author: "Lisa Wang",
      domain: "Business",
      role: "Marketing Director",
      company: "Shopify",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
      timeline: [
        {
          phase: "Accounting Career",
          title: "CPA and senior accountant",
          description: "Worked in public accounting and corporate finance for 7 years, developed strong analytical skills.",
          year: "2013-2020"
        },
        {
          phase: "Side Hustle",
          title: "Started e-commerce business",
          description: "Launched online store selling handmade jewelry, learned digital marketing and social media.",
          year: "2018-2020"
        },
        {
          phase: "Discovery",
          title: "Fell in love with marketing",
          description: "Realized passion for marketing through running her business, decided to make career switch.",
          year: "2020"
        },
        {
          phase: "Learning",
          title: "Intensive marketing education",
          description: "Took online courses in digital marketing, got Google Ads and Facebook Ads certifications.",
          year: "2020-2021"
        },
        {
          phase: "Current Role",
          title: "Marketing Director at Shopify",
          description: "Now leading marketing strategy for small business tools, helping entrepreneurs grow their businesses.",
          year: "2021-Present"
        }
      ],
      challenges: "Learning marketing from scratch, building credibility in new field, balancing business with learning",
      outcome: "Career in field she's passionate about, higher job satisfaction, helping small businesses succeed",
      advice: "Your analytical skills from accounting are perfect for marketing. Focus on data-driven marketing and ROI measurement.",
      rating: 4.6,
      likes: 167,
      approved: true,
      featured: false,
      readTime: "6 min read"
    },
    {
      id: 2,
      title: "Career Change at 40",
      author: "Michael Rodriguez",
      domain: "Healthcare",
      role: "Nurse Practitioner",
      company: "Mayo Clinic",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
      timeline: [
        {
          phase: "Previous Career",
          title: "20 years in corporate finance",
          description: "Worked in banking and investment, but felt unfulfilled and wanted to help people directly.",
          year: "2000-2020"
        },
        {
          phase: "Decision",
          title: "Decided to pursue nursing",
          description: "At age 40, enrolled in accelerated BSN program while working part-time.",
          year: "2020"
        },
        {
          phase: "Education",
          title: "Intensive nursing program",
          description: "Completed 15-month accelerated program with top grades despite age challenges.",
          year: "2020-2021"
        },
        {
          phase: "Clinical Experience",
          title: "Hospital rotations and specialization",
          description: "Gained experience in critical care and decided to pursue nurse practitioner degree.",
          year: "2021-2023"
        },
        {
          phase: "Current Role",
          title: "Nurse Practitioner",
          description: "Now working as NP in cardiology, making a real difference in patients' lives.",
          year: "2023-Present"
        }
      ],
      challenges: "Age discrimination, financial pressure, balancing family and studies, starting over in new field",
      outcome: "Meaningful career helping patients, higher job satisfaction, competitive salary",
      advice: "It's never too late to change careers. Your life experience is an asset, not a liability.",
      rating: 4.8,
      likes: 189,
      approved: true,
      featured: false,
      readTime: "6 min read"
    },
    {
      id: 3,
      title: "Immigrant Success Story",
      author: "Priya Patel",
      domain: "Business",
      role: "Marketing Director",
      company: "Microsoft",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      timeline: [
        {
          phase: "Immigration",
          title: "Moved to US with family",
          description: "Came to America at 16, had to learn English and adapt to new culture while maintaining grades.",
          year: "2010"
        },
        {
          phase: "College",
          title: "First-generation college student",
          description: "Worked multiple jobs while studying business administration, graduated with honors.",
          year: "2010-2014"
        },
        {
          phase: "Entry Level",
          title: "Started in customer service",
          description: "Took entry-level position at tech company, used it as stepping stone to marketing.",
          year: "2014"
        },
        {
          phase: "Growth",
          title: "Rapid career progression",
          description: "Moved up quickly through marketing roles, leading campaigns for major brands.",
          year: "2015-2020"
        },
        {
          phase: "Leadership",
          title: "Marketing Director",
          description: "Now leading global marketing initiatives and mentoring other immigrants in tech.",
          year: "2020-Present"
        }
      ],
      challenges: "Language barriers, cultural adaptation, financial constraints, proving worth in corporate environment",
      outcome: "Six-figure salary, leadership role, helping other immigrants succeed",
      advice: "Embrace your unique perspective, work harder than anyone else, and build strong relationships.",
      rating: 4.7,
      likes: 156,
      approved: true,
      featured: true,
      readTime: "7 min read"
    }
  ], []);

  const domains = ['all', 'Technology', 'Healthcare', 'Business', 'Creative', 'Engineering', 'Education'];

  const filteredStories = stories.filter(story => 
    filter === 'all' || story.domain === filter
  );

  useEffect(() => {
    setStories(successStories);
  }, [successStories]);

  const handleSubmission = (e) => {
    e.preventDefault();
    const newStory = {
      id: Date.now(),
      ...submissionData,
      author: user?.firstName + ' ' + user?.lastName,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 0,
      likes: 0,
      approved: false,
      featured: false,
      readTime: "5 min read",
      timeline: [
        {
          phase: "Background",
          title: "Starting point",
          description: submissionData.story.split('.')[0] + '.',
          year: "Previous"
        },
        {
          phase: "Challenges",
          title: "Obstacles faced",
          description: submissionData.challenges,
          year: "During journey"
        },
        {
          phase: "Outcome",
          title: "Current success",
          description: submissionData.outcome,
          year: "Present"
        }
      ]
    };
    
    setStories(prev => [newStory, ...prev]);
    setSubmissionData({
      title: '',
      domain: '',
      story: '',
      challenges: '',
      outcome: '',
      advice: '',
      contact: ''
    });
    setShowSubmissionForm(false);
    alert('Thank you for sharing your story! It will be reviewed and published soon.');
  };

  const likeStory = (storyId) => {
    if (likedStories.has(storyId)) {
      // Unlike the story
      setLikedStories(prev => {
        const newSet = new Set(prev);
        newSet.delete(storyId);
        return newSet;
      });
      setStories(prev => prev.map(story => 
        story.id === storyId 
          ? { ...story, likes: Math.max(0, story.likes - 1) }
          : story
      ));
    } else {
      // Like the story
      setLikedStories(prev => new Set([...prev, storyId]));
    setStories(prev => prev.map(story => 
      story.id === storyId 
        ? { ...story, likes: story.likes + 1 }
        : story
    ));
    }
  };

  const getDomainIcon = (domain) => {
    const icons = {
      'Technology': '💻',
      'Healthcare': '🏥',
      'Business': '💼',
      'Creative': '🎨',
      'Engineering': '⚙️',
      'Education': '📚'
    };
    return icons[domain] || '💼';
  };

  const getDomainColor = (domain) => {
    const colors = {
      'Technology': 'from-blue-500 to-cyan-500',
      'Healthcare': 'from-green-500 to-emerald-500',
      'Business': 'from-purple-500 to-violet-500',
      'Creative': 'from-pink-500 to-rose-500',
      'Engineering': 'from-orange-500 to-red-500',
      'Education': 'from-indigo-500 to-blue-500'
    };
    return colors[domain] || 'from-gray-500 to-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent mb-6">
            Success Stories
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Real journeys from real people who found their perfect career path. 
            Get inspired, learn from their experiences, and discover your own path to success.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl">
                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stories.length}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Success Stories</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-xl">
                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">100%</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Real Stories</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl">
                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stories.reduce((sum, story) => sum + story.likes, 0)}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Likes</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-xl">
                <svg className="w-6 h-6 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stories.length > 0 ? (stories.reduce((sum, story) => sum + story.rating, 0) / stories.length).toFixed(1) : '0.0'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
                className="appearance-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl px-6 py-3 pr-10 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-lg"
            >
              {domains.map(domain => (
                <option key={domain} value={domain}>
                  {domain === 'all' ? 'All Domains' : domain}
                </option>
              ))}
            </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setShowSubmissionForm(true)}
            className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <svg className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Share Your Story
          </button>
        </div>

        {/* Stories Grid */}
        <div className="space-y-8">
          {filteredStories.map((story) => (
            <div key={story.id} className="group bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-700">
              {/* Story Header */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start space-x-4">
                    <img 
                      src={story.avatar} 
                      alt={story.author}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-gray-100 dark:border-gray-700"
                    />
                  <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {story.title}
                    </h2>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                        <span className="font-medium">{story.author}</span>
                      <span>•</span>
                      <span>{story.role} at {story.company}</span>
                      <span>•</span>
                        <span className="flex items-center space-x-1">
                          <span>{getDomainIcon(story.domain)}</span>
                          <span className={`px-3 py-1 bg-gradient-to-r ${getDomainColor(story.domain)} text-white rounded-full text-xs font-medium`}>
                        {story.domain}
                      </span>
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center space-x-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{story.readTime}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                          <span className="font-medium">{story.rating}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => likeStory(story.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                        likedStories.has(story.id)
                          ? 'text-red-500 bg-red-50 dark:bg-red-900/20 dark:text-red-400'
                          : 'text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                      }`}
                    >
                      <svg className="w-5 h-5" fill={likedStories.has(story.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span className="font-medium">{story.likes}</span>
                    </button>
                    <button
                      onClick={() => setSelectedStory(story)}
                      className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 font-medium"
                    >
                      Read Full Story
                    </button>
                  </div>
                </div>

                {/* Quick Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                      <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                      Challenges
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{story.challenges}</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-2xl p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                      <svg className="w-5 h-5 text-green-600 dark:text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Outcome
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{story.outcome}</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-2xl p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                      <svg className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      Key Advice
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{story.advice}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Story Detail Modal */}
        {selectedStory && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 rounded-t-3xl">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={selectedStory.avatar} 
                      alt={selectedStory.author}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{selectedStory.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">by {selectedStory.author}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedStory(null)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Journey Timeline</h4>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>
                  {selectedStory.timeline.map((phase, index) => (
                    <div key={index} className="relative flex items-start mb-8 last:mb-0">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm z-10">
                        {index + 1}
                      </div>
                      <div className="ml-6 flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {phase.title}
                          </h5>
                          <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                            {phase.year}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 mb-2">
                          {phase.description}
                        </p>
                        <div className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                          {phase.phase}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
        </div>
        )}

        {/* Story Submission Modal */}
        {showSubmissionForm && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 rounded-t-3xl">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Share Your Success Story
                </h3>
                <button
                  onClick={() => setShowSubmissionForm(false)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                </div>
              </div>
              
              <form onSubmit={handleSubmission} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Story Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={submissionData.title}
                    onChange={(e) => setSubmissionData(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                    placeholder="e.g., From Dropout to Tech Lead"
                  />
                </div>
                
                <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Domain *
                  </label>
                  <select
                    required
                    value={submissionData.domain}
                    onChange={(e) => setSubmissionData(prev => ({ ...prev, domain: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                  >
                    <option value="">Select domain</option>
                    {domains.slice(1).map(domain => (
                      <option key={domain} value={domain}>{domain}</option>
                    ))}
                  </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Your Story *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={submissionData.story}
                    onChange={(e) => setSubmissionData(prev => ({ ...prev, story: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors resize-none"
                    placeholder="Tell us about your career journey..."
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Challenges Faced
                  </label>
                  <textarea
                    rows={3}
                    value={submissionData.challenges}
                    onChange={(e) => setSubmissionData(prev => ({ ...prev, challenges: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors resize-none"
                    placeholder="What obstacles did you overcome?"
                  />
                </div>
                
                <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Current Outcome
                  </label>
                  <textarea
                    rows={3}
                    value={submissionData.outcome}
                    onChange={(e) => setSubmissionData(prev => ({ ...prev, outcome: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors resize-none"
                    placeholder="Where are you now in your career?"
                  />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Advice for Others
                  </label>
                  <textarea
                    rows={3}
                    value={submissionData.advice}
                    onChange={(e) => setSubmissionData(prev => ({ ...prev, advice: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors resize-none"
                    placeholder="What advice would you give to others?"
                  />
                </div>
                
                <div className="flex justify-end space-x-4 pt-6">
                  <button
                    type="button"
                    onClick={() => setShowSubmissionForm(false)}
                    className="px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Submit Story
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stories;