export function normalizeAnswer(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function gradeBlank(blank, traineeAnswer, blankIndex) {
  const correct =
    normalizeAnswer(traineeAnswer) === normalizeAnswer(blank.answer);

  return {
    blankIndex,
    prompt: blank.prompt,
    category: blank.category,
    traineeAnswer,
    correctAnswer: blank.answer,
    correct,
  };
}

function gradeQuestion(question, questionAnswers = []) {
  const perBlankResults = question.blanks.map((blank, blankIndex) =>
    gradeBlank(blank, questionAnswers[blankIndex] || '', blankIndex),
  );
  const correctCount = perBlankResults.filter((blank) => blank.correct).length;
  const totalCount = perBlankResults.length;

  return {
    questionId: question.id,
    questionText: question.questionText,
    drinkCondition: question.drinkCondition,
    perBlankResults,
    subScore: `${correctCount}/${totalCount}`,
    finalCorrect: correctCount === totalCount,
  };
}

function buildWeakAreas(questions) {
  const weakAreaCounts = questions.reduce((counts, question) => {
    question.perBlankResults.forEach((blank) => {
      if (!blank.correct) {
        counts[blank.category] = (counts[blank.category] || 0) + 1;
      }
    });

    return counts;
  }, {});

  return Object.entries(weakAreaCounts).map(([category, missedCount]) => ({
    category,
    missedCount,
  }));
}

export function gradeExamSubmission({
  examQuestions,
  answers,
  elapsedSeconds,
  examId = 'exam-1',
  examTitle = 'Exam #1',
}) {
  const questions = examQuestions.map((question) =>
    gradeQuestion(question, answers[question.id]),
  );

  return {
    examId,
    examTitle,
    elapsedSeconds,
    questions,
    weakAreas: buildWeakAreas(questions),
  };
}
