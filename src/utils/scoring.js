/**
 * Compara dos arrays de respuestas (orden no importa)
 * @param {Array} arr1 - Primer array
 * @param {Array} arr2 - Segundo array
 * @returns {boolean} - true si contienen los mismos elementos
 */
const arraysEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;
  const sorted1 = [...arr1].sort();
  const sorted2 = [...arr2].sort();
  return sorted1.every((val, index) => val === sorted2[index]);
};

/**
 * Calcula el puntaje del examen
 * @param {Array} questions - Array de preguntas del examen
 * @param {Object} userAnswers - Objeto con respuestas del usuario {questionIndex: [answers]}
 * @returns {Object} - Objeto con resultados detallados
 */
export const calculateScore = (questions, userAnswers) => {
  let correctCount = 0;
  const details = [];

  questions.forEach((question, index) => {
    const userAnswer = userAnswers[index] || [];
    const correctAnswers = question.respuestas_correctas;
    const isCorrect = arraysEqual(userAnswer, correctAnswers);

    if (isCorrect) {
      correctCount++;
    }

    details.push({
      questionIndex: index,
      questionId: question.id,
      question: question.pregunta,
      options: question.opciones,
      userAnswer,
      correctAnswers,
      isCorrect,
      explanation: question.explicacion
    });
  });

  const totalQuestions = questions.length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const passed = percentage >= 70;

  return {
    correctCount,
    totalQuestions,
    percentage,
    passed,
    details
  };
};

/**
 * Obtiene estadísticas de respuestas por tipo
 * @param {Object} scoreResult - Resultado del cálculo de puntaje
 * @returns {Object} - Estadísticas
 */
export const getAnswerStats = (scoreResult) => {
  const { details } = scoreResult;

  const correct = details.filter(d => d.isCorrect).length;
  const incorrect = details.filter(d => !d.isCorrect).length;

  return {
    correct,
    incorrect,
    total: details.length
  };
};

/**
 * Genera un resumen del examen para guardarlo en el historial
 * @param {Object} scoreResult - Resultado del cálculo de puntaje
 * @param {number} timeElapsed - Tiempo transcurrido en segundos
 * @param {number} questionCount - Número de preguntas del examen
 * @returns {Object} - Resumen del examen
 */
export const generateExamSummary = (scoreResult, timeElapsed, questionCount) => {
  const { correctCount, totalQuestions, percentage, passed } = scoreResult;

  return {
    id: Date.now(),
    date: new Date().toISOString(),
    questionCount,
    correctCount,
    totalQuestions,
    percentage,
    passed,
    timeElapsed,
    timestamp: Date.now()
  };
};
