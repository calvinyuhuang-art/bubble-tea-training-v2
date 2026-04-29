export const mockAssignments = [
  {
    assignmentId: 'assignment-001',
    traineeId: 'trainee-001',
    traineeName: 'Mock Trainee',
    currentExamNumber: 3,
    assignedExam: {
      examId: 'exam-4',
      examNumber: 4,
      examTitle: 'Exam #4',
      status: 'Ready',
    },
  },
];

export function getAssignmentForTrainee(traineeId) {
  return (
    mockAssignments.find((assignment) => assignment.traineeId === traineeId) ||
    null
  );
}
