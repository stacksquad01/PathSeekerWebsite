const mongoose = require('mongoose');

const quizAttemptSchema = new mongoose.Schema({
  quiz: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  answers: {
    type: Map,
    of: mongoose.Schema.Types.Mixed,
    required: true
  },
  results: {
    scores: mongoose.Schema.Types.Mixed,
    topCategories: [[String, Number]],
    recommendations: [{
      title: String,
      description: String,
      salary: String,
      demand: String
    }],
    completedAt: Date,
    totalQuestions: Number
  },
  completedAt: {
    type: Date,
    default: Date.now
  },
  score: {
    type: Number,
    min: 0,
    max: 100
  }
}, {
  timestamps: true
});

// Index for efficient queries
quizAttemptSchema.index({ user: 1, completedAt: -1 });
quizAttemptSchema.index({ quiz: 1, user: 1 });

module.exports = mongoose.model('QuizAttempt', quizAttemptSchema);
