
import { useState } from 'react';
import { create, all } from 'mathjs';

const math = create(all);

const useCalculator = () => {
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

  return {
    display,
    formula,
    handleNumber,
    handleOperator,
    handleDecimal,
    handleClear,
    handleEquals,
  };
};

export default useCalculator;
