import React, { useState, useEffect } from 'react';
import './QuestionPopup.css';

const QuestionPopup = ({ isOpen, question, onClose, onCorrectAnswer, onWrongAnswer, validateAnswer, currentCell }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [showWrongAnimation, setShowWrongAnimation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset state when popup opens/closes
  useEffect(() => {
    if (isOpen) {
      setUserAnswer('');
      setShowWrongAnimation(false);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userAnswer.trim() || isSubmitting) return;

    setIsSubmitting(true);
    
    try {
      // Validate answer using API
      const isCorrect = await validateAnswer(currentCell.number, userAnswer);
      
      if (isCorrect) {
        // Correct answer - close popup and mark cell as selected
        setTimeout(() => {
          onCorrectAnswer();
          onClose();
        }, 500);
      } else {
        // Wrong answer - show animation and keep popup open
        setShowWrongAnimation(true);
        onWrongAnswer();
        
        // Reset animation after 1 second
        setTimeout(() => {
          setShowWrongAnimation(false);
          setIsSubmitting(false);
        }, 1000);
      }
    } catch (error) {
      console.error('Error validating answer:', error);
      alert('Failed to validate answer. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={handleClose}>
      <div 
        className={`popup-content ${showWrongAnimation ? 'wrong-answer' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-button" onClick={handleClose} disabled={isSubmitting}>
          ×
        </button>
        
        <div className="question-header">
          <h3>Question for Number {question.number}</h3>
        </div>
        
        <div className="question-text">
          <p>{question.question}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="answer-form">
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Enter your answer..."
            className="answer-input"
            disabled={isSubmitting}
            autoFocus
          />
          
          <div className="button-group">
            <button 
              type="submit" 
              className="submit-button"
              disabled={!userAnswer.trim() || isSubmitting}
            >
              {isSubmitting ? 'Checking...' : 'Submit Answer'}
            </button>
          </div>
        </form>
        
        {showWrongAnimation && (
          <div className="wrong-answer-message">
            ❌ Wrong answer! Try again.
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionPopup;
