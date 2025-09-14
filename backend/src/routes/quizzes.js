const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');

// Get all quizzes
router.get('/', async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate('questions');
    res.json({
      success: true,
      data: { quizzes }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quizzes',
      error: error.message
    });
  }
});

// Get quiz by ID
router.get('/:id', async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('questions');
    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found'
      });
    }
    res.json({
      success: true,
      data: { quiz }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quiz',
      error: error.message
    });
  }
});

// Submit quiz attempt
router.post('/:id/attempt', async (req, res) => {
  try {
    const { answers, userId } = req.body;
    const quizId = req.params.id;

    // Calculate results based on answers
    const results = calculateQuizResults(answers);

    // Save quiz attempt
    const quizAttempt = new QuizAttempt({
      quiz: quizId,
      user: userId,
      answers,
      results,
      completedAt: new Date()
    });

    await quizAttempt.save();

    res.json({
      success: true,
      message: 'Quiz submitted successfully',
      data: { 
        attemptId: quizAttempt._id,
        results 
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting quiz',
      error: error.message
    });
  }
});

// Get user's quiz attempts
router.get('/user/:userId/attempts', async (req, res) => {
  try {
    const attempts = await QuizAttempt.find({ user: req.params.userId })
      .populate('quiz')
      .sort({ completedAt: -1 });

    res.json({
      success: true,
      data: { attempts }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quiz attempts',
      error: error.message
    });
  }
});

// Get specific quiz attempt
router.get('/attempts/:attemptId', async (req, res) => {
  try {
    const attempt = await QuizAttempt.findById(req.params.attemptId)
      .populate('quiz');

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: 'Quiz attempt not found'
      });
    }

    res.json({
      success: true,
      data: { attempt }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quiz attempt',
      error: error.message
    });
  }
});

