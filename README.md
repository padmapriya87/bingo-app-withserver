# Bingo Board React Application

A simple React.js application that creates a bingo board with randomized numbers between 1-24. The center cell displays an "X" and all other cells are clickable.

## Features

- 5x5 bingo board grid
- Randomized numbers 1-24 (excluding center cell)
- Center cell displays "X" and is not clickable
- Clickable cells that can be marked as selected
- "New Game" button to generate a new random board
- Modern, responsive design with beautiful styling
- Hover effects and smooth transitions
n
## Prerequisites

Before running this application, you need to have Node.js and npm installed on your system.

### Installing Node.js and npm

1. **Using Homebrew (Recommended for macOS):**
   ```bash
   brew install node
   ```

2. **Download from official website:**
   - Visit [nodejs.org](https://nodejs.org/)
   - Download and install the LTS version

3. **Verify installation:**
   ```bash
   node --versions
   npm --version
   ```

## Getting Started

1. **Navigate to the project directory:**
   ```bash
   cd bingo-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   The application will automatically open in your default browser at `http://localhost:3000`

## How to Play

1. The bingo board will display with randomized numbers 1-24
2. The center cell shows an "X" and cannot be clicked
3. Click on any numbered cell to mark it as selected (it will turn green)
4. Click on a selected cell again to deselect it
5. Use the "New Game" button to generate a new random board

## Project Structure

```
bingo-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BingoBoard.js
│   │   └── BingoBoard.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Technologies Used

- React 18.2.0
- React DOM 18.2.0
- React Scripts 5.0.1
- CSS3 with modern features (Grid, Flexbox, Gradients)

## Browser Support

The application works in all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Responsive Design

The application is fully responsive and works well on:
- Desktop computers
- Tablets
- Mobile phones

Enjoy playing Bingo! 🎯
