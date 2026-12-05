import { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput('');
    setResult('');
  };

  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleCalculate = () => {
    try {
      if (!input) return;
      // Evaluate basic arithmetic safely
      const sanitized = input.replace(/[^0-9+\-*/.%()]/g, '');
      const evalResult = Function(`"use strict"; return (${sanitized})`)();
      setResult(Number.isFinite(evalResult) ? String(evalResult) : 'Error');
    } catch {
      setResult('Error');
    }
  };

  const buttons = [
    'C', '⌫', '%', '/',
    '7', '8', '9', '*',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '='
  ];

  const onButtonPress = (btn) => {
    if (btn === 'C') handleClear();
    else if (btn === '⌫') handleBackspace();
    else if (btn === '=') handleCalculate();
    else handleClick(btn);
  };

  return (
    <div className="page-wrapper">
      <main className="calculator-card">
        <h2>React Calculator</h2>
        <div className="display">
          <div className="expression">{input || '0'}</div>
          <div className="result">{result}</div>
        </div>

        <div className="keypad">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => onButtonPress(btn)}
              className={`btn ${btn === '=' ? 'equals' : ''} ${
                ['/', '*', '-', '+', '%'].includes(btn) ? 'operator' : ''
              } ${['C', '⌫'].includes(btn) ? 'action' : ''}`}
            >
              {btn}
            </button>
          ))}
        </div>
      </main>

      <footer className="app-footer">
        <p>Developed by: <strong>Praveen Santhalingam </strong> | Register No: <strong>212224040246</strong></p>
      </footer>
    </div>
  );
}

export default App;