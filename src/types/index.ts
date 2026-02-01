export interface CodeInput {
  id: string;
  label: string;
  content: string;
}

export interface DiffResult {
  type: 'added' | 'removed' | 'unchanged';
  value: string;
  lineNumber?: number;
}
