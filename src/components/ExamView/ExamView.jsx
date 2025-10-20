import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExam } from '../../context/ExamContext';
import { calculateScore } from '../../utils/scoring';
import { areAllQuestionsAnswered, getUnansweredQuestions } from '../../utils/examHelpers';
import { useExamHistory } from '../../hooks/useLocalStorage';
import { generateExamSummary } from '../../utils/scoring';
import QuestionCard from '../QuestionCard/QuestionCard';
import ProgressBar from '../common/ProgressBar';
import Timer from '../common/Timer';
import './ExamView.css';

const ExamView = () => {
  const navigate = useNavigate();
  const { state, dispatch, ACTION_TYPES, EXAM_STATES } = useExam();
  const [, addToHistory] = useExamHistory();
  const [showOverview, setShowOverview] = useState(false);

  // Redirigir si no hay examen en progreso
  useEffect(() => {
    if (state.examState !== EXAM_STATES.IN_PROGRESS) {
      navigate('/');
    }
  }, [state.examState, navigate, EXAM_STATES.IN_PROGRESS]);

  if (state.examState !== EXAM_STATES.IN_PROGRESS || state.questions.length === 0) {
    return null;
  }

  const currentQuestion = state.questions[state.currentQuestionIndex];
  const answeredCount = Object.keys(state.userAnswers).filter(
    key => state.userAnswers[key] && state.userAnswers[key].length > 0
  ).length;
  const allAnswered = areAllQuestionsAnswered(state.userAnswers, state.questions.length);
  const isMarked = state.markedQuestions.has(state.currentQuestionIndex);

  const handleAnswerChange = (answers) => {
    dispatch({
      type: ACTION_TYPES.SET_ANSWER,
      payload: answers
    });
  };

  const handleNext = () => {
    dispatch({ type: ACTION_TYPES.NEXT_QUESTION });
  };

  const handlePrev = () => {
    dispatch({ type: ACTION_TYPES.PREV_QUESTION });
  };

  const handleGoToQuestion = (index) => {
    dispatch({ type: ACTION_TYPES.GO_TO_QUESTION, payload: index });
    setShowOverview(false);
  };

  const handleToggleMark = () => {
    dispatch({ type: ACTION_TYPES.TOGGLE_MARKED });
  };

  const handleFinishExam = () => {
    if (!allAnswered) {
      const unanswered = getUnansweredQuestions(state.questions, state.userAnswers);
      const confirmMsg = `Tienes ${unanswered.length} pregunta(s) sin responder. ¿Deseas finalizar el examen de todos modos?`;
      if (!window.confirm(confirmMsg)) {
        return;
      }
    }

    const result = calculateScore(state.questions, state.userAnswers);
    const summary = generateExamSummary(result, state.timeElapsed, state.questions.length);

    dispatch({
      type: ACTION_TYPES.COMPLETE_EXAM,
      payload: result
    });

    addToHistory(summary);
    navigate('/results');
  };

  const handleExitExam = () => {
    if (window.confirm('¿Deseas salir del examen? Tu progreso se guardará automáticamente.')) {
      navigate('/');
    }
  };

  return (
    <div className="exam-view">
      <div className="exam-header">
        <div className="container">
          <div className="exam-header-content">
            <div className="exam-header-left">
              <Timer seconds={state.timeElapsed} />
              <button
                className="btn-overview"
                onClick={() => setShowOverview(!showOverview)}
              >
                {showOverview ? '✕ Cerrar' : '☰ Vista general'}
              </button>
            </div>
            <div className="exam-header-right">
              <button className="btn btn-secondary btn-sm" onClick={handleExitExam}>
                ← Salir
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="exam-content container">
        {showOverview ? (
          <div className="overview-panel fade-in">
            <h2 className="overview-title">Vista General del Examen</h2>
            <div className="overview-stats">
              <div className="stat-item">
                <span className="stat-value">{answeredCount}</span>
                <span className="stat-label">Respondidas</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{state.questions.length - answeredCount}</span>
                <span className="stat-label">Pendientes</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{state.markedQuestions.size}</span>
                <span className="stat-label">Marcadas</span>
              </div>
            </div>

            <div className="overview-grid">
              {state.questions.map((_, index) => {
                const isAnswered = state.userAnswers[index] && state.userAnswers[index].length > 0;
                const isCurrent = index === state.currentQuestionIndex;
                const isMarked = state.markedQuestions.has(index);

                return (
                  <button
                    key={index}
                    className={`overview-item ${isAnswered ? 'answered' : ''} ${isCurrent ? 'current' : ''} ${isMarked ? 'marked' : ''}`}
                    onClick={() => handleGoToQuestion(index)}
                  >
                    <span className="overview-number">{index + 1}</span>
                    {isMarked && <span className="mark-indicator">🔖</span>}
                  </button>
                );
              })}
            </div>

            <div className="overview-legend">
              <div className="legend-item">
                <span className="legend-box answered"></span>
                <span>Respondida</span>
              </div>
              <div className="legend-item">
                <span className="legend-box current"></span>
                <span>Actual</span>
              </div>
              <div className="legend-item">
                <span className="legend-box marked"></span>
                <span>Marcada</span>
              </div>
              <div className="legend-item">
                <span className="legend-box"></span>
                <span>Sin responder</span>
              </div>
            </div>
          </div>
        ) : (
          <>
            <ProgressBar
              current={state.currentQuestionIndex}
              total={state.questions.length}
              answered={answeredCount}
            />

            <QuestionCard
              question={currentQuestion}
              questionNumber={state.currentQuestionIndex + 1}
              userAnswer={state.userAnswers[state.currentQuestionIndex]}
              onAnswerChange={handleAnswerChange}
            />

            <div className="exam-actions">
              <div className="navigation-buttons">
                <button
                  className="btn btn-secondary"
                  onClick={handlePrev}
                  disabled={state.currentQuestionIndex === 0}
                >
                  ← Anterior
                </button>

                <button
                  className={`btn-mark ${isMarked ? 'marked' : ''}`}
                  onClick={handleToggleMark}
                >
                  {isMarked ? '🔖 Marcada' : '🔖 Marcar'}
                </button>

                {state.currentQuestionIndex === state.questions.length - 1 ? (
                  <button
                    className="btn btn-success"
                    onClick={handleFinishExam}
                  >
                    Finalizar Examen →
                  </button>
                ) : (
                  <button
                    className="btn btn-primary"
                    onClick={handleNext}
                  >
                    Siguiente →
                  </button>
                )}
              </div>

              {!allAnswered && state.currentQuestionIndex === state.questions.length - 1 && (
                <div className="warning-message">
                  ⚠️ Tienes preguntas sin responder. Revisa antes de finalizar.
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ExamView;
