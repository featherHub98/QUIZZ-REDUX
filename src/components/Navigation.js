import React from 'react';

const Navigation = ({ 
  currentQuestionIndex, 
  totalQuestions, 
  onPrevious, 
  onNext 
}) => {
  return (
    <div className="navigation">
      <button 
        className="nav-button prev" 
        onClick={onPrevious}
        disabled={currentQuestionIndex === 0}
      >
        Previous Question
      </button>
      
      <div className="nav-info">
        Question {currentQuestionIndex + 1} of {totalQuestions}
      </div>
      
      <button 
        className="nav-button next" 
        onClick={onNext}
        disabled={currentQuestionIndex === totalQuestions - 1}
      >
        Next Question
      </button>
    </div>
  );
};

export default Navigation;