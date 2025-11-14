import React from 'react';

const Progress = ({ 
  questions, 
  currentQuestionIndex, 
  userAnswers, 
  onQuestionClick 
}) => {
  return (
    <div className="progress-section">
      <h3>Quiz Progress</h3>
      <div className="progress-list">
        {questions.map((question, index) => (
          <div
            key={question.id}
            className={`progress-item ${
              index === currentQuestionIndex ? 'current' : ''
            } ${userAnswers[index] !== null ? 'completed' : ''}`}
            onClick={() => onQuestionClick(index)}
          >
            Q{question.id}: {question.question.substring(0, 30)}...
          </div>
        ))}
      </div>
      <div className="score-section">
        <div>
          Score: <span className="score">
            {userAnswers.filter((answer, index) => {
              const question = questions[index];
              if (question.type === 'mcq') {
                return answer === question.correctAnswer;
              }
              return answer !== null && answer !== '';
            }).length}
          </span>/{questions.length}
        </div>
      </div>
    </div>
  );
};

export default Progress;