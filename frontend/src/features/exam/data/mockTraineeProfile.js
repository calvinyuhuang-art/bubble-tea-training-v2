export const mockTraineeProfile = {
  traineeId: 'trainee-001',
  traineeName: 'Mock Trainee',
  trainingStatus: 'In training',
  currentExamNumber: 4,
  currentWeakAreas: [
    {
      category: 'Ingredient Amount',
      missedCount: 4,
    },
    {
      category: 'Tea Fill Level',
      missedCount: 2,
    },
    {
      category: 'Sweetness Level',
      missedCount: 2,
    },
  ],
  roundHistory: [
    {
      examNumber: 1,
      examTitle: 'Exam #1',
      date: '2026-04-10',
      resultSummary: 'Final sub-scores: 2/4, 2/3',
      finalStatus: 'Reviewed',
    },
    {
      examNumber: 2,
      examTitle: 'Exam #2',
      date: '2026-04-14',
      resultSummary: 'Final sub-scores: 3/4, 2/2',
      finalStatus: 'Reviewed',
    },
    {
      examNumber: 3,
      examTitle: 'Exam #3',
      date: '2026-04-18',
      resultSummary: 'Final sub-scores: 3/3, 2/4',
      finalStatus: 'Reviewed',
    },
  ],
  repeatedWeakAreas: [
    {
      category: 'Ingredient Amount',
      missedCount: 4,
      rounds: ['Exam #1', 'Exam #2', 'Exam #3'],
    },
    {
      category: 'Tea Fill Level',
      missedCount: 2,
      rounds: ['Exam #1', 'Exam #3'],
    },
    {
      category: 'Sweetness Level',
      missedCount: 2,
      rounds: ['Exam #2', 'Exam #3'],
    },
  ],
  recipeMistakeHistory: [
    {
      drinkName: 'Mango Madness Milk Tea',
      drinkCondition: 'Medium Mango Madness 50 sugar',
      missCount: 2,
    },
    {
      drinkName: 'Honeydew Melon Milk Tea',
      drinkCondition: 'Large Honeydew No sugar added',
      missCount: 2,
    },
    {
      drinkName: 'Coconut',
      drinkCondition: 'Large Coconut 70 sugar',
      missCount: 1,
    },
  ],
};
