import React, { useState } from 'react';
import Question from './Question';
import Progress from './Progress';
import Navigation from './Navigation';

const Quiz = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState(Array(questions.length).fill(null));
  const [showCorrections, setShowCorrections] = useState(Array(questions.length).fill(false));

  const handleAnswer = (questionIndex, answer) => {
    const newAnswers = [...userAnswers];
    newAnswers[questionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleShowCorrection = (questionIndex) => {
    const newShowCorrections = [...showCorrections];
    newShowCorrections[questionIndex] = true;
    setShowCorrections(newShowCorrections);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleQuestionClick = (index) => {
    setCurrentQuestionIndex(index);
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="quiz-container">
      <div className="questions-section">
        <Question
          question={currentQuestion}
          userAnswer={userAnswers[currentQuestionIndex]}
          onAnswer={handleAnswer}
          showCorrection={showCorrections[currentQuestionIndex]}
          questionIndex={currentQuestionIndex}
        />
        
        <div className="question-controls">
          <button 
            className="check-answer-button"
            onClick={() => handleShowCorrection(currentQuestionIndex)}
          >
            Check Answer
          </button>
        </div>

        <Navigation
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          onPrevious={handlePreviousQuestion}
          onNext={handleNextQuestion}
        />
      </div>

      <Progress
        questions={questions}
        currentQuestionIndex={currentQuestionIndex}
        userAnswers={userAnswers}
        onQuestionClick={handleQuestionClick}
      />
    </div>
  );
};

export default Quiz;