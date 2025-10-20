import { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import examData from '../data/preguntas-respuestas.json';

const ExamContext = createContext();

// Estados del examen
export const EXAM_STATES = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed'
};

// Tipos de acciones
const ACTION_TYPES = {
  START_EXAM: 'START_EXAM',
  SET_ANSWER: 'SET_ANSWER',
  NEXT_QUESTION: 'NEXT_QUESTION',
  PREV_QUESTION: 'PREV_QUESTION',
  GO_TO_QUESTION: 'GO_TO_QUESTION',
  TOGGLE_MARKED: 'TOGGLE_MARKED',
  COMPLETE_EXAM: 'COMPLETE_EXAM',
  RESET_EXAM: 'RESET_EXAM',
  UPDATE_TIME: 'UPDATE_TIME',
  RESTORE_STATE: 'RESTORE_STATE'
};

// Estado inicial
const initialState = {
  examState: EXAM_STATES.NOT_STARTED,
  questions: [],
  currentQuestionIndex: 0,
  userAnswers: {},
  markedQuestions: new Set(),
  timeElapsed: 0,
  examConfig: null,
  examResult: null
};

// Reducer
const examReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.START_EXAM:
      return {
        ...initialState,
        examState: EXAM_STATES.IN_PROGRESS,
        questions: action.payload.questions,
        examConfig: action.payload.config
      };

    case ACTION_TYPES.SET_ANSWER:
      return {
        ...state,
        userAnswers: {
          ...state.userAnswers,
          [state.currentQuestionIndex]: action.payload
        }
      };

    case ACTION_TYPES.NEXT_QUESTION:
      if (state.currentQuestionIndex < state.questions.length - 1) {
        return {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex + 1
        };
      }
      return state;

    case ACTION_TYPES.PREV_QUESTION:
      if (state.currentQuestionIndex > 0) {
        return {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex - 1
        };
      }
      return state;

    case ACTION_TYPES.GO_TO_QUESTION:
      return {
        ...state,
        currentQuestionIndex: action.payload
      };

    case ACTION_TYPES.TOGGLE_MARKED:
      const newMarkedQuestions = new Set(state.markedQuestions);
      if (newMarkedQuestions.has(state.currentQuestionIndex)) {
        newMarkedQuestions.delete(state.currentQuestionIndex);
      } else {
        newMarkedQuestions.add(state.currentQuestionIndex);
      }
      return {
        ...state,
        markedQuestions: newMarkedQuestions
      };

    case ACTION_TYPES.UPDATE_TIME:
      return {
        ...state,
        timeElapsed: state.timeElapsed + 1
      };

    case ACTION_TYPES.COMPLETE_EXAM:
      return {
        ...state,
        examState: EXAM_STATES.COMPLETED,
        examResult: action.payload
      };

    case ACTION_TYPES.RESET_EXAM:
      return initialState;

    case ACTION_TYPES.RESTORE_STATE:
      return {
        ...action.payload,
        markedQuestions: new Set(action.payload.markedQuestions)
      };

    default:
      return state;
  }
};

// Provider
export const ExamProvider = ({ children }) => {
  const [state, dispatch] = useReducer(examReducer, initialState);
  const [savedState, setSavedState] = useLocalStorage('mob-exam-current', null);

  // Restaurar estado guardado al montar
  useEffect(() => {
    if (savedState && savedState.examState === EXAM_STATES.IN_PROGRESS) {
      dispatch({
        type: ACTION_TYPES.RESTORE_STATE,
        payload: {
          ...savedState,
          markedQuestions: new Set(savedState.markedQuestions || [])
        }
      });
    }
  }, []);

  // Guardar estado cuando cambia (solo si está en progreso)
  useEffect(() => {
    if (state.examState === EXAM_STATES.IN_PROGRESS) {
      setSavedState({
        ...state,
        markedQuestions: Array.from(state.markedQuestions)
      });
    } else if (state.examState === EXAM_STATES.NOT_STARTED) {
      setSavedState(null);
    }
  }, [state, setSavedState]);

  // Timer
  useEffect(() => {
    let interval;
    if (state.examState === EXAM_STATES.IN_PROGRESS) {
      interval = setInterval(() => {
        dispatch({ type: ACTION_TYPES.UPDATE_TIME });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [state.examState]);

  const value = {
    state,
    dispatch,
    ACTION_TYPES,
    EXAM_STATES,
    examData
  };

  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>;
};

// Hook personalizado
export const useExam = () => {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error('useExam must be used within ExamProvider');
  }
  return context;
};
