export type SubjectId = 'idd' | 'rdd' | 'se' | 'sql';

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
  color: string;
  progress: number;
}

export interface Chapter {
  id: string;
  subjectId: SubjectId;
  number: number;
  title: string;
  summary: string;
  progress: number;
  materials: Material[];
}

export type MaterialKind = 'notes' | 'slides' | 'video' | 'exercise';

export interface Material {
  id: string;
  title: string;
  kind: MaterialKind;
  duration: string;
  /** Full study text from course materials (optional). */
  content?: string;
}

export interface McqQuestion {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface EssayQuestion {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  prompt: string;
  keyPoints: string[];
  modelAnswer: string;
}

export interface QuizSet {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  title: string;
  mcqs: McqQuestion[];
  essays: EssayQuestion[];
}

export interface Flashcard {
  id: string;
  subjectId: SubjectId;
  front: string;
  back: string;
}

export interface ExamQuestion {
  id: string;
  subjectId: SubjectId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RecentActivity {
  id: string;
  type: 'quiz' | 'exam' | 'flashcards' | 'lesson';
  label: string;
  subjectId: SubjectId;
  detail: string;
  when: string;
}
