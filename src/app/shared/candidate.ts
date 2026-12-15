export type CandidateStatus = 'new' | 'interview' | 'hired';

export interface Candidate {
  id: number;
  name: string;
  status: CandidateStatus;
}

export const MOCK_CANDIDATES: Candidate[] = [
  { id: 1, name: 'Alice', status: 'new' },
  { id: 2, name: 'Bob', status: 'interview' },
  { id: 3, name: 'Sara', status: 'interview' },
  { id: 4, name: 'Sarah', status: 'new' },
  { id: 5, name: 'Lucas', status: 'new' },
  { id: 6, name: 'Amel', status: 'hired' },
];
