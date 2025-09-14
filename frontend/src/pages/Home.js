import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background with gradient and hero image */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"></div>
        <div className="absolute inset-0 bg-black opacity-30"></div>
        
        {/* Hero background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=600&fit=crop&crop=center&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-900/80 to-pink-900/80"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white opacity-10 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blue-400 opacity-20 rounded-lg animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-pink-400 opacity-30 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-8 h-8 bg-yellow-400 opacity-25 rounded-lg animate-float" style={{animationDelay: '0.5s'}}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32">
          <div className="text-center animate-fadeInUp">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 text-white leading-tight">
              Discover Your
              <span className="block gradient-text bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Perfect Career
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 md:mb-12 text-gray-200 max-w-4xl mx-auto leading-relaxed px-4">
              Take our comprehensive assessment and explore career opportunities tailored to your interests, skills, and values. 
              Your dream career is just a few questions away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center animate-fadeInUp px-4" style={{animationDelay: '0.3s'}}>
              <Link
                to="/quiz"
                className="btn-primary text-sm sm:text-base md:text-lg px-6 sm:px-8 md:px-10 py-3 sm:py-4 hover-lift hover-glow w-full sm:w-auto"
              >
                🚀 Start Assessment
              </Link>
              <Link
                to="/careers"
                className="btn-secondary text-sm sm:text-base md:text-lg px-6 sm:px-8 md:px-10 py-3 sm:py-4 hover-lift w-full sm:w-auto"
              >
                🔍 Explore Careers
              </Link>
            </div>
            
            {/* Quick Navigation */}
            <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fadeInUp" style={{animationDelay: '0.5s'}}>
              <Link
                to="/multimedia"
                className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 text-white rounded-full hover:bg-opacity-30 transition-all duration-300"
              >
                <span>🎥</span>
                <span>Multimedia</span>
              </Link>
              <Link
                to="/stories"
                className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 text-white rounded-full hover:bg-opacity-30 transition-all duration-300"
              >
                <span>📖</span>
                <span>Success Stories</span>
              </Link>
              <Link
                to="/resources"
                className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 text-white rounded-full hover:bg-opacity-30 transition-all duration-300"
              >
                <span>📚</span>
                <span>Resources</span>
              </Link>
              <Link
                to="/dashboard"
                className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 text-white rounded-full hover:bg-opacity-30 transition-all duration-300"
              >
                <span>📊</span>
                <span>Dashboard</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-cyan-100 via-pink-100 to-orange-100 smooth-gradient-stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center">
            <div className="animate-fadeInUp p-4 sm:p-6 card-modern hover-lift bg-white dark:bg-gray-800 shadow-lg">
              <div className="text-4xl mb-3">👥</div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2">10K+</div>
              <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300">Users Helped</div>
            </div>
            <div className="animate-fadeInUp p-4 sm:p-6 card-modern hover-lift bg-white dark:bg-gray-800 shadow-lg" style={{animationDelay: '0.1s'}}>
              <div className="text-4xl mb-3">💼</div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2">500+</div>
              <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300">Career Options</div>
            </div>
            <div className="animate-fadeInUp p-4 sm:p-6 card-modern hover-lift bg-white dark:bg-gray-800 shadow-lg" style={{animationDelay: '0.2s'}}>
              <div className="text-4xl mb-3">🎯</div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2">95%</div>
              <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300">Success Rate</div>
            </div>
            <div className="animate-fadeInUp p-4 sm:p-6 card-modern hover-lift bg-white dark:bg-gray-800 shadow-lg" style={{animationDelay: '0.3s'}}>
              <div className="text-4xl mb-3">⏰</div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2">24/7</div>
              <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300">Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white via-cyan-50 to-pink-50 smooth-gradient-features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fadeInUp">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
              Why Choose <span className="gradient-text">PathSeeker</span>?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Our platform combines advanced assessment technology with comprehensive career data to guide your professional journey.
            </p>
          </div>

          <div className="feature-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="card-modern text-center hover-lift animate-fadeInLeft bg-white dark:bg-gray-800 shadow-lg overflow-hidden">
              <div className="relative h-48 mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop&crop=center&q=80"
                  loading="lazy" 
                  alt="Assessment"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/80 to-transparent"></div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                    <span className="text-3xl">📝</span>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Comprehensive Assessment</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Our scientifically-backed quiz evaluates your interests, skills, values, and work preferences to provide accurate career recommendations.
                </p>
              </div>
            </div>

            <div className="card-modern text-center hover-lift animate-fadeInUp bg-white dark:bg-gray-800 shadow-lg overflow-hidden">
              <div className="relative h-48 mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop&crop=center&q=80"
                  loading="lazy" 
                  alt="Career Database"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-600/80 to-transparent"></div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                    <span className="text-3xl">🔍</span>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Extensive Career Database</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Explore hundreds of career options with detailed information about requirements, salaries, growth prospects, and job market trends.
                </p>
              </div>
            </div>

            <div className="card-modern text-center hover-lift animate-fadeInRight bg-white dark:bg-gray-800 shadow-lg overflow-hidden">
              <div className="relative h-48 mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop&crop=center&q=80"
                  loading="lazy" 
                  alt="Personalized Recommendations"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-600/80 to-transparent"></div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                    <span className="text-3xl">🎯</span>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Personalized Recommendations</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Get tailored career suggestions based on your unique profile, preferences, and current market opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20 bg-gradient-to-r from-pink-100 via-orange-100 to-cyan-100 smooth-gradient-how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Get your personalized career recommendations in just three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-fadeInLeft">
              <div className="relative mb-8">
                <div className="w-24 h-24 gradient-bg rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
                  1
                </div>
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 hidden md:block">
                  <svg className="w-8 h-8 text-indigo-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Take the Assessment</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Answer our comprehensive 10-question quiz about your interests, skills, and work preferences.
              </p>
            </div>

            <div className="text-center animate-fadeInUp">
              <div className="relative mb-8">
                <div className="w-24 h-24 gradient-bg-secondary rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
                  2
                </div>
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 hidden md:block">
                  <svg className="w-8 h-8 text-purple-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Get Your Results</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Receive personalized career recommendations with detailed insights and reasoning.
              </p>
            </div>

            <div className="text-center animate-fadeInRight">
              <div className="w-24 h-24 gradient-bg-success rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold mb-8">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Explore & Plan</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Dive deep into recommended careers and start planning your professional journey.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-pink-500 to-orange-500"></div>
        <div className="absolute inset-0 bg-black opacity-20"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-5 rounded-full animate-float"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-blue-400 opacity-10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-pink-400 opacity-10 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fadeInUp">
            Ready to Find Your <span className="text-yellow-300">Path</span>?
          </h2>
          <p className="text-xl text-gray-200 mb-12 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            Join thousands of users who have discovered their ideal career with PathSeeker. 
            Your future starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fadeInUp" style={{animationDelay: '0.4s'}}>
            <Link
              to="/quiz"
              className="btn-primary text-lg px-12 py-4 hover-lift hover-glow"
            >
              🚀 Get Started Now
            </Link>
            <Link
              to="/careers"
              className="btn-secondary text-lg px-12 py-4 hover-lift"
            >
              🔍 Browse Careers
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;