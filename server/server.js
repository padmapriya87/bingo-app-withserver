const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Load questions from JSON file
const questionsPath = path.join(__dirname, 'questions.json');
let questions = {};

try {
  const questionsData = fs.readFileSync(questionsPath, 'utf8');
  questions = JSON.parse(questionsData);
  console.log('Questions loaded successfully');
} catch (error) {
  console.error('Error loading questions:', error);
  process.exit(1);
}

// API Routes

// GET /api/getquestion/:number - Get question for a specific number
app.get('/api/getquestion/:number', (req, res) => {
  try {
    const { number } = req.params;
    
    // Validate number parameter
    if (!number || isNaN(number) || number < 1 || number > 24) {
      return res.status(400).json({
        success: false,
        error: 'Invalid number. Must be between 1 and 24.'
      });
    }
    
    const questionData = questions[number];
    
    if (!questionData) {
      return res.status(404).json({
        success: false,
        error: 'Question not found for the given number.'
      });
    }
    
    // Return question without the answer for security
    res.json({
      success: true,
      data: {
        number: parseInt(number),
        question: questionData.question
      }
    });
    
  } catch (error) {
    console.error('Error getting question:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// POST /api/validateanswer - Validate an answer
app.post('/api/validateanswer', (req, res) => {
  try {
    const { number, answer } = req.body;
    
    // Validate required fields
    if (!number || !answer) {
      return res.status(400).json({
        success: false,
        error: 'Number and answer are required.'
      });
    }
    
    // Validate number
    if (isNaN(number) || number < 1 || number > 24) {
      return res.status(400).json({
        success: false,
        error: 'Invalid number. Must be between 1 and 24.'
      });
    }
    
    const questionData = questions[number.toString()];
    
    if (!questionData) {
      return res.status(404).json({
        success: false,
        error: 'Question not found for the given number.'
      });
    }
    
    // Validate answer (case-insensitive, trimmed)
    const isCorrect = answer.toString().toLowerCase().trim() === 
                     questionData.answer.toLowerCase().trim();
    
    res.json({
      success: true,
      data: {
        isCorrect: isCorrect,
        correctAnswer: isCorrect ? questionData.answer : null
      }
    });
    
  } catch (error) {
    console.error('Error validating answer:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Bingo API server is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Bingo API server running on port ${PORT}`);
  console.log(`📚 Loaded ${Object.keys(questions).length} questions`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