// Calculate quiz results based on answers
function calculateQuizResults(answers) {
  const scores = {};
  const careerDatabase = {
    tech: [
      { title: "Software Engineer", description: "Design and develop software applications", salary: "$70,000 - $150,000", demand: "High" },
      { title: "Data Scientist", description: "Analyze complex data to help organizations make decisions", salary: "$80,000 - $160,000", demand: "Very High" },
      { title: "Cybersecurity Analyst", description: "Protect organizations from cyber threats", salary: "$75,000 - $140,000", demand: "High" },
      { title: "DevOps Engineer", description: "Manage infrastructure and deployment pipelines", salary: "$85,000 - $160,000", demand: "High" },
      { title: "Product Manager", description: "Lead product development and strategy", salary: "$90,000 - $180,000", demand: "High" }
    ],
    business: [
      { title: "Management Consultant", description: "Help organizations improve performance", salary: "$100,000 - $200,000", demand: "High" },
      { title: "Financial Analyst", description: "Analyze financial data and trends", salary: "$60,000 - $120,000", demand: "Medium" },
      { title: "Marketing Manager", description: "Develop and execute marketing strategies", salary: "$70,000 - $140,000", demand: "High" },
      { title: "Operations Manager", description: "Oversee daily operations and processes", salary: "$80,000 - $150,000", demand: "Medium" },
      { title: "Sales Director", description: "Lead sales teams and strategies", salary: "$90,000 - $200,000", demand: "High" }
    ],
    healthcare: [
      { title: "Registered Nurse", description: "Provide direct patient care", salary: "$50,000 - $90,000", demand: "Very High" },
      { title: "Physical Therapist", description: "Help patients recover from injuries", salary: "$70,000 - $100,000", demand: "High" },
      { title: "Healthcare Administrator", description: "Manage healthcare facilities", salary: "$80,000 - $150,000", demand: "Medium" },
      { title: "Physician Assistant", description: "Provide medical care under physician supervision", salary: "$90,000 - $130,000", demand: "Very High" },
      { title: "Medical Researcher", description: "Conduct medical research and clinical trials", salary: "$70,000 - $120,000", demand: "High" }
    ],
    creative: [
      { title: "Graphic Designer", description: "Create visual content for various media", salary: "$40,000 - $80,000", demand: "Medium" },
      { title: "UX/UI Designer", description: "Design user experiences for digital products", salary: "$60,000 - $120,000", demand: "High" },
      { title: "Content Creator", description: "Create engaging content for digital platforms", salary: "$30,000 - $100,000", demand: "High" },
      { title: "Video Producer", description: "Create and edit video content", salary: "$45,000 - $90,000", demand: "Medium" },
      { title: "Creative Director", description: "Lead creative teams and vision", salary: "$80,000 - $150,000", demand: "Medium" }
    ],
    science: [
      { title: "Research Scientist", description: "Conduct scientific research", salary: "$60,000 - $120,000", demand: "Medium" },
      { title: "Environmental Scientist", description: "Study environmental issues and solutions", salary: "$50,000 - $100,000", demand: "High" },
      { title: "Biomedical Engineer", description: "Design medical devices and equipment", salary: "$70,000 - $130,000", demand: "High" },
      { title: "Data Analyst", description: "Analyze data to help organizations make decisions", salary: "$55,000 - $110,000", demand: "High" },
      { title: "Laboratory Technician", description: "Support scientific research and testing", salary: "$40,000 - $70,000", demand: "Medium" }
    ],
    education: [
      { title: "Teacher", description: "Educate students in various subjects", salary: "$40,000 - $80,000", demand: "High" },
      { title: "Curriculum Developer", description: "Design educational programs and materials", salary: "$50,000 - $90,000", demand: "Medium" },
      { title: "Educational Administrator", description: "Manage educational institutions", salary: "$70,000 - $120,000", demand: "Medium" },
      { title: "Training Specialist", description: "Develop and deliver training programs", salary: "$45,000 - $85,000", demand: "Medium" },
      { title: "Academic Researcher", description: "Conduct research in educational fields", salary: "$60,000 - $100,000", demand: "Low" }
    ]
  };

  // Define question weights and categories
  const questionWeights = {
    1: { // Work environment
      "office": { "business": 3, "tech": 2 },
      "remote": { "tech": 3, "creative": 2 },
      "field": { "healthcare": 3, "science": 2 },
      "lab": { "science": 3, "healthcare": 2 },
      "studio": { "creative": 3, "design": 2 }
    },
    2: { // Activities
      "problem-solving": { "tech": 3, "science": 2, "engineering": 3 },
      "creative": { "creative": 3, "design": 3 },
      "helping": { "healthcare": 3, "education": 3, "social": 2 },
      "analyzing": { "business": 3, "science": 2, "tech": 2 },
      "leading": { "business": 3, "management": 3 }
    },
    3: { // Values
      "stability": { "business": 2, "government": 3 },
      "impact": { "healthcare": 3, "education": 3, "social": 3 },
      "innovation": { "tech": 3, "science": 3 },
      "creativity": { "creative": 3, "design": 3 },
      "growth": { "tech": 2, "science": 2, "education": 2 }
    },
    4: { // Work style
      "independent": { "tech": 2, "creative": 2, "science": 2 },
      "collaborative": { "business": 2, "healthcare": 2, "education": 2 },
      "structured": { "business": 3, "government": 3 },
      "flexible": { "creative": 3, "tech": 2 },
      "fast-paced": { "tech": 2, "business": 2, "startup": 3 }
    },
    5: { // School subjects
      "math-science": { "science": 3, "engineering": 3, "tech": 2 },
      "arts": { "creative": 3, "education": 2, "media": 2 },
      "social": { "education": 2, "government": 2, "social": 2 },
      "business": { "business": 3, "finance": 3 },
      "health": { "healthcare": 3, "science": 2 }
    },
    6: { // Technology interest (likert scale)
      "tech": 1
    },
    7: { // Work-life balance (likert scale)
      "work-life": 1
    },
    8: { // Problem types
      "technical": { "tech": 3, "engineering": 3 },
      "human": { "healthcare": 2, "education": 2, "social": 3 },
      "creative": { "creative": 3, "design": 3 },
      "business": { "business": 3, "management": 2 },
      "research": { "science": 3, "research": 3 }
    },
    9: { // Deadline handling
      "thrive": { "business": 2, "tech": 2, "startup": 3 },
      "plan": { "business": 3, "government": 2, "education": 2 },
      "collaborate": { "healthcare": 2, "education": 2, "social": 2 },
      "creative": { "creative": 3, "design": 2, "research": 2 },
      "flexible": { "tech": 2, "business": 2, "consulting": 3 }
    },
    10: { // Motivation
      "recognition": { "business": 2, "tech": 2, "sales": 3 },
      "learning": { "tech": 2, "science": 2, "education": 2 },
      "helping": { "healthcare": 3, "education": 3, "social": 3 },
      "creating": { "creative": 3, "tech": 2, "science": 2 },
      "security": { "business": 2, "government": 2, "finance": 2 }
    }
  };

  // Calculate scores for each career category
  Object.keys(answers).forEach(questionId => {
    const answer = answers[questionId];
    const weights = questionWeights[questionId];
    
    if (weights) {
      if (typeof weights === 'object' && !weights[answer]) {
        // Likert scale questions
        Object.keys(weights).forEach(category => {
          scores[category] = (scores[category] || 0) + (answer * weights[category]);
        });
      } else if (weights[answer]) {
        // Multiple choice questions
        Object.keys(weights[answer]).forEach(category => {
          scores[category] = (scores[category] || 0) + weights[answer][category];
        });
      }
    }
  });

  // Get top 3 career categories
  const sortedCategories = Object.entries(scores)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3);

  // Generate career recommendations based on top categories
  const recommendations = [];
  sortedCategories.forEach(([category, score]) => {
    if (careerDatabase[category]) {
      recommendations.push(...careerDatabase[category].slice(0, 2));
    }
  });

  return {
    scores,
    topCategories: sortedCategories,
    recommendations: recommendations.slice(0, 6),
    completedAt: new Date(),
    totalQuestions: Object.keys(answers).length
  };
}

module.exports = router;
