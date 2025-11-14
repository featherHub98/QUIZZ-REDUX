import React from 'react';
import Quiz from './components/Quiz';
import { quizData } from './data/quizData';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>Redux & React-Redux Comprehensive Quiz</h1>
          <p>Test your knowledge and get instant corrections</p>
        </div>
        <Quiz questions={quizData} />
      </div>
    </div>
  );
}

export default App;