function getOverrideKey(questionId, blankIndex) {
  return `${questionId}:${blankIndex}`;
}

function buildWeakAreas(questions) {
  const weakAreaCounts = questions.reduce((counts, question) => {
    question.perBlankResults.forEach((blank) => {
      if (!blank.finalCorrect) {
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

function applyBlankReview(questionId, blank, overrides) {
  const overrideKey = getOverrideKey(questionId, blank.blankIndex);
  const hasOverride = Object.hasOwn(overrides, overrideKey);
  const finalCorrect = hasOverride ? overrides[overrideKey] : blank.correct;

  return {
    ...blank,
    autoCorrect: blank.correct,
    finalCorrect,
    overridden: hasOverride && finalCorrect !== blank.correct,
  };
}

function applyQuestionReview(question, overrides) {
  const perBlankResults = question.perBlankResults.map((blank) =>
    applyBlankReview(question.questionId, blank, overrides),
  );
  const correctCount = perBlankResults.filter((blank) => blank.finalCorrect).length;
  const totalCount = perBlankResults.length;

  return {
    ...question,
    perBlankResults,
    subScore: `${correctCount}/${totalCount}`,
    finalCorrect: correctCount === totalCount,
  };
}

export function makeOverrideKey(questionId, blankIndex) {
  return getOverrideKey(questionId, blankIndex);
}

export function applyManagerOverrides(submission, overrides) {
  const questions = submission.questions.map((question) =>
    applyQuestionReview(question, overrides),
  );

  return {
    ...submission,
    questions,
    weakAreas: buildWeakAreas(questions),
  };
}
