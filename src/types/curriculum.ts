export type ExerciseType =
  | 'qcm'
  | 'fill_blank'
  | 'order_lines'
  | 'predict_output'
  | 'find_error'
  | 'vscode_challenge';

export interface BaseExercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  hint1: string;
  hint2: string;
  explanation: string;
  lessonRef: string;
}

export interface QcmExercise extends BaseExercise {
  type: 'qcm';
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
}

export interface FillBlankSlot {
  id: string;
  accepted: string[];
  placeholder?: string;
  caseInsensitive?: boolean;
}

export interface FillBlankExercise extends BaseExercise {
  type: 'fill_blank';
  template: string;
  blanks: FillBlankSlot[];
}

export interface OrderLinesExercise extends BaseExercise {
  type: 'order_lines';
  lines: string[];
  correctOrder: number[];
}

export interface PredictOutputExercise extends BaseExercise {
  type: 'predict_output';
  code: string;
  acceptedOutputs: string[];
}

export interface FindErrorExercise extends BaseExercise {
  type: 'find_error';
  lines: string[];
  errorLineIndex: number;
  fixOptions: [string, string, string];
  correctFixIndex: number;
}

export interface VsCodeTestCase {
  id: string;
  label: string;
  input: string;
  expectedOutput: string;
}

export interface VsCodeChallengeExercise extends BaseExercise {
  type: 'vscode_challenge';
  title: string;
  filename: string;
  skeletonCode: string;
  tests: VsCodeTestCase[];
  solutionCode: string;
  solutionExplanation: string;
}

export type Exercise =
  | QcmExercise
  | FillBlankExercise
  | OrderLinesExercise
  | PredictOutputExercise
  | FindErrorExercise
  | VsCodeChallengeExercise;

export type ContentBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'definition'; term: string; definition: string }
  | { kind: 'c_est_a_dire'; text: string }
  | { kind: 'note'; title: string; items: string[] }
  | { kind: 'comparison_table'; headers: string[]; rows: string[][] }
  | { kind: 'terminal'; title: string; commands: string };

export interface OsInstallGuide {
  os: 'windows' | 'linux' | 'macos';
  label: string;
  checkFirstTitle: string;
  checkFirstSteps: string[];
  checkCommand?: string;
  installSteps: string[];
  verifyCommand: string;
  verifyExpected: string;
}

export interface LineExplanation {
  lines: string;
  explanation: string;
}

export interface Lesson {
  id: string;
  number: string;
  title: string;
  mainConcept: string;
  why: string;
  explanation: ContentBlock[];
  osInstallGuides?: OsInstallGuide[];
  codeExample: {
    title: string;
    filename: string;
    language: 'java' | 'bash';
    code: string;
    lineByLine: LineExplanation[];
  };
  exercises: Exercise[];
}

export interface MiniProject {
  id: string;
  number: string;
  title: string;
  summary: string;
  competencies: string[];
  challenge: VsCodeChallengeExercise;
}

export interface PlannedTopic {
  number: string;
  title: string;
  summary: string;
}

export interface Level {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  objective: string;
  status: 'available' | 'coming_soon';
  welcomeMessage?: {
    title: string;
    paragraphs: string[];
  };
  lessons: Lesson[];
  miniProjects: MiniProject[];
  plannedLessons?: PlannedTopic[];
  plannedProjects?: PlannedTopic[];
}

export interface Competency {
  id: string;
  category: 'comparaison' | 'classement' | 'conversion';
  title: string;
  description: string;
  levelNumber: number;
  requiredLessonIds?: string[];
  requiredProjectIds?: string[];
}
