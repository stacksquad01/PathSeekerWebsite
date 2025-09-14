const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  questions: [{
    id: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    question: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['multiple-choice', 'likert'],
      required: true
    },
    options: [{
      value: String,
      label: String,
      weight: mongoose.Schema.Types.Mixed
    }],
    scale: {
      min: Number,
      max: Number,
      labels: [String]
    },
    weight: mongoose.Schema.Types.Mixed
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Quiz', quizSchema);
