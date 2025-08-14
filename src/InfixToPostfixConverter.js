import React, { useState } from "react";
import "./InfixToPostfixConverter.css"; // Import the CSS file

const InfixToPostfixConverter = () => {
  const [infix, setInfix] = useState("");
  const [postfix, setPostfix] = useState("");

  const precedence = {
    "+": 1,
    "-": 1,
    "*": 2,
    "/": 2,
    "^": 3,
  };

  const isOperator = (char) => "+-*/^".includes(char);
  const isOperand = (char) => /[a-zA-Z0-9]/.test(char);

  const convertToPostfix = (expr) => {
    let stack = [];
    let output = "";

    for (let i = 0; i < expr.length; i++) {
      const token = expr[i];

      if (token === " ") continue;

      if (isOperand(token)) {
        output += token;
      } else if (token === "(") {
        stack.push(token);
      } else if (token === ")") {
        while (stack.length && stack[stack.length - 1] !== "(") {
          output += stack.pop();
        }
        stack.pop(); // Remove '('
      } else if (isOperator(token)) {
        while (
          stack.length &&
          isOperator(stack[stack.length - 1]) &&
          precedence[stack[stack.length - 1]] >= precedence[token]
        ) {
          output += stack.pop();
        }
        stack.push(token);
      }
    }

    while (stack.length) {
      output += stack.pop();
    }

    return output;
  };

  const handleConvert = () => {
    const result = convertToPostfix(infix);
    setPostfix(result);
  };

  return (
    <div className="converter-container">
      <h2 className="title">Infix to Postfix Converter</h2>
      <input
        type="text"
        value={infix}
        onChange={(e) => setInfix(e.target.value)}
        placeholder="Enter infix expression (e.g., A+B*C)"
        className="input-field"
      />
      <button onClick={handleConvert} className="convert-button">
        Convert
      </button>
      {postfix && (
        <div className="result">
          <strong>Postfix:</strong> <span>{postfix}</span>
        </div>
      )}
    </div>
  );
};

export default InfixToPostfixConverter;
