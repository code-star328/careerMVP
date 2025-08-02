import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Target, Clock, CheckCircle, Brain } from 'lucide-react';

const mockQuestions = [
  {
    id: 1,
    question: "When approaching a complex problem, I prefer to:",
    options: [
      "Break it down into systematic steps",
      "Look for patterns and connections",
      "Consider multiple perspectives simultaneously",
      "Dive in and learn through experimentation"
    ]
  },
  {
    id: 2,
    question: "In team environments, I naturally tend to:",
    options: [
      "Organize tasks and coordinate efforts",
      "Generate creative solutions and ideas",
      "Facilitate communication and harmony",
      "Challenge assumptions and push boundaries"
    ]
  },
  {
    id: 3,
    question: "When learning something new, I am most motivated by:",
    options: [
      "Understanding the underlying principles",
      "Seeing practical applications",
      "Connecting with others' experiences",
      "Exploring innovative possibilities"
    ]
  },
  {
    id: 4,
    question: "My ideal work environment would emphasize:",
    options: [
      "Clear structures and defined processes",
      "Flexibility and creative freedom",
      "Collaborative relationships",
      "Continuous change and challenges"
    ]
  },
  {
    id: 5,
    question: "When making decisions, I rely most heavily on:",
    options: [
      "Data analysis and logical reasoning",
      "Intuition and past experiences",
      "Input from trusted colleagues",
      "Potential for future innovation"
    ]
  }
];

const Assessment: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes in seconds

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAnswer = (optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [mockQuestions[currentQuestion].id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100;

  if (isCompleted) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="bg-green-100 p-4 rounded-full w-fit mx-auto mb-6">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Assessment Complete!
          </h1>
          
          <p className="text-xl text-gray-600 mb-8">
            Thank you for completing the Genius Factor Assessment. Your results are being processed using our AI-powered analysis engine.
          </p>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl mb-8">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <Brain className="h-8 w-8 text-blue-600" />
              <div className="text-left">
                <div className="font-semibold text-gray-900">AI Analysis in Progress</div>
                <div className="text-sm text-gray-600">Mapping your responses to 9 Genius Factors</div>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full animate-pulse" style={{width: '75%'}}></div>
            </div>
          </div>
          
          <button 
            onClick={() => window.location.href = '/employee/profile'}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
          >
            View Your Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Genius Factor Assessment</h1>
              <p className="text-gray-600">Question {currentQuestion + 1} of {mockQuestions.length}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <Clock className="h-5 w-5" />
              <span className="font-medium">{formatTime(timeRemaining)}</span>
            </div>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{width: `${progress}%`}}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">
          {mockQuestions[currentQuestion].question}
        </h2>
        
        <div className="space-y-4 mb-8">
          {mockQuestions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-300 ${
                answers[mockQuestions[currentQuestion].id] === index
                  ? 'border-blue-500 bg-blue-50 text-blue-900'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  answers[mockQuestions[currentQuestion].id] === index
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                }`}>
                  {answers[mockQuestions[currentQuestion].id] === index && (
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="text-lg">{option}</span>
              </div>
            </button>
          ))}
        </div>
        
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              currentQuestion === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Previous</span>
          </button>
          
          <button
            onClick={handleNext}
            disabled={answers[mockQuestions[currentQuestion].id] === undefined}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              answers[mockQuestions[currentQuestion].id] === undefined
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white transform hover:scale-105'
            }`}
          >
            <span>{currentQuestion === mockQuestions.length - 1 ? 'Complete' : 'Next'}</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;