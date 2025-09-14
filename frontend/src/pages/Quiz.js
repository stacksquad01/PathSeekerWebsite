import React, { useState, useEffect, useCallback, useMemo, lazy, Suspense } from 'react';

// Lazy load the results component
const QuizResults = lazy(() => import('../components/QuizResults'));

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  // Comprehensive career assessment with 20+ questions
  const quizQuestions = useMemo(() => [
    // Work Environment & Preferences
    {
      id: 1,
      type: 'multiple-choice',
      question: "What type of work environment energizes you most?",
      options: [
        "A quiet, private office where I can focus deeply",
        "An open, collaborative space with lots of interaction",
        "Outdoors or in different locations each day",
        "A flexible mix of remote and office work",
        "A structured, traditional office setting"
      ],
      category: "work-environment",
      icon: "🏢"
    },
    {
      id: 2,
      type: 'likert-scale',
      question: "How much do you enjoy working with technology and digital tools?",
      scale: {
        min: 1,
        max: 5,
        labels: ["Not at all", "A little", "Moderately", "Very much", "Extremely"]
      },
      category: "technology-interest",
      icon: "💻"
    },
    {
      id: 3,
      type: 'multiple-choice',
      question: "What time of day do you feel most productive?",
      options: [
        "Early morning (5-8 AM)",
        "Morning (8-11 AM)",
        "Afternoon (11 AM-2 PM)",
        "Late afternoon (2-5 PM)",
        "Evening (5-8 PM)",
        "Night (8 PM-12 AM)"
      ],
      category: "productivity-patterns",
      icon: "⏰"
    },

    // Values & Motivation
    {
      id: 4,
      type: 'multiple-choice',
      question: "What motivates you most in your career?",
      options: [
        "Helping others and making a positive impact on society",
        "Solving complex problems and intellectual challenges",
        "Creative expression and artistic freedom",
        "Financial success and material rewards",
        "Continuous learning and personal growth",
        "Leadership and influencing others",
        "Work-life balance and personal time"
      ],
      category: "motivation",
      icon: "🎯"
    },
    {
      id: 5,
      type: 'slider',
      question: "How important is work-life balance to you?",
      scale: {
        min: 1,
        max: 10,
        labels: ["Not important at all", "Extremely important"]
      },
      category: "work-life-balance",
      icon: "⚖️"
    },
    {
      id: 6,
      type: 'multiple-choice',
      question: "What type of recognition do you value most?",
      options: [
        "Public recognition and awards",
        "Financial bonuses and raises",
        "Personal feedback and appreciation",
        "Opportunities for advancement",
        "Autonomy and trust from management",
        "Peer respect and admiration"
      ],
      category: "recognition-preferences",
      icon: "🏆"
    },

    // Skills & Abilities
    {
      id: 7,
      type: 'likert-scale',
      question: "How comfortable are you with public speaking and presentations?",
      scale: {
        min: 1,
        max: 5,
        labels: ["Very uncomfortable", "Somewhat uncomfortable", "Neutral", "Comfortable", "Very comfortable"]
      },
      category: "communication-skills",
      icon: "🎤"
    },
    {
      id: 8,
      type: 'multiple-choice',
      question: "Which of these activities do you find most engaging?",
      options: [
        "Analyzing data and finding patterns",
        "Creating art, design, or creative content",
        "Teaching, training, or mentoring others",
        "Building, fixing, or working with hands",
        "Managing projects and coordinating teams",
        "Researching and learning new information",
        "Selling or persuading others"
      ],
      category: "activities",
      icon: "🎨"
    },
    {
      id: 9,
      type: 'likert-scale',
      question: "How well do you work under pressure and tight deadlines?",
      scale: {
        min: 1,
        max: 5,
        labels: ["Very poorly", "Poorly", "Neutrally", "Well", "Very well"]
      },
      category: "stress-management",
      icon: "⏰"
    },

    // Personality & Traits
    {
      id: 10,
      type: 'multiple-choice',
      question: "How do you prefer to make decisions?",
      options: [
        "Quickly, based on intuition and gut feeling",
        "After careful analysis of all available data",
        "By consulting with others and getting input",
        "By following established procedures and rules",
        "By weighing pros and cons systematically",
        "By considering long-term consequences"
      ],
      category: "decision-making",
      icon: "🤔"
    },
    {
      id: 11,
      type: 'slider',
      question: "How much do you enjoy working in teams vs. independently?",
      scale: {
        min: 1,
        max: 10,
        labels: ["Strongly prefer working alone", "Strongly prefer working in teams"]
      },
      category: "teamwork-preference",
      icon: "👥"
    },
    {
      id: 12,
      type: 'multiple-choice',
      question: "What type of challenges energize you most?",
      options: [
        "Technical problems requiring logical thinking",
        "Creative challenges needing innovative solutions",
        "Interpersonal challenges involving people",
        "Physical challenges requiring manual skills",
        "Strategic challenges involving planning and analysis",
        "Learning challenges with new skills or knowledge"
      ],
      category: "challenges",
      icon: "🧩"
    },

    // Career Goals & Aspirations
    {
      id: 13,
      type: 'multiple-choice',
      question: "Where do you see yourself in 5 years?",
      options: [
        "In a senior leadership position",
        "As an expert in my field",
        "Running my own business",
        "In a different career entirely",
        "In the same role but more experienced",
        "Pursuing further education or training",
        "Working part-time or semi-retired"
      ],
      category: "career-goals",
      icon: "🚀"
    },
    {
      id: 14,
      type: 'likert-scale',
      question: "How important is job security vs. career growth opportunities?",
      scale: {
        min: 1,
        max: 10,
        labels: ["Job security is most important", "Career growth is most important"]
      },
      category: "security-vs-growth",
      icon: "📈"
    },
    {
      id: 15,
      type: 'multiple-choice',
      question: "What type of work schedule appeals to you most?",
      options: [
        "Traditional 9-to-5, Monday through Friday",
        "Flexible hours with remote work options",
        "Shift work with varying schedules",
        "Project-based with intense periods and breaks",
        "Part-time or reduced hours",
        "Freelance or contract work",
        "Seasonal or temporary work"
      ],
      category: "schedule-preferences",
      icon: "📅"
    },

    // Learning & Development
    {
      id: 16,
      type: 'likert-scale',
      question: "How much do you enjoy learning new skills and technologies?",
      scale: {
        min: 1,
        max: 5,
        labels: ["Not at all", "A little", "Moderately", "Very much", "Extremely"]
      },
      category: "learning-orientation",
      icon: "📚"
    },
    {
      id: 17,
      type: 'multiple-choice',
      question: "How do you prefer to learn new things?",
      options: [
        "Through hands-on practice and experimentation",
        "By reading books, articles, and documentation",
        "Through formal courses and structured training",
        "By watching videos and tutorials",
        "Through mentorship and one-on-one guidance",
        "By attending conferences and workshops",
        "Through trial and error and making mistakes"
      ],
      category: "learning-style",
      icon: "🎓"
    },

    // Industry Interests
    {
      id: 18,
      type: 'multiple-choice',
      question: "Which industry sectors interest you most?",
      options: [
        "Technology and software development",
        "Healthcare and medical services",
        "Finance and banking",
        "Education and training",
        "Arts, media, and entertainment",
        "Manufacturing and engineering",
        "Government and public service",
        "Non-profit and social impact",
        "Retail and consumer goods",
        "Real estate and construction"
      ],
      category: "industry-interest",
      icon: "🏭"
    },
    {
      id: 19,
      type: 'likert-scale',
      question: "How important is it for your work to align with your personal values?",
      scale: {
        min: 1,
        max: 5,
        labels: ["Not important", "Slightly important", "Moderately important", "Very important", "Extremely important"]
      },
      category: "values-alignment",
      icon: "💎"
    },

    // Final Question
    {
      id: 20,
      type: 'multiple-choice',
      question: "What would make you feel most successful in your career?",
      options: [
        "Earning a high salary and financial security",
        "Making a meaningful impact on others' lives",
        "Becoming a recognized expert in my field",
        "Leading and inspiring a team of people",
        "Having creative freedom and autonomy",
        "Achieving work-life balance and personal fulfillment",
        "Starting and growing my own business",
        "Contributing to important research or innovation"
      ],
      category: "success-definition",
      icon: "⭐"
    }
  ], []);

  const calculateResults = useCallback(() => {
    const scores = {
      'Technology': 0,
      'Healthcare': 0,
      'Business': 0,
      'Creative': 0,
      'Education': 0,
      'Engineering': 0,
      'Arts': 0,
      'Finance': 0,
      'Government': 0,
      'Non-Profit': 0
    };

    // Calculate scores based on answers
    Object.entries(answers).forEach(([questionId, answer]) => {
      const question = quizQuestions.find(q => q.id === parseInt(questionId));
      if (!question) return;

      switch (question.category) {
        case 'technology-interest':
          scores.Technology += answer * 3;
          break;
        case 'work-environment':
          if (answer === 0) scores.Technology += 4;
          else if (answer === 1) scores.Business += 4;
          else if (answer === 2) scores.Engineering += 4;
          else if (answer === 3) scores.Creative += 4;
          else scores.Government += 4;
          break;
        case 'productivity-patterns':
          if (answer === 0 || answer === 1) scores.Technology += 2;
          else if (answer === 2 || answer === 3) scores.Business += 2;
          else if (answer === 4 || answer === 5) scores.Creative += 2;
          break;
        case 'motivation':
          if (answer === 0) scores.Healthcare += 5;
          else if (answer === 1) scores.Technology += 5;
          else if (answer === 2) scores.Creative += 5;
          else if (answer === 3) scores.Finance += 5;
          else if (answer === 4) scores.Education += 5;
          else if (answer === 5) scores.Business += 5;
          else scores.Government += 5;
          break;
        case 'work-life-balance':
          if (answer >= 8) scores.Government += 3;
          else if (answer >= 6) scores.Education += 3;
          else if (answer >= 4) scores.Business += 3;
          else scores.Technology += 3;
          break;
        case 'recognition-preferences':
          if (answer === 0) scores.Creative += 3;
          else if (answer === 1) scores.Finance += 3;
          else if (answer === 2) scores.Healthcare += 3;
          else if (answer === 3) scores.Business += 3;
          else if (answer === 4) scores.Technology += 3;
          else scores.Education += 3;
          break;
        case 'communication-skills':
          if (answer >= 4) scores.Business += answer * 2;
          else if (answer >= 3) scores.Education += answer * 2;
          else scores.Technology += answer * 2;
          break;
        case 'activities':
          if (answer === 0) scores.Technology += 4;
          else if (answer === 1) scores.Creative += 4;
          else if (answer === 2) scores.Education += 4;
          else if (answer === 3) scores.Engineering += 4;
          else if (answer === 4) scores.Business += 4;
          else if (answer === 5) scores.Healthcare += 4;
          else scores.Finance += 4;
          break;
        case 'stress-management':
          if (answer >= 4) scores.Technology += answer * 2;
          else if (answer >= 3) scores.Business += answer * 2;
          else scores.Healthcare += answer * 2;
          break;
        case 'decision-making':
          if (answer === 0) scores.Creative += 3;
          else if (answer === 1) scores.Technology += 3;
          else if (answer === 2) scores.Healthcare += 3;
          else if (answer === 3) scores.Government += 3;
          else if (answer === 4) scores.Business += 3;
          else scores.Education += 3;
          break;
        case 'teamwork-preference':
          if (answer >= 7) scores.Business += 3;
          else if (answer >= 5) scores.Healthcare += 3;
          else scores.Technology += 3;
          break;
        case 'challenges':
          if (answer === 0) scores.Technology += 4;
          else if (answer === 1) scores.Creative += 4;
          else if (answer === 2) scores.Healthcare += 4;
          else if (answer === 3) scores.Engineering += 4;
          else if (answer === 4) scores.Business += 4;
          else scores.Education += 4;
          break;
        case 'career-goals':
          if (answer === 0) scores.Business += 5;
          else if (answer === 1) scores.Technology += 5;
          else if (answer === 2) scores.Creative += 5;
          else if (answer === 3) scores.Education += 5;
          else if (answer === 4) scores.Healthcare += 5;
          else if (answer === 5) scores.Government += 5;
          else scores['Non-Profit'] += 5;
          break;
        case 'security-vs-growth':
          if (answer >= 7) scores.Government += 3;
          else if (answer >= 5) scores.Healthcare += 3;
          else scores.Technology += 3;
          break;
        case 'schedule-preferences':
          if (answer === 0) scores.Government += 3;
          else if (answer === 1) scores.Technology += 3;
          else if (answer === 2) scores.Healthcare += 3;
          else if (answer === 3) scores.Creative += 3;
          else if (answer === 4) scores.Education += 3;
          else if (answer === 5) scores.Business += 3;
          else scores.Arts += 3;
          break;
        case 'learning-orientation':
          scores.Technology += answer * 2;
          scores.Education += answer * 2;
          break;
        case 'learning-style':
          if (answer === 0) scores.Engineering += 3;
          else if (answer === 1) scores.Technology += 3;
          else if (answer === 2) scores.Education += 3;
          else if (answer === 3) scores.Creative += 3;
          else if (answer === 4) scores.Healthcare += 3;
          else if (answer === 5) scores.Business += 3;
          else scores.Arts += 3;
          break;
        case 'industry-interest':
          if (answer === 0) scores.Technology += 5;
          else if (answer === 1) scores.Healthcare += 5;
          else if (answer === 2) scores.Finance += 5;
          else if (answer === 3) scores.Education += 5;
          else if (answer === 4) scores.Arts += 5;
          else if (answer === 5) scores.Engineering += 5;
          else if (answer === 6) scores.Government += 5;
          else if (answer === 7) scores['Non-Profit'] += 5;
          else if (answer === 8) scores.Business += 5;
          else scores.Engineering += 5;
          break;
        case 'values-alignment':
          if (answer >= 4) scores['Non-Profit'] += answer * 2;
          else if (answer >= 3) scores.Healthcare += answer * 2;
          else scores.Business += answer * 2;
          break;
        case 'success-definition':
          if (answer === 0) scores.Finance += 5;
          else if (answer === 1) scores.Healthcare += 5;
          else if (answer === 2) scores.Technology += 5;
          else if (answer === 3) scores.Business += 5;
          else if (answer === 4) scores.Creative += 5;
          else if (answer === 5) scores.Government += 5;
          else if (answer === 6) scores.Business += 5;
          else scores.Technology += 5;
          break;
        default:
          break;
      }
    });

    // Sort categories by score
    const sortedCategories = Object.entries(scores)
      .sort(([,a], [,b]) => b - a)
      .map(([category, score]) => ({ category, score }));

    // Generate career recommendations based on top categories
    const recommendations = [];
    const topCategory = sortedCategories[0].category;
    
    const careerMap = {
      'Technology': [
        { title: 'Software Engineer', match: 95, description: 'Design and develop software applications', salary: '$70k-150k', growth: '22%' },
        { title: 'Data Scientist', match: 90, description: 'Analyze data to extract insights and drive decisions', salary: '$80k-160k', growth: '36%' },
        { title: 'Cybersecurity Analyst', match: 85, description: 'Protect systems and data from cyber threats', salary: '$75k-140k', growth: '33%' },
        { title: 'AI/ML Engineer', match: 88, description: 'Develop artificial intelligence and machine learning solutions', salary: '$90k-180k', growth: '40%' },
        { title: 'DevOps Engineer', match: 82, description: 'Streamline development and deployment processes', salary: '$85k-160k', growth: '25%' }
      ],
      'Healthcare': [
        { title: 'Registered Nurse', match: 95, description: 'Provide direct patient care and medical support', salary: '$60k-120k', growth: '9%' },
        { title: 'Physical Therapist', match: 90, description: 'Help patients recover from injuries and improve mobility', salary: '$70k-130k', growth: '18%' },
        { title: 'Physician Assistant', match: 88, description: 'Provide medical care under physician supervision', salary: '$100k-180k', growth: '31%' },
        { title: 'Medical Assistant', match: 85, description: 'Support healthcare providers with administrative and clinical tasks', salary: '$35k-55k', growth: '16%' },
        { title: 'Occupational Therapist', match: 87, description: 'Help patients develop skills for daily living', salary: '$70k-120k', growth: '17%' }
      ],
      'Business': [
        { title: 'Financial Analyst', match: 95, description: 'Analyze financial data to guide business decisions', salary: '$60k-120k', growth: '6%' },
        { title: 'Marketing Manager', match: 90, description: 'Develop and execute marketing strategies', salary: '$70k-140k', growth: '10%' },
        { title: 'HR Manager', match: 85, description: 'Manage human resources and employee relations', salary: '$65k-130k', growth: '7%' },
        { title: 'Project Manager', match: 88, description: 'Plan and execute projects to achieve business goals', salary: '$70k-150k', growth: '8%' },
        { title: 'Business Analyst', match: 82, description: 'Analyze business processes and recommend improvements', salary: '$60k-120k', growth: '11%' }
      ],
      'Creative': [
        { title: 'Graphic Designer', match: 95, description: 'Create visual concepts and designs for various media', salary: '$40k-80k', growth: '3%' },
        { title: 'Content Writer', match: 90, description: 'Create engaging written content for various platforms', salary: '$35k-75k', growth: '4%' },
        { title: 'UX/UI Designer', match: 85, description: 'Design user-friendly digital interfaces', salary: '$60k-120k', growth: '13%' },
        { title: 'Digital Marketing Specialist', match: 88, description: 'Develop and execute digital marketing campaigns', salary: '$45k-90k', growth: '10%' },
        { title: 'Video Producer', match: 82, description: 'Create and edit video content for various purposes', salary: '$40k-85k', growth: '8%' }
      ],
      'Education': [
        { title: 'Elementary Teacher', match: 95, description: 'Educate young students in fundamental subjects', salary: '$40k-70k', growth: '4%' },
        { title: 'College Professor', match: 90, description: 'Teach college-level courses and conduct research', salary: '$60k-150k', growth: '12%' },
        { title: 'Training Specialist', match: 85, description: 'Develop and deliver training programs for organizations', salary: '$50k-95k', growth: '11%' },
        { title: 'Curriculum Developer', match: 88, description: 'Design educational materials and learning programs', salary: '$45k-85k', growth: '9%' },
        { title: 'Educational Administrator', match: 82, description: 'Manage educational institutions and programs', salary: '$70k-140k', growth: '8%' }
      ],
      'Engineering': [
        { title: 'Civil Engineer', match: 95, description: 'Design and oversee construction of infrastructure projects', salary: '$70k-140k', growth: '8%' },
        { title: 'Mechanical Engineer', match: 90, description: 'Design and develop mechanical systems and devices', salary: '$70k-150k', growth: '7%' },
        { title: 'Electrical Engineer', match: 85, description: 'Design electrical systems and equipment', salary: '$75k-150k', growth: '7%' },
        { title: 'Environmental Engineer', match: 88, description: 'Develop solutions to environmental problems', salary: '$65k-130k', growth: '8%' },
        { title: 'Aerospace Engineer', match: 82, description: 'Design aircraft, spacecraft, and related systems', salary: '$80k-160k', growth: '6%' }
      ],
      'Arts': [
        { title: 'Art Director', match: 95, description: 'Oversee visual style and creative direction', salary: '$50k-120k', growth: '5%' },
        { title: 'Musician/Composer', match: 90, description: 'Create and perform musical compositions', salary: '$30k-100k', growth: '3%' },
        { title: 'Photographer', match: 85, description: 'Capture and edit photographs for various purposes', salary: '$30k-80k', growth: '4%' },
        { title: 'Actor/Performer', match: 88, description: 'Perform in theater, film, television, or other media', salary: '$25k-150k', growth: '2%' },
        { title: 'Art Therapist', match: 82, description: 'Use art to help people heal and express themselves', salary: '$40k-80k', growth: '6%' }
      ],
      'Finance': [
        { title: 'Financial Advisor', match: 95, description: 'Help clients make informed financial decisions', salary: '$50k-150k', growth: '5%' },
        { title: 'Investment Banker', match: 90, description: 'Help companies raise capital and make investments', salary: '$80k-300k', growth: '4%' },
        { title: 'Accountant', match: 85, description: 'Prepare and examine financial records', salary: '$50k-100k', growth: '6%' },
        { title: 'Insurance Agent', match: 88, description: 'Sell insurance policies and help clients with claims', salary: '$40k-120k', growth: '5%' },
        { title: 'Loan Officer', match: 82, description: 'Evaluate and approve loan applications', salary: '$45k-100k', growth: '3%' }
      ],
      'Government': [
        { title: 'Public Administrator', match: 95, description: 'Manage government programs and policies', salary: '$50k-120k', growth: '5%' },
        { title: 'Policy Analyst', match: 90, description: 'Research and analyze government policies', salary: '$55k-110k', growth: '6%' },
        { title: 'Social Worker', match: 85, description: 'Help individuals and families in need', salary: '$40k-80k', growth: '12%' },
        { title: 'Urban Planner', match: 88, description: 'Plan and design communities and urban areas', salary: '$55k-110k', growth: '7%' },
        { title: 'Law Enforcement Officer', match: 82, description: 'Protect and serve the community', salary: '$45k-100k', growth: '3%' }
      ],
      'Non-Profit': [
        { title: 'Non-Profit Manager', match: 95, description: 'Oversee operations of non-profit organizations', salary: '$40k-90k', growth: '8%' },
        { title: 'Fundraising Coordinator', match: 90, description: 'Organize fundraising events and campaigns', salary: '$35k-75k', growth: '9%' },
        { title: 'Community Outreach Specialist', match: 85, description: 'Connect organizations with their communities', salary: '$35k-70k', growth: '10%' },
        { title: 'Grant Writer', match: 88, description: 'Write proposals to secure funding for programs', salary: '$40k-80k', growth: '11%' },
        { title: 'Volunteer Coordinator', match: 82, description: 'Recruit and manage volunteers for programs', salary: '$35k-65k', growth: '9%' }
      ]
    };

    recommendations.push(...careerMap[topCategory] || []);
    
    // Add recommendations from second category if available
    if (sortedCategories[1] && sortedCategories[1].score > 0) {
      const secondCategory = sortedCategories[1].category;
      recommendations.push(...(careerMap[secondCategory] || []).slice(0, 2));
    }

    return {
      topCategory,
      scores: sortedCategories,
      recommendations: recommendations.slice(0, 5),
      totalQuestions: quizQuestions.length,
      answeredQuestions: Object.keys(answers).length
    };
  }, [answers, quizQuestions]);

  const handleSubmitQuiz = useCallback(() => {
    const quizResults = calculateResults();
    setResults(quizResults);
    setShowResults(true);
    setQuizStarted(false);
  }, [calculateResults]);

  // Timer effect
  useEffect(() => {
    let timer;
    if (quizStarted && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && quizStarted) {
      handleSubmitQuiz();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, handleSubmitQuiz]);

  const startQuiz = () => {
    setQuizStarted(true);
    setTimeLeft(30 * 60); // 30 minutes for comprehensive assessment
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
    setShowResults(false);
  };

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleAnswer = (answer) => {
    setAnswers(prev => ({
      ...prev,
      [quizQuestions[currentQuestion].id]: answer
    }));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  if (showResults && results) {
    return (
      <Suspense fallback={
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        </div>
      }>
        <QuizResults 
          results={results} 
          onRetakeQuiz={() => {
            setShowResults(false);
            setResults(null);
            setCurrentQuestion(0);
            setAnswers({});
          }}
        />
      </Suspense>
    );
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-6xl mb-6">🧠</div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                AI Career Assessment
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                Discover your ideal career path with our comprehensive assessment. Answer 20 carefully crafted questions covering your personality, skills, values, and interests to get personalized career recommendations.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                  <div className="text-2xl mb-2">⏱️</div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Quick & Easy</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Takes only 15-20 minutes to complete</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
                  <div className="text-2xl mb-2">🎯</div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Personalized</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Get tailored career recommendations</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6">
                  <div className="text-2xl mb-2">📊</div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI-Powered</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Advanced analysis of your responses</p>
                </div>
              </div>

              <button
                onClick={startQuiz}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold py-4 px-8 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Start Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = quizQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </h1>
              <div className="text-right">
                <div className="text-sm text-gray-600 dark:text-gray-300">Time Remaining</div>
                <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                  {formatTime(timeLeft)}
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className="glass-card rounded-xl p-8 mb-8 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                <span className="text-white text-xl">{currentQ.icon}</span>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {currentQ.question}
              </h2>
            </div>

            {currentQ.type === 'multiple-choice' && (
              <div className="space-y-3">
                {currentQ.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-[1.02] ${
                      answers[currentQ.id] === index
                        ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-blue-700 dark:text-blue-300 shadow-lg'
                        : 'border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${
                        answers[currentQ.id] === index
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300 dark:border-gray-600'
                      }`}>
                        {answers[currentQ.id] === index && (
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="font-medium">{option}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {currentQ.type === 'likert-scale' && (
              <div className="space-y-6">
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-6">
                  <span className="font-medium">{currentQ.scale.labels[0]}</span>
                  <span className="font-medium">{currentQ.scale.labels[currentQ.scale.labels.length - 1]}</span>
                </div>
                <div className="flex justify-between items-center">
                  {Array.from({ length: currentQ.scale.max - currentQ.scale.min + 1 }, (_, i) => {
                    const value = i + currentQ.scale.min;
                    return (
                      <div key={value} className="flex flex-col items-center">
                        <button
                          onClick={() => handleAnswer(value)}
                          className={`w-14 h-14 rounded-full border-2 transition-all duration-300 transform hover:scale-110 ${
                            answers[currentQ.id] === value
                              ? 'border-blue-500 bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                              : 'border-gray-300 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                          }`}
                        >
                          {value}
                        </button>
                        <span className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center max-w-16">
                          {currentQ.scale.labels[i]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {currentQ.type === 'slider' && (
              <div className="space-y-6">
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-6">
                  <span className="font-medium">{currentQ.scale.labels[0]}</span>
                  <span className="font-medium">{currentQ.scale.labels[1]}</span>
                </div>
                <div className="px-4">
                  <input
                    type="range"
                    min={currentQ.scale.min}
                    max={currentQ.scale.max}
                    value={answers[currentQ.id] || currentQ.scale.min}
                    onChange={(e) => handleAnswer(parseInt(e.target.value))}
                    className="w-full h-3 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #3b82f6 0%, #8b5cf6 100%)`
                    }}
                  />
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-xl font-bold shadow-lg">
                    {answers[currentQ.id] || currentQ.scale.min}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    Current selection
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-medium flex items-center"
            >
              <span className="mr-2">←</span>
              Previous
            </button>
            
            <div className="text-center">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                Progress
              </div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                {currentQuestion + 1} / {quizQuestions.length}
              </div>
            </div>
            
            <button
              onClick={nextQuestion}
              disabled={answers[currentQ.id] === undefined}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-medium flex items-center transform hover:scale-105"
            >
              {currentQuestion === quizQuestions.length - 1 ? 'Finish Assessment' : 'Next'}
              <span className="ml-2">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;