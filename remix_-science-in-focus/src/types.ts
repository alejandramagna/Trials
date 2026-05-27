export interface VocabItem {
  en: string;
  es: string;
}

export interface SlideData {
  title: string;
  image: string;
  audio: string;
  transcript: string;
}

export interface QuizQuestion {
  section: string;
  question: string;
  options: string[];
  correct: string;
  explanation: string;
}
