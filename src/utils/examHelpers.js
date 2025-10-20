/**
 * Mezcla un array utilizando el algoritmo Fisher-Yates
 * @param {Array} array - Array a mezclar
 * @returns {Array} - Array mezclado
 */
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Selecciona N preguntas aleatorias del banco de preguntas
 * @param {Array} allQuestions - Todas las preguntas disponibles
 * @param {number} count - Número de preguntas a seleccionar
 * @returns {Array} - Array de preguntas seleccionadas
 */
export const selectRandomQuestions = (allQuestions, count) => {
  const shuffled = shuffleArray(allQuestions);
  return shuffled.slice(0, count);
};

/**
 * Verifica si todas las preguntas han sido respondidas
 * @param {Object} userAnswers - Objeto con las respuestas del usuario
 * @param {number} totalQuestions - Total de preguntas en el examen
 * @returns {boolean} - true si todas están respondidas
 */
export const areAllQuestionsAnswered = (userAnswers, totalQuestions) => {
  return Object.keys(userAnswers).length === totalQuestions;
};

/**
 * Obtiene las preguntas no respondidas
 * @param {Array} questions - Array de preguntas
 * @param {Object} userAnswers - Objeto con las respuestas del usuario
 * @returns {Array} - Array de índices de preguntas no respondidas
 */
export const getUnansweredQuestions = (questions, userAnswers) => {
  return questions
    .map((_, index) => index)
    .filter(index => !userAnswers[index] || userAnswers[index].length === 0);
};

/**
 * Formatea el tiempo en formato MM:SS
 * @param {number} seconds - Segundos totales
 * @returns {string} - Tiempo formateado
 */
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Calcula el porcentaje de progreso
 * @param {number} current - Número actual
 * @param {number} total - Total
 * @returns {number} - Porcentaje (0-100)
 */
export const calculateProgress = (current, total) => {
  if (total === 0) return 0;
  return Math.round((current / total) * 100);
};
