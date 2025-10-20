import { useNavigate } from 'react-router-dom';
import { useExamHistory } from '../../hooks/useLocalStorage';
import { formatTime } from '../../utils/examHelpers';
import './History.css';

const History = () => {
  const navigate = useNavigate();
  const [history, , clearHistory, deleteFromHistory] = useExamHistory();

  const handleGoHome = () => {
    navigate('/');
  };

  const handleClearHistory = () => {
    if (window.confirm('¿Estás seguro de que deseas eliminar todo el historial? Esta acción no se puede deshacer.')) {
      clearHistory();
    }
  };

  const handleDeleteExam = (examId) => {
    if (window.confirm('¿Deseas eliminar este examen del historial?')) {
      deleteFromHistory(examId);
    }
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const calculateStats = () => {
    if (history.length === 0) return null;

    const passed = history.filter(exam => exam.passed).length;
    const failed = history.length - passed;
    const avgPercentage = Math.round(
      history.reduce((sum, exam) => sum + exam.percentage, 0) / history.length
    );
    const bestScore = Math.max(...history.map(exam => exam.percentage));

    return { passed, failed, avgPercentage, bestScore };
  };

  const stats = calculateStats();

  return (
    <div className="history-view container">
      <div className="history-card fade-in">
        <div className="history-header">
          <h1 className="history-title">Historial de Exámenes</h1>
          <button className="btn btn-secondary" onClick={handleGoHome}>
            ← Volver al Inicio
          </button>
        </div>

        {history.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <h2>Sin exámenes realizados</h2>
            <p>Aún no has completado ningún examen. ¡Comienza tu primer examen ahora!</p>
            <button className="btn btn-primary btn-large" onClick={handleGoHome}>
              Iniciar Examen
            </button>
          </div>
        ) : (
          <>
            {stats && (
              <div className="stats-section">
                <h2 className="section-title">Estadísticas Generales</h2>
                <div className="stats-grid">
                  <div className="stat-card">
                    <span className="stat-icon">📝</span>
                    <span className="stat-number">{history.length}</span>
                    <span className="stat-label">Exámenes</span>
                  </div>
                  <div className="stat-card passed">
                    <span className="stat-icon">✓</span>
                    <span className="stat-number">{stats.passed}</span>
                    <span className="stat-label">Aprobados</span>
                  </div>
                  <div className="stat-card failed">
                    <span className="stat-icon">✗</span>
                    <span className="stat-number">{stats.failed}</span>
                    <span className="stat-label">Reprobados</span>
                  </div>
                  <div className="stat-card average">
                    <span className="stat-icon">📊</span>
                    <span className="stat-number">{stats.avgPercentage}%</span>
                    <span className="stat-label">Promedio</span>
                  </div>
                  <div className="stat-card best">
                    <span className="stat-icon">🏆</span>
                    <span className="stat-number">{stats.bestScore}%</span>
                    <span className="stat-label">Mejor Puntaje</span>
                  </div>
                </div>
              </div>
            )}

            <div className="history-section">
              <div className="section-header">
                <h2 className="section-title">Historial</h2>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={handleClearHistory}
                >
                  🗑️ Limpiar Todo
                </button>
              </div>

              <div className="history-list">
                {history.map((exam) => (
                  <div key={exam.id} className={`history-item ${exam.passed ? 'passed' : 'failed'}`}>
                    <div className="history-item-header">
                      <div className="history-date">
                        <span className="date-icon">📅</span>
                        {formatDate(exam.date)}
                      </div>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteExam(exam.id)}
                        title="Eliminar"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="history-item-content">
                      <div className="history-info">
                        <div className="info-row">
                          <span className="info-label">Preguntas:</span>
                          <span className="info-value">{exam.questionCount}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-label">Correctas:</span>
                          <span className="info-value">{exam.correctCount} / {exam.totalQuestions}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-label">Tiempo:</span>
                          <span className="info-value">{formatTime(exam.timeElapsed)}</span>
                        </div>
                      </div>

                      <div className="history-score">
                        <div className={`score-badge ${exam.passed ? 'passed' : 'failed'}`}>
                          <span className="score-percentage">{exam.percentage}%</span>
                          <span className="score-status">{exam.passed ? 'APROBADO' : 'REPROBADO'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="progress-mini">
                      <div
                        className={`progress-mini-fill ${exam.passed ? 'passed' : 'failed'}`}
                        style={{ width: `${exam.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default History;
