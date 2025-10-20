import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExam } from '../../context/ExamContext';
import { selectRandomQuestions } from '../../utils/examHelpers';
import './ExamConfig.css';

const QUESTION_OPTIONS = [20, 40, 60];

const ExamConfig = () => {
  const navigate = useNavigate();
  const { state, dispatch, ACTION_TYPES, EXAM_STATES, examData } = useExam();
  const [selectedCount, setSelectedCount] = useState(20);
  const [showInstructions, setShowInstructions] = useState(true);

  const hasExamInProgress = state.examState === EXAM_STATES.IN_PROGRESS;

  const handleStartExam = () => {
    const questions = selectRandomQuestions(examData.preguntas, selectedCount);

    dispatch({
      type: ACTION_TYPES.START_EXAM,
      payload: {
        questions,
        config: {
          questionCount: selectedCount,
          startTime: new Date().toISOString()
        }
      }
    });

    navigate('/exam');
  };

  const handleResumeExam = () => {
    navigate('/exam');
  };

  const handleNewExam = () => {
    if (window.confirm('¿Estás seguro? Se perderá el progreso del examen actual.')) {
      dispatch({ type: ACTION_TYPES.RESET_EXAM });
    }
  };

  const handleViewHistory = () => {
    navigate('/history');
  };

  return (
    <div className="exam-config container">
      <div className="config-card card fade-in">
        <h2 className="config-title">Configuración del Examen</h2>

        {hasExamInProgress && (
          <div className="alert alert-info">
            <div className="alert-icon">ℹ️</div>
            <div>
              <strong>Examen en progreso</strong>
              <p>Tienes un examen sin finalizar. Puedes continuar o iniciar uno nuevo.</p>
            </div>
          </div>
        )}

        {showInstructions && (
          <div className="instructions">
            <h3>📋 Instrucciones</h3>
            <p>{examData.instrucciones}</p>
            <ul>
              <li>Selecciona el número de preguntas para tu examen</li>
              <li>Las preguntas se seleccionarán aleatoriamente del banco de {examData.preguntas.length} preguntas</li>
              <li>Necesitas un mínimo de 70% de respuestas correctas para aprobar</li>
              <li>Puedes navegar entre preguntas y marcarlas para revisión</li>
              <li>Tu progreso se guarda automáticamente</li>
            </ul>
            <button
              className="btn-close-instructions"
              onClick={() => setShowInstructions(false)}
            >
              Entendido
            </button>
          </div>
        )}

        {!showInstructions && (
          <>
            <div className="question-selector">
              <label className="selector-label">
                Número de preguntas:
              </label>
              <div className="option-buttons">
                {QUESTION_OPTIONS.map(count => (
                  <button
                    key={count}
                    className={`option-btn ${selectedCount === count ? 'active' : ''}`}
                    onClick={() => setSelectedCount(count)}
                    disabled={hasExamInProgress}
                  >
                    <span className="option-number">{count}</span>
                    <span className="option-label">preguntas</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="action-buttons">
              {hasExamInProgress ? (
                <>
                  <button
                    className="btn btn-primary btn-large"
                    onClick={handleResumeExam}
                  >
                    ▶ Continuar Examen
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={handleNewExam}
                  >
                    🔄 Nuevo Examen
                  </button>
                </>
              ) : (
                <button
                  className="btn btn-primary btn-large"
                  onClick={handleStartExam}
                >
                  ▶ Iniciar Examen
                </button>
              )}

              <button
                className="btn btn-secondary"
                onClick={handleViewHistory}
              >
                📊 Ver Historial
              </button>
            </div>

            <div className="exam-info">
              <div className="info-item">
                <span className="info-icon">📚</span>
                <span>Banco: {examData.preguntas.length} preguntas</span>
              </div>
              <div className="info-item">
                <span className="info-icon">✅</span>
                <span>Aprobación: 70% mínimo</span>
              </div>
              <div className="info-item">
                <span className="info-icon">💾</span>
                <span>Guardado automático</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ExamConfig;
