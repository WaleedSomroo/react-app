
import React, { useState } from 'react';
import './App.css';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);

  const handleNumberClick = (num) => {
    if (shouldResetDisplay) {
      setDisplay(String(num));
      setShouldResetDisplay(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (shouldResetDisplay) {
      setDisplay('0.');
      setShouldResetDisplay(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setShouldResetDisplay(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return (prev * current).toFixed(10).replace(/\.?0+$/, '');
      case '/':
        return current === 0 ? 0 : (prev / current).toFixed(10).replace(/\.?0+$/, '');
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setShouldResetDisplay(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setShouldResetDisplay(false);
  };

  const handleBackspace = () => {
    if (display.length === 1) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="display-wrapper">
          <div className="display">{display}</div>
        </div>

        <div className="buttons-grid">
          <button className="button function-btn" onClick={handleClear}>AC</button>
          <button className="button function-btn" onClick={handleBackspace}>DEL</button>
          <button className="button function-btn" onClick={() => handleOperation('/')}>/</button>
          <button className="button function-btn" onClick={() => handleOperation('*')}>*</button>

          <button className="button" onClick={() => handleNumberClick(7)}>7</button>
          <button className="button" onClick={() => handleNumberClick(8)}>8</button>
          <button className="button" onClick={() => handleNumberClick(9)}>9</button>
          <button className="button function-btn" onClick={() => handleOperation('-')}>-</button>

          <button className="button" onClick={() => handleNumberClick(4)}>4</button>
          <button className="button" onClick={() => handleNumberClick(5)}>5</button>
          <button className="button" onClick={() => handleNumberClick(6)}>6</button>
          <button className="button function-btn" onClick={() => handleOperation('+')}>+</button>

          <button className="button" onClick={() => handleNumberClick(1)}>1</button>
          <button className="button" onClick={() => handleNumberClick(2)}>2</button>
          <button className="button" onClick={() => handleNumberClick(3)}>3</button>
          <button className="button equals-btn" onClick={handleEquals} style={{ gridRow: 'span 2' }}>=</button>

          <button className="button zero-btn" onClick={() => handleNumberClick(0)}>0</button>
          <button className="button" onClick={handleDecimal}>.</button>
        </div>
      </div>
    </div>
  );
}



