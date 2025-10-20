import { formatTime } from '../../utils/examHelpers';
import './Timer.css';

const Timer = ({ seconds }) => {
  const formattedTime = formatTime(seconds);

  return (
    <div className="timer">
      <span className="timer-icon">⏱️</span>
      <span className="timer-text">{formattedTime}</span>
    </div>
  );
};

export default Timer;
