import React from 'react';

const Question = ({ 
  question, 
  userAnswer, 
  onAnswer, 
  showCorrection, 
  questionIndex 
}) => {
  const handleOptionClick = (optionIndex) => {
    onAnswer(questionIndex, optionIndex);
  };

  const handleTextAnswer = (value) => {
    onAnswer(questionIndex, value);
  };

  return (
    <div className={`question ${showCorrection ? 'show-correction' : ''}`}>
      <div className="question-number">Question {question.id}</div>
      <div className="question-text">{question.question}</div>
      
      {question.code && (
        <pre className="code-block">
          <code>{question.code}</code>
        </pre>
      )}

      {question.type === 'mcq' ? (
        <div className="options">
          {question.options.map((option, index) => (
            <div
              key={index}
              className={`option ${userAnswer === index ? 'selected' : ''}`}
              onClick={() => handleOptionClick(index)}
            >
              {String.fromCharCode(65 + index)}) {option}
            </div>
          ))}
        </div>
      ) : (
        <textarea
          className="answer-input"
          value={userAnswer || ''}
          onChange={(e) => handleTextAnswer(e.target.value)}
          placeholder="Type your answer here..."
        />
      )}

      {showCorrection && (
        <div className="correction">
          <div className="correct-answer">
            {typeof question.answer === 'string' 
              ? question.answer.split('\n').map((line, i) => (
                  <div key={i}>{line}</div>
                ))
              : question.answer
            }
          </div>
          <div className="explanation">{question.explanation}</div>
        </div>
      )}
    </div>
  );
};

export default Question;