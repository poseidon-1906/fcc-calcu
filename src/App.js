import React, { useState } from 'react';
import { create, all } from 'mathjs';
import './App.css';

const math = create(all);

function App() {
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');

  const isOperator = (char) => /[*/+-]/.test(char);

  const handleNumber = (e) => {
    const value = e.target.textContent;
    if (formula.includes('=')) {
      setDisplay(value);
      setFormula(value);
    } else {
      if (display === '0' && value === '0') return;
      if (isOperator(display)) {
        setDisplay(value);
        setFormula(formula + value);
      } else {
        if (display === '0') {
          setDisplay(value);
          setFormula(value);
        } else {
          setDisplay(display + value);
          setFormula(formula + value);
        }
      }
    }
  };

  const handleOperator = (e) => {
    const value = e.target.textContent;
    if (formula.includes('=')) {
      setFormula(display + value);
      setDisplay(value);
    } else {
      if (formula !== '' && isOperator(formula.slice(-1)) && value !== '-') {
        let newFormula = formula.slice(0, -1);
        while (isOperator(newFormula.slice(-1))) {
          newFormula = newFormula.slice(0, -1);
        }
        setFormula(newFormula + value);
      } else {
        setFormula(formula + value);
      }
      setDisplay(value);
    }
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setFormula(formula + '.');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setFormula('');
  };

  const handleEquals = () => {
    let expression = formula;
    while (isOperator(expression.slice(-1))) {
      expression = expression.slice(0, -1);
    }
    try {
      const result = math.evaluate(expression.replace(/--/g, '+'));
      setDisplay(result.toString());
      setFormula(expression + '=' + result);
    } catch (e) {
      setDisplay('Error');
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div id="display" className="display">
          <div className="formula">{formula}</div>
          <div className="output">{display}</div>
        </div>
        <div className="buttons">
          <button id="clear" onClick={handleClear} className="jumbo">AC</button>
          <button id="divide" onClick={handleOperator}>/</button>
          <button id="multiply" onClick={handleOperator}>*</button>
          <button id="seven" onClick={handleNumber}>7</button>
          <button id="eight" onClick={handleNumber}>8</button>
          <button id="nine" onClick={handleNumber}>9</button>
          <button id="subtract" onClick={handleOperator}>-</button>
          <button id="four" onClick={handleNumber}>4</button>
          <button id="five" onClick={handleNumber}>5</button>
          <button id="six" onClick={handleNumber}>6</button>
          <button id="add" onClick={handleOperator}>+</button>
          <button id="one" onClick={handleNumber}>1</button>
          <button id="two" onClick={handleNumber}>2</button>
          <button id="three" onClick={handleNumber}>3</button>
          <button id="equals" onClick={handleEquals}>=</button>
          <button id="zero" onClick={handleNumber} className="jumbo">0</button>
          <button id="decimal" onClick={handleDecimal}>.</button>
        </div>
      </div>

       <div className="footer">
      <p>Designed and Created by Bryan Youmbi</p>
    </div>
    </div>

   
    
  );
}

export default App;