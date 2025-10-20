import './ProgressBar.css';

const ProgressBar = ({ current, total, answered }) => {
  const percentage = Math.round((current / total) * 100);
  const answeredPercentage = Math.round((answered / total) * 100);

  return (
    <div className="progress-bar-container">
      <div className="progress-info">
        <span className="progress-text">
          Pregunta {current + 1} de {total}
        </span>
        <span className="progress-answered">
          {answered} respondidas
        </span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
        <div
          className="progress-answered-fill"
          style={{ width: `${answeredPercentage}%` }}
        />
      </div>
      <div className="progress-percentage">
        {answeredPercentage}% completado
      </div>
    </div>
  );
};

export default ProgressBar;
