import React, { useState, useEffect } from 'react';
import './BingoBoard.css';
import QuestionPopup from './QuestionPopup';
import Confetti from 'react-confetti';

const BingoBoard = () => {
  const [board, setBoard] = useState([]);
  const [selectedCells, setSelectedCells] = useState(new Set());
  const [popupOpen, setPopupOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [currentCell, setCurrentCell] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({ width: 0, height: 0 });
  const [loading, setLoading] = useState(false);

  // API base URL
  const API_BASE_URL = 'http://localhost:5000/api';

  // API functions
  const getQuestion = async (number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/getquestion/${number}`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch question');
      }
      
      return data.data;
    } catch (error) {
      console.error('Error fetching question:', error);
      throw error;
    }
  };

  const validateAnswer = async (number, answer) => {
    try {
      const response = await fetch(`${API_BASE_URL}/validateanswer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ number, answer }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to validate answer');
      }
      
      return data.data.isCorrect;
    } catch (error) {
      console.error('Error validating answer:', error);
      throw error;
    }
  };

  // Generate random numbers 1-24 for the board
  const generateRandomNumbers = () => {
    const numbers = [];
    const usedNumbers = new Set();
    
    // Generate 24 unique random numbers between 1 and 24
    while (numbers.length < 24) {
      const randomNum = Math.floor(Math.random() * 24) + 1;
      if (!usedNumbers.has(randomNum)) {
        usedNumbers.add(randomNum);
        numbers.push(randomNum);
      }
    }
    
    return numbers;
  };

  // Track window dimensions for confetti
  useEffect(() => {
    const updateDimensions = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Initialize the board
  useEffect(() => {
    const numbers = generateRandomNumbers();
    const newBoard = [];
    
    // Create 5x5 board
    for (let row = 0; row < 5; row++) {
      const boardRow = [];
      for (let col = 0; col < 5; col++) {
        if (row === 2 && col === 2) {
          // Center cell displays X
          boardRow.push('X');
        } else {
          // Use the next number from our random array
          const numberIndex = row * 5 + col - (row > 2 ? 1 : 0);
          boardRow.push(numbers[numberIndex]);
        }
      }
      newBoard.push(boardRow);
    }
    
    setBoard(newBoard);
    
    // Auto-select the center cell
    setSelectedCells(new Set(['2-2']));
  }, []);

  // Handle cell click
  const handleCellClick = async (row, col) => {
    // Don't allow clicking the center cell (X)
    if (row === 2 && col === 2) {
      return;
    }
    
    const cellKey = `${row}-${col}`;
    const cellNumber = board[row][col];
    
    // Don't allow clicking already selected cells
    if (selectedCells.has(cellKey)) {
      return;
    }
    
    // Don't allow clicking if already loading
    if (loading) {
      return;
    }
    
    try {
      setLoading(true);
      
      // Fetch question from API
      const questionData = await getQuestion(cellNumber);
      
      // Show popup with question for this cell
      setCurrentCell({ row, col, cellKey, number: cellNumber });
      setCurrentQuestion(questionData);
      setPopupOpen(true);
      
    } catch (error) {
      console.error('Error loading question:', error);
      alert('Failed to load question. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Check for win conditions (row or column)
  const checkForWin = (newSelectedCells) => {
    // Check rows
    for (let row = 0; row < 5; row++) {
      let rowComplete = true;
      for (let col = 0; col < 5; col++) {
        const cellKey = `${row}-${col}`;
        if (!newSelectedCells.has(cellKey)) {
          rowComplete = false;
          break;
        }
      }
      if (rowComplete) {
        return { type: 'row', index: row };
      }
    }

    // Check columns
    for (let col = 0; col < 5; col++) {
      let colComplete = true;
      for (let row = 0; row < 5; row++) {
        const cellKey = `${row}-${col}`;
        if (!newSelectedCells.has(cellKey)) {
          colComplete = false;
          break;
        }
      }
      if (colComplete) {
        return { type: 'column', index: col };
      }
    }

    return null;
  };

  // Handle correct answer
  const handleCorrectAnswer = () => {
    if (currentCell) {
      const newSelectedCells = new Set([...selectedCells, currentCell.cellKey]);
      setSelectedCells(newSelectedCells);
      
      // Check for win condition
      const winResult = checkForWin(newSelectedCells);
      if (winResult) {
        // Show confetti celebration
        setShowConfetti(true);
        
        // Show alert
        const winMessage = winResult.type === 'row' 
          ? `🎉 BINGO! Row ${winResult.index + 1} is complete! 🎉`
          : `🎉 BINGO! Column ${winResult.index + 1} is complete! 🎉`;
        
        setTimeout(() => {
          alert(winMessage);
        }, 500);
        
        // Stop confetti after 5 seconds
        setTimeout(() => {
          setShowConfetti(false);
        }, 5000);
      }
    }
  };

  // Handle wrong answer (just for logging/analytics if needed)
  const handleWrongAnswer = () => {
    // Could add analytics or other logic here
    console.log('Wrong answer for cell:', currentCell);
  };

  // Handle popup close
  const handlePopupClose = () => {
    setPopupOpen(false);
    setCurrentQuestion(null);
    setCurrentCell(null);
  };

  // Reset the board
  const resetBoard = () => {
    // Auto-select the center cell on reset
    setSelectedCells(new Set(['2-2']));
    setShowConfetti(false);
    
    const numbers = generateRandomNumbers();
    const newBoard = [];
    
    for (let row = 0; row < 5; row++) {
      const boardRow = [];
      for (let col = 0; col < 5; col++) {
        if (row === 2 && col === 2) {
          boardRow.push('X');
        } else {
          const numberIndex = row * 5 + col - (row > 2 ? 1 : 0);
          boardRow.push(numbers[numberIndex]);
        }
      }
      newBoard.push(boardRow);
    }
    
    setBoard(newBoard);
  };

  return (
    <div className="bingo-container">
      {showConfetti && (
        <Confetti
          width={windowDimensions.width}
          height={windowDimensions.height}
          recycle={false}
          numberOfPieces={200}
          gravity={0.3}
        />
      )}
      <h1>Bingo Board</h1>
      {loading && (
        <div className="loading-indicator">
          <div className="spinner"></div>
          <p>Loading question...</p>
        </div>
      )}
      <div className="bingo-board">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="bingo-row">
            {row.map((cell, colIndex) => {
              const cellKey = `${rowIndex}-${colIndex}`;
              const isSelected = selectedCells.has(cellKey);
              const isCenter = rowIndex === 2 && colIndex === 2;
              
              return (
                <div
                  key={colIndex}
                  className={`bingo-cell ${isSelected ? 'selected' : ''} ${isCenter ? 'center-cell' : ''}`}
                  onClick={() => handleCellClick(rowIndex, colIndex)}
                >
                  {cell}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <button className="reset-button" onClick={resetBoard}>
        New Game
      </button>
      
      <QuestionPopup
        isOpen={popupOpen}
        question={currentQuestion}
        onClose={handlePopupClose}
        onCorrectAnswer={handleCorrectAnswer}
        onWrongAnswer={handleWrongAnswer}
        validateAnswer={validateAnswer}
        currentCell={currentCell}
      />
    </div>
  );
};

export default BingoBoard;
