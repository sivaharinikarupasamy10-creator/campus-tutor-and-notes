export type Question = { course: string; q: string; options: string[]; answer: number; why: string };

export const questions: Question[] = [
  { course: "CS 201", q: "What is the average search time in a balanced binary search tree?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: 1, why: "Each comparison halves the remaining nodes, giving O(log n)." },
  { course: "MATH 220", q: "Eigenvalues of a matrix A are found by solving…", options: ["A·x = 0", "det(A − λI) = 0", "Aᵀ = A", "tr(A) = 0"], answer: 1, why: "The characteristic equation det(A − λI) = 0 gives the eigenvalues." },
  { course: "CHEM 230", q: "Which reaction proceeds through a carbocation intermediate?", options: ["SN2", "E2", "SN1", "Diels–Alder"], answer: 2, why: "SN1 is two-step: the leaving group departs first, forming a carbocation." },
  { course: "HIST 110", q: "In which year did World War I begin?", options: ["1905", "1914", "1918", "1939"], answer: 1, why: "War broke out in July 1914 after the assassination of Archduke Franz Ferdinand." },
  { course: "CS 201", q: "Which traversal of a BST returns values in sorted order?", options: ["Pre-order", "Post-order", "Level-order", "In-order"], answer: 3, why: "In-order visits left, root, right — ascending order for a BST." },
];

export const scoreQuiz = (answers: number[]) =>
  answers.reduce((s, a, i) => s + (questions[i]?.answer === a ? 1 : 0), 0);
