import { useState, useEffect } from 'react';
import './QuestionCard.css';

const QuestionCard = ({ question, questionNumber, userAnswer, onAnswerChange }) => {
  const [selectedAnswers, setSelectedAnswers] = useState(userAnswer || []);

  useEffect(() => {
    setSelectedAnswers(userAnswer || []);
  }, [userAnswer, questionNumber]);

  const handleCheckboxChange = (option) => {
    let newAnswers;
    if (selectedAnswers.includes(option)) {
      // Remover opción
      newAnswers = selectedAnswers.filter(ans => ans !== option);
    } else {
      // Agregar opción
      newAnswers = [...selectedAnswers, option];
    }
    setSelectedAnswers(newAnswers);
    onAnswerChange(newAnswers);
  };

  const getOptionLetter = (optionText) => {
    // Extraer la letra de la opción (A), B), C), etc.)
    const match = optionText.match(/^([A-Z])\)/);
    return match ? match[1] : '';
  };

  return (
    <div className="question-card fade-in">
      <div className="question-header">
        <span className="question-number">Pregunta {questionNumber}</span>
        <span className="question-id">ID: {question.id}</span>
      </div>

      <div className="question-text">
        <p>{question.pregunta}</p>
      </div>

      <div className="question-options">
        {question.opciones.map((option, index) => {
          const optionLetter = getOptionLetter(option);
          const isSelected = selectedAnswers.includes(optionLetter);

          return (
            <label
              key={index}
              className={`option-item ${isSelected ? 'selected' : ''}`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleCheckboxChange(optionLetter)}
                className="option-checkbox"
              />
              <span className="option-content">
                <span className="option-letter">{optionLetter}</span>
                <span className="option-text">
                  {option.replace(/^[A-Z]\)\s*/, '')}
                </span>
              </span>
              <span className="option-checkmark">
                {isSelected && '✓'}
              </span>
            </label>
          );
        })}
      </div>

      <div className="question-hint">
        <span className="hint-icon">💡</span>
        <span>Pueden existir múltiples respuestas correctas</span>
      </div>
    </div>
  );
};

export default QuestionCard;
