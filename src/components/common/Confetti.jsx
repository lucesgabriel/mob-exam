import { useEffect } from 'react';
import './Confetti.css';

const Confetti = ({ duration = 3000, particleCount = 50 }) => {
  useEffect(() => {
    const confettiContainer = document.querySelector('.confetti-container');
    if (!confettiContainer) return;

    // Crear partículas de confetti
    for (let i = 0; i < particleCount; i++) {
      createConfettiPiece(confettiContainer, i);
    }

    // Limpiar después de la duración
    const cleanup = setTimeout(() => {
      confettiContainer.innerHTML = '';
    }, duration);

    return () => {
      clearTimeout(cleanup);
      confettiContainer.innerHTML = '';
    };
  }, [duration, particleCount]);

  return <div className="confetti-container" />;
};

const createConfettiPiece = (container, index) => {
  const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
  const shapes = ['square', 'circle', 'triangle'];

  const piece = document.createElement('div');
  const color = colors[Math.floor(Math.random() * colors.length)];
  const shape = shapes[Math.floor(Math.random() * shapes.length)];
  const size = Math.random() * 10 + 5;
  const left = Math.random() * 100;
  const delay = Math.random() * 0.5;
  const duration = Math.random() * 3 + 2;
  const rotation = Math.random() * 360;

  piece.className = `confetti-piece confetti-${shape}`;
  piece.style.cssText = `
    background-color: ${color};
    width: ${size}px;
    height: ${size}px;
    left: ${left}%;
    animation-delay: ${delay}s;
    animation-duration: ${duration}s;
    transform: rotate(${rotation}deg);
  `;

  container.appendChild(piece);
};

export default Confetti;
