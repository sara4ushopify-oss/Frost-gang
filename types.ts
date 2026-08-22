
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  theme: 'Frostfang' | 'Dragon' | 'Carpet' | 'Scary';
}

export interface QuizSession {
  currentQuestionIndex: number;
  score: number;
  questions: QuizQuestion[];
  isFinished: boolean;
}

export interface Character {
  name: string;
  role: string;
  color: string;
  icon: string;
  description: string;
}

export type AppState = 'HOME' | 'ADVENTURE' | 'GENERATOR' | 'STORY';
