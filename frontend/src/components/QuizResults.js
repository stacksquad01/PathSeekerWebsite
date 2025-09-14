import React from 'react';

const QuizResults = ({ results, onRetakeQuiz }) => {
  if (!results) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Your Career Assessment Results
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Based on your responses, here are your personalized career recommendations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Top Category */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Top Match
                </h2>
                <div className="text-center">
                  <div className="text-4xl mb-2">🏆</div>
                  <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    {results.topCategory}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    This field aligns best with your interests and preferences
                  </p>
                </div>
              </div>

              {/* Quiz Stats */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Quiz Statistics
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Questions Answered:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {results.answeredQuestions}/{results.totalQuestions}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Completion Rate:</span>
                    <span className="font-semibold text-green-600">
                      {Math.round((results.answeredQuestions / results.totalQuestions) * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Career Recommendations */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Recommended Careers
                </h2>
                <div className="space-y-4">
                  {results.recommendations.map((career, index) => (
                    <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow duration-300">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {career.title}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <div className="text-sm text-gray-600 dark:text-gray-300">
                            {career.match}% match
                          </div>
                          <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${career.match}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {career.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interest Profile */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Your Interest Profile
                </h3>
                <div className="space-y-3">
                  {results.scores.map(({ category, score }, index) => (
                    <div key={category} className="flex items-center justify-between">
                      <span className="text-gray-700 dark:text-gray-300">{category}</span>
                      <div className="flex items-center space-x-3">
                        <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(score / Math.max(...results.scores.map(s => s.score))) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white w-8">
                          {score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="text-center mt-8 space-x-4">
            <button
              onClick={onRetakeQuiz}
              className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300"
            >
              Retake Quiz
            </button>
            <button
              onClick={() => window.location.href = '/careers'}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
            >
              Explore Careers
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;
