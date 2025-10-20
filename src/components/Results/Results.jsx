import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExam } from '../../context/ExamContext';
import { formatTime } from '../../utils/examHelpers';
import Confetti from '../common/Confetti';
import './Results.css';

const Results = () => {
  const navigate = useNavigate();
  const { state, dispatch, ACTION_TYPES, EXAM_STATES } = useExam();
  const [showReview, setShowReview] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (state.examState !== EXAM_STATES.COMPLETED || !state.examResult) {
      navigate('/');
    }
  }, [state.examState, state.examResult, navigate, EXAM_STATES.COMPLETED]);

  // Mostrar confetti si aprobó
  useEffect(() => {
    if (state.examResult && state.examResult.passed) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [state.examResult]);

  if (state.examState !== EXAM_STATES.COMPLETED || !state.examResult) {
    return null;
  }

  const { correctCount, totalQuestions, percentage, passed, details } = state.examResult;

  const handleNewExam = () => {
    dispatch({ type: ACTION_TYPES.RESET_EXAM });
    navigate('/');
  };

  const handleViewHistory = () => {
    navigate('/history');
  };

  const getOptionLetter = (optionText) => {
    const match = optionText.match(/^([A-Z])\)/);
    return match ? match[1] : '';
  };

  return (
    <div className="results-view container">
      {showConfetti && <Confetti />}
      <div className="results-card scale-in">
        <div className={`results-header ${passed ? 'passed' : 'failed'}`}>
          <div className="results-icon">
            {passed ? '🎉' : '📚'}
          </div>
          <h1 className="results-title">
            {passed ? '¡Felicitaciones!' : 'Sigue Practicando'}
          </h1>
          <p className="results-subtitle">
            {passed
              ? 'Has aprobado el examen exitosamente'
              : 'No alcanzaste el puntaje mínimo requerido'}
          </p>
        </div>

        <div className="results-summary">
          <div className="summary-item">
            <span className="summary-label">Puntaje</span>
            <span className={`summary-value ${passed ? 'passed' : 'failed'}`}>
              {percentage}%
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Correctas</span>
            <span className="summary-value">{correctCount} / {totalQuestions}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Tiempo</span>
            <span className="summary-value">{formatTime(state.timeElapsed)}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Estado</span>
            <span className={`summary-badge ${passed ? 'passed' : 'failed'}`}>
              {passed ? '✓ APROBADO' : '✗ REPROBADO'}
            </span>
          </div>
        </div>

        <div className="results-stats">
          <div className="stat-bar">
            <div className="stat-bar-label">Progreso</div>
            <div className="stat-bar-track">
              <div
                className={`stat-bar-fill ${passed ? 'passed' : 'failed'}`}
                style={{ width: `${percentage}%` }}
              >
                {percentage}%
              </div>
            </div>
          </div>

          <div className="stat-breakdown">
            <div className="breakdown-item correct">
              <span className="breakdown-icon">✓</span>
              <span className="breakdown-count">{correctCount}</span>
              <span className="breakdown-label">Correctas</span>
            </div>
            <div className="breakdown-item incorrect">
              <span className="breakdown-icon">✗</span>
              <span className="breakdown-count">{totalQuestions - correctCount}</span>
              <span className="breakdown-label">Incorrectas</span>
            </div>
          </div>
        </div>

        <div className="results-actions">
          <button className="btn btn-primary btn-large" onClick={handleNewExam}>
            🔄 Nuevo Examen
          </button>
          <button className="btn btn-secondary" onClick={handleViewHistory}>
            📊 Ver Historial
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setShowReview(!showReview)}
          >
            {showReview ? '✕ Ocultar Revisión' : '📝 Revisar Respuestas'}
          </button>
        </div>
      </div>

      {showReview && (
        <div className="review-section fade-in">
          <h2 className="review-title">Revisión Detallada</h2>

          {details.map((detail, index) => (
            <div
              key={index}
              className={`review-item ${detail.isCorrect ? 'correct' : 'incorrect'}`}
            >
              <div className="review-header">
                <span className="review-number">Pregunta {index + 1}</span>
                <span className={`review-status ${detail.isCorrect ? 'correct' : 'incorrect'}`}>
                  {detail.isCorrect ? '✓ Correcta' : '✗ Incorrecta'}
                </span>
              </div>

              <div className="review-question">
                {detail.question}
              </div>

              <div className="review-answers">
                <div className="answer-section">
                  <strong>Tu respuesta:</strong>
                  <div className="answer-list">
                    {detail.userAnswer.length > 0 ? (
                      detail.userAnswer.map((ans, i) => (
                        <span key={i} className={`answer-badge ${detail.isCorrect ? 'correct' : 'incorrect'}`}>
                          {ans}
                        </span>
                      ))
                    ) : (
                      <span className="answer-badge empty">Sin respuesta</span>
                    )}
                  </div>
                </div>

                {!detail.isCorrect && (
                  <div className="answer-section">
                    <strong>Respuesta correcta:</strong>
                    <div className="answer-list">
                      {detail.correctAnswers.map((ans, i) => (
                        <span key={i} className="answer-badge correct">
                          {ans}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="review-options">
                {detail.options.map((option, i) => {
                  const letter = getOptionLetter(option);
                  const isCorrect = detail.correctAnswers.includes(letter);
                  const wasSelected = detail.userAnswer.includes(letter);

                  return (
                    <div
                      key={i}
                      className={`review-option ${isCorrect ? 'correct-option' : ''} ${wasSelected ? 'selected-option' : ''}`}
                    >
                      <span className="option-letter-badge">{letter}</span>
                      <span>{option.replace(/^[A-Z]\)\s*/, '')}</span>
                      {isCorrect && <span className="correct-indicator">✓</span>}
                    </div>
                  );
                })}
              </div>

              <div className="review-explanation">
                <div className="explanation-header">
                  <span className="explanation-icon">💡</span>
                  <strong>Explicación:</strong>
                </div>
                <p>{detail.explanation}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Results;
