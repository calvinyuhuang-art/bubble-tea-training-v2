import OpenAI from 'openai';
import { env } from '../../config/env.js';
import { getCurrentAssignmentByTraineeName } from '../assignments/assignment.service.js';
import { getTraineeHistoryByName } from '../trainees/trainee-history.service.js';
import { findTraineeUserByIdentity } from '../users/user.service.js';
import { createAiDraftRecord } from './ai-draft.store.js';
import { loadTrainingSourceBanks, normalizeText } from './seed-loader.js';

const DEFAULT_QUESTION_COUNT = 10;
const MAX_QUESTION_COUNT = 20;
const WORDING_BATCH_SIZE = 5;
const OPENAI_MODEL = 'gpt-5.2';
const SAFE_VALIDATION_MESSAGE =
  'AI draft could not be safely validated. Please try again.';
const BALANCE_VALIDATION_MESSAGE =
  'AI draft did not meet balance rules. Please try again.';
const UNIQUE_REGENERATION_MESSAGE =
  'Not enough unique recipe options available to regenerate this draft.';

const planResponseSchema = {
  name: 'bubble_tea_exam_plan',
  strict: true,
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['examSize', 'makeup'],
    properties: {
      examSize: { type: 'integer' },
      makeup: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['sourceType', 'category', 'count', 'reason'],
          properties: {
            sourceType: {
              type: 'string',
              enum: ['repeatMistake', 'category', 'newRecipe'],
            },
            category: { type: 'string' },
            count: { type: 'integer' },
            reason: { type: 'string' },
          },
        },
      },
    },
  },
};

const wordingResponseSchema = {
  name: 'bubble_tea_question_wording_batch',
  strict: true,
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['questions'],
    properties: {
      questions: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['recipeId', 'questionText', 'blanks'],
          properties: {
            recipeId: { type: 'string' },
            questionText: { type: 'string' },
            blanks: {
              type: 'array',
              items: {
                type: 'object',
                additionalProperties: false,
                required: ['componentName', 'prompt', 'category'],
                properties: {
                  componentName: { type: 'string' },
                  prompt: { type: 'string' },
                  category: { type: 'string' },
                },
              },
            },
          },
        },
      },
    },
  },
};

function buildDisabledResponse(message) {
  return {
    aiEnabled: false,
    message,
  };
}

function buildSafeValidationResponse() {
  return {
    aiEnabled: true,
    message: SAFE_VALIDATION_MESSAGE,
  };
}

function buildBalanceValidationResponse() {
  return {
    aiEnabled: true,
    message: BALANCE_VALIDATION_MESSAGE,
  };
}

function createDraftId() {
  return `draft_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function normalizeQuestionCount(value) {
  const questionCount = Number(value);

  if (!Number.isFinite(questionCount)) {
    return DEFAULT_QUESTION_COUNT;
  }

  return Math.min(Math.max(Math.round(questionCount), 1), MAX_QUESTION_COUNT);
}

function getDrinkIdentityFromCondition(drinkCondition) {
  return normalizeText(drinkCondition)
    .replace(/\bmedium\b/g, ' ')
    .replace(/\blarge\b/g, ' ')
    .replace(/\b\d+\b/g, ' ')
    .replace(/\bsugar\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getRecipeDrinkIdentity(recipe) {
  return (
    normalizeText(recipe?.drinkName) ||
    getDrinkIdentityFromCondition(recipe?.drinkCondition)
  );
}

function shuffleItems(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

function buildTargetWeakAreas(history) {
  const categories = [
    ...(history.currentWeakAreas || []).map((weakArea) => weakArea.category),
    ...(history.repeatedWeakAreas || []).map((weakArea) => weakArea.category),
  ].filter(isNonEmptyString);

  return Array.from(new Set(categories)).slice(0, 6);
}

function countByValue(items, getValue) {
  return items.reduce((counts, item) => {
    const value = String(getValue(item) || '').trim();

    if (value) {
      counts[value] = (counts[value] || 0) + 1;
    }

    return counts;
  }, {});
}

function buildAvailableComposition(recipeRecords) {
  return {
    sizes: Object.keys(countByValue(recipeRecords, (recipe) => recipe.size)),
    sugarLevels: Object.keys(
      countByValue(recipeRecords, (recipe) => recipe.sugarLevel),
    ).sort((left, right) => Number(right) - Number(left)),
  };
}

function getRecipeForMistake(mistake, banks) {
  const mistakeKey = normalizeText(mistake.drinkCondition || mistake.drinkName);

  if (!mistakeKey) {
    return null;
  }

  const inferredSize = mistakeKey.includes('medium')
    ? 'Medium'
    : mistakeKey.includes('large')
      ? 'Large'
      : '';
  const sugarMatch = mistakeKey.match(/\b(100|70|50|30|0)\s*(?:sugar)?\b/);
  const inferredSugarLevel = mistakeKey.includes('no sugar')
    ? '0'
    : sugarMatch?.[1] || '';
  const sourceExampleMatches = banks.recipeRecords.filter(
    (recipe) => normalizeText(recipe.sourceConditionExample) === mistakeKey,
  );

  if (sourceExampleMatches.length > 0) {
    return (
      sourceExampleMatches.find(
        (recipe) =>
          (!inferredSize || recipe.size === inferredSize) &&
          (!inferredSugarLevel || recipe.sugarLevel === inferredSugarLevel),
      ) || sourceExampleMatches[0]
    );
  }

  return (
    banks.indexes.recipesByDrinkCondition.get(mistakeKey) ||
    null
  );
}

function incrementMapValue(map, key, amount = 1) {
  if (!key) {
    return;
  }

  map.set(key, (map.get(key) || 0) + amount);
}

function getTopWeightedKeys(map, limit = 3) {
  return Array.from(map.entries())
    .sort((left, right) => {
      const countDelta = right[1] - left[1];

      if (countDelta !== 0) {
        return countDelta;
      }

      return String(left[0]).localeCompare(String(right[0]));
    })
    .slice(0, limit)
    .map(([key]) => key);
}

function buildTargetedWeakPatternContext(history, banks) {
  const sizeCounts = new Map();
  const sugarCounts = new Map();
  const categoryCounts = new Map();
  const missedRecipeIds = new Set();

  (history.recipeMistakeHistory || []).forEach((mistake) => {
    const recipe = getRecipeForMistake(mistake, banks);
    const missCount = Math.max(Number(mistake.missCount) || 1, 1);

    if (!recipe) {
      return;
    }

    missedRecipeIds.add(recipe.recipeId);
    incrementMapValue(sizeCounts, recipe.size, missCount);
    incrementMapValue(sugarCounts, recipe.sugarLevel, missCount);

    if (['70', '50', '30'].includes(recipe.sugarLevel)) {
      incrementMapValue(sugarCounts, 'partial sweetness', missCount);
    }

    if (['100', '0'].includes(recipe.sugarLevel)) {
      incrementMapValue(sugarCounts, 'edge sweetness', missCount);
    }
  });

  [...(history.currentWeakAreas || []), ...(history.repeatedWeakAreas || [])].forEach(
    (weakArea) => {
      incrementMapValue(
        categoryCounts,
        weakArea.category,
        Math.max(Number(weakArea.missedCount) || 1, 1),
      );
    },
  );

  const topSizes = getTopWeightedKeys(sizeCounts, 2);
  const topSugarPatterns = getTopWeightedKeys(sugarCounts, 3);
  const topCategories = getTopWeightedKeys(categoryCounts, 3);
  const targetedWeakPatterns = [
    ...topSugarPatterns,
    ...topSizes.map((size) => `${size} size`),
    ...topCategories,
  ].slice(0, 6);

  return {
    sizeCounts: Object.fromEntries(sizeCounts),
    sugarCounts: Object.fromEntries(sugarCounts),
    categoryCounts: Object.fromEntries(categoryCounts),
    topSizes,
    topSugarPatterns,
    topCategories,
    targetedWeakPatterns,
    missedRecipeIds,
  };
}

function buildPlanningContext({
  trainee,
  history,
  questionCount,
  categories,
  availableComposition,
  targetedPatternContext,
}) {
  const traineeDisplayName = `${trainee.firstName || ''} ${trainee.lastName || ''}`.trim() || trainee.username;

  return {
    trainee: {
      username: trainee.username,
      displayName: traineeDisplayName,
    },
    request: {
      examSize: questionCount,
    },
    trainingSummary: {
      trainingStatus: history.trainingStatus,
      currentExamNumber: history.currentExamNumber,
      currentWeakAreas: history.currentWeakAreas,
      repeatedWeakAreas: history.repeatedWeakAreas,
      recipeMistakeHistory: history.recipeMistakeHistory.slice(0, 10),
      recentRounds: history.roundHistory.slice(-5),
    },
    availableRecipeCategories: categories.slice(0, 40),
    availableComposition,
    balanceGuidance: {
      sizes:
        'Prefer size patterns the trainee has missed, while avoiding all one size.',
      sugarLevels:
        'Prefer sugar patterns the trainee has missed. 70/50/30 can be treated as a partial sweetness training cluster. 100 and 0 are edge sugar levels; include them when useful, not equally by default.',
      priority:
        'Trainee weakness patterns come first, variety second. Do not force equal distribution unless trainee history supports it.',
    },
    targetedPatternContext: {
      topSizes: targetedPatternContext.topSizes,
      topSugarPatterns: targetedPatternContext.topSugarPatterns,
      topCategories: targetedPatternContext.topCategories,
      targetedWeakPatterns: targetedPatternContext.targetedWeakPatterns,
    },
  };
}

function parseJsonObject(rawContent) {
  if (!isNonEmptyString(rawContent)) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawContent);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : null;
  } catch {
    return null;
  }
}

function normalizePlanItem(item, remainingCount) {
  if (!item || typeof item !== 'object' || !remainingCount) {
    return null;
  }

  const sourceType = String(item.sourceType || '').trim();

  if (!['repeatMistake', 'category', 'newRecipe'].includes(sourceType)) {
    return null;
  }

  const count = Math.min(
    Math.max(Math.round(Number(item.count)) || 0, 0),
    remainingCount,
  );

  if (count <= 0) {
    return null;
  }

  return {
    sourceType,
    category: String(item.category || '').trim(),
    count,
    reason: String(item.reason || '').trim() || 'Backend-validated plan item',
  };
}

function validatePlan(plan, requestedQuestionCount) {
  if (!plan || typeof plan !== 'object' || !Array.isArray(plan.makeup)) {
    return null;
  }

  const examSize = requestedQuestionCount;
  const makeup = [];
  let remainingCount = examSize;

  plan.makeup.forEach((item) => {
    const normalized = normalizePlanItem(item, remainingCount);

    if (normalized) {
      makeup.push(normalized);
      remainingCount -= normalized.count;
    }
  });

  if (remainingCount > 0) {
    makeup.push({
      sourceType: 'newRecipe',
      category: '',
      count: remainingCount,
      reason: 'Backend fill to reach requested exam size',
    });
  }

  return makeup.length > 0 ? { examSize, makeup } : null;
}

function buildFallbackPlan({ questionCount, history }) {
  const repeatedWeakArea = history.repeatedWeakAreas?.[0]?.category || '';
  const currentWeakArea = history.currentWeakAreas?.[0]?.category || repeatedWeakArea;
  const repeatCount = history.recipeMistakeHistory?.length ? Math.min(2, questionCount) : 0;
  const remainingAfterRepeats = questionCount - repeatCount;
  const weakCount = Math.min(4, remainingAfterRepeats);
  const coverageCount = questionCount - repeatCount - weakCount;
  const makeup = [];

  if (repeatCount > 0) {
    makeup.push({
      sourceType: 'repeatMistake',
      category: '',
      count: repeatCount,
      reason: 'Repeat missed drink conditions from trainee history',
    });
  }

  if (weakCount > 0) {
    makeup.push({
      sourceType: 'category',
      category: currentWeakArea,
      count: weakCount,
      reason: 'Target current or repeated weak area',
    });
  }

  if (coverageCount > 0) {
    makeup.push({
      sourceType: 'newRecipe',
      category: '',
      count: coverageCount,
      reason: 'Balanced coverage from explicit recipe bank',
    });
  }

  return {
    examSize: questionCount,
    makeup,
  };
}

async function requestPlanFromOpenAI({ client, trainee, history, questionCount, banks }) {
  const availableComposition = buildAvailableComposition(banks.recipeRecords);
  const targetedPatternContext = buildTargetedWeakPatternContext(history, banks);
  const planningContext = buildPlanningContext({
    trainee,
    history,
    questionCount,
    categories: banks.categories,
    availableComposition,
    targetedPatternContext,
  });
  const response = await client.chat.completions.create({
    model: OPENAI_MODEL,
    messages: [
      {
        role: 'developer',
        content:
          'Create only a high-level exam makeup plan. Do not write questions and do not include answer keys.',
      },
      {
        role: 'user',
        content: `
Plan a bubble tea training exam for manager review.

Rules:
- Return JSON only.
- examSize must be ${questionCount}.
- Use sourceType repeatMistake for previously missed drink conditions.
- Use sourceType category for weak-area targeting.
- Use sourceType newRecipe for coverage from the recipe bank.
- Plan for targeted variety, not equal distribution.
- Prioritize trainee weakness patterns first.
- Use variety to avoid over-concentration, not to force perfect coverage.
- Partial sweetness levels 70, 50, and 30 can be treated as a meaningful training cluster.
- 100 and 0 are edge sugar levels; include them when useful, not equally by default.
- Mix Medium and Large drinks when available, weighted toward missed size patterns.
- Avoid a plan that would select all questions from the same size.
- Avoid a plan that would select all questions from the same sugar level.
- Do not include recipe answers.
- Do not invent drink conditions.

Context:
${JSON.stringify(planningContext, null, 2)}
        `.trim(),
      },
    ],
    response_format: {
      type: 'json_schema',
      json_schema: planResponseSchema,
    },
  });

  return validatePlan(
    parseJsonObject(response.choices?.[0]?.message?.content || ''),
    questionCount,
  );
}

function categoryMatchesRecipe(recipe, category) {
  const normalizedCategory = normalizeText(category);

  if (!normalizedCategory) {
    return true;
  }

  const searchableValues = [
    recipe.drinkName,
    recipe.method,
    recipe.size,
    recipe.sugarLevel,
    recipe.sourceRecipeName,
    ...recipe.components.map((component) => component.category),
    ...recipe.components.map((component) => component.name),
  ]
    .map(normalizeText)
    .filter(Boolean);

  return searchableValues.some(
    (value) =>
      value === normalizedCategory ||
      value.includes(normalizedCategory) ||
      normalizedCategory.includes(value),
  );
}

function buildUsedConditionKeys(source, banks) {
  const keys = new Set([normalizeText(source.drinkCondition)]);

  if (source.sourceType === 'questionBank') {
    banks.recipeRecords.forEach((recipe) => {
      if (normalizeText(recipe.sourceConditionExample) === normalizeText(source.drinkCondition)) {
        keys.add(recipe.normalizedDrinkCondition);
      }
    });
  }

  if (source.sourceType === 'recipeBank' && source.sourceConditionExample) {
    keys.add(normalizeText(source.sourceConditionExample));
  }

  return keys;
}

function buildUsedDrinkIdentityKeys(source, banks) {
  const keys = new Set();

  if (source.sourceType === 'recipeBank') {
    const recipe =
      banks.indexes.recipesById.get(source.recipeId) ||
      banks.indexes.recipesByDrinkCondition.get(
        normalizeText(source.drinkCondition),
      ) ||
      source;
    const recipeIdentity = getRecipeDrinkIdentity(recipe);

    if (recipeIdentity) {
      keys.add(recipeIdentity);
    }
  }

  if (source.sourceType === 'questionBank') {
    banks.recipeRecords.forEach((recipe) => {
      if (
        normalizeText(recipe.sourceConditionExample) ===
          normalizeText(source.drinkCondition) ||
        recipe.normalizedDrinkCondition === normalizeText(source.drinkCondition)
      ) {
        const recipeIdentity = getRecipeDrinkIdentity(recipe);

        if (recipeIdentity) {
          keys.add(recipeIdentity);
        }
      }
    });
  }

  const fallbackIdentity = getDrinkIdentityFromCondition(source.drinkCondition);

  if (fallbackIdentity) {
    keys.add(fallbackIdentity);
  }

  return keys;
}

function hasUsedCondition(source, usedConditionKeys, banks) {
  return Array.from(buildUsedConditionKeys(source, banks)).some((key) =>
    usedConditionKeys.has(key),
  );
}

function markUsedCondition(source, usedConditionKeys, banks) {
  buildUsedConditionKeys(source, banks).forEach((key) => usedConditionKeys.add(key));
}

function hasUsedDrinkIdentity(source, usedDrinkIdentityKeys, banks) {
  return Array.from(buildUsedDrinkIdentityKeys(source, banks)).some((key) =>
    usedDrinkIdentityKeys.has(key),
  );
}

function markUsedDrinkIdentity(source, usedDrinkIdentityKeys, banks) {
  buildUsedDrinkIdentityKeys(source, banks).forEach((key) =>
    usedDrinkIdentityKeys.add(key),
  );
}

function findQuestionBankRepeat(mistake, banks) {
  const mistakeKey = normalizeText(mistake.drinkCondition || mistake.drinkName);
  return banks.indexes.questionsByDrinkCondition.get(mistakeKey) || null;
}

function findRecipeRepeat(mistake, banks) {
  return getRecipeForMistake(mistake, banks);
}

function selectRepeatMistakeSources({
  count,
  history,
  banks,
  usedConditionKeys,
  usedQuestionTextKeys,
  usedDrinkIdentityKeys,
}) {
  const selected = [];
  const mistakes = history.recipeMistakeHistory || [];

  for (const mistake of mistakes) {
    if (selected.length >= count) {
      break;
    }

    const question = findQuestionBankRepeat(mistake, banks);

    if (
      question &&
      !hasUsedCondition(question, usedConditionKeys, banks) &&
      !hasUsedDrinkIdentity(question, usedDrinkIdentityKeys, banks) &&
      !usedQuestionTextKeys.has(normalizeText(question.questionText))
    ) {
      selected.push({
        sourceKind: 'reusedQuestion',
        reason: 'repeatMistake',
        source: question,
      });
      markUsedCondition(question, usedConditionKeys, banks);
      markUsedDrinkIdentity(question, usedDrinkIdentityKeys, banks);
      usedQuestionTextKeys.add(normalizeText(question.questionText));
      continue;
    }

    const recipe = findRecipeRepeat(mistake, banks);

    if (
      recipe &&
      !hasUsedCondition(recipe, usedConditionKeys, banks) &&
      !hasUsedDrinkIdentity(recipe, usedDrinkIdentityKeys, banks)
    ) {
      selected.push({
        sourceKind: 'generatedRecipe',
        reason: 'repeatMistake',
        source: recipe,
      });
      markUsedCondition(recipe, usedConditionKeys, banks);
      markUsedDrinkIdentity(recipe, usedDrinkIdentityKeys, banks);
    }
  }

  return selected;
}

function scoreRecipeForWeakAreas(recipe, weakAreas) {
  const normalizedWeakAreas = weakAreas.map(normalizeText).filter(Boolean);

  return recipe.components.reduce((score, component) => {
    const category = normalizeText(component.category);
    const name = normalizeText(component.name);
    const matched = normalizedWeakAreas.some(
      (weakArea) =>
        category === weakArea ||
        category.includes(weakArea) ||
        name.includes(weakArea),
    );

    return matched ? score + 1 : score;
  }, 0);
}

function scoreRecipeForTargetedPatterns(recipe, targetedPatternContext) {
  let score = 0;
  const sizeWeight = targetedPatternContext.sizeCounts[recipe.size] || 0;
  const sugarWeight = targetedPatternContext.sugarCounts[recipe.sugarLevel] || 0;
  const partialSweetnessWeight =
    ['70', '50', '30'].includes(recipe.sugarLevel)
      ? targetedPatternContext.sugarCounts['partial sweetness'] || 0
      : 0;
  const edgeSweetnessWeight =
    ['100', '0'].includes(recipe.sugarLevel)
      ? targetedPatternContext.sugarCounts['edge sweetness'] || 0
      : 0;

  score += sizeWeight * 18;
  score += sugarWeight * 24;
  score += partialSweetnessWeight * 10;
  score += edgeSweetnessWeight * 6;

  recipe.components.forEach((component) => {
    score += (targetedPatternContext.categoryCounts[component.category] || 0) * 16;
  });

  if (targetedPatternContext.missedRecipeIds.has(recipe.recipeId)) {
    score += 80;
  }

  return score;
}

function getRecipeForSelectedSource(selectedSource, banks) {
  if (selectedSource.sourceKind === 'generatedRecipe') {
    return selectedSource.source;
  }

  if (selectedSource.sourceKind === 'reusedQuestion') {
    return getRecipeForMistake(
      { drinkCondition: selectedSource.source.drinkCondition },
      banks,
    );
  }

  return null;
}

function getSelectedRecipeRecords(selectedSources, banks) {
  return selectedSources
    .map((selectedSource) => getRecipeForSelectedSource(selectedSource, banks))
    .filter(Boolean);
}

function buildCompositionDistribution(selectedSources, banks) {
  const selectedRecipes = getSelectedRecipeRecords(selectedSources, banks);

  return {
    sizeDistribution: countByValue(selectedRecipes, (recipe) => recipe.size),
    sugarDistribution: countByValue(
      selectedRecipes,
      (recipe) => recipe.sugarLevel,
    ),
  };
}

function getMaxDistributionCount(distribution) {
  return Math.max(0, ...Object.values(distribution));
}

function hasMultipleAvailableValues(recipeRecords, getValue) {
  return new Set(recipeRecords.map(getValue).filter(isNonEmptyString)).size > 1;
}

function validateSelectedComposition(selectedSources, banks) {
  const generatedRecipeSources = selectedSources.filter(
    (source) => source.sourceKind === 'generatedRecipe',
  );
  const generatedRecipes = generatedRecipeSources.map((source) => source.source);
  const generatedCount = generatedRecipes.length;

  if (generatedCount < 3) {
    return true;
  }

  const sizeDistribution = countByValue(generatedRecipes, (recipe) => recipe.size);
  const sugarDistribution = countByValue(
    generatedRecipes,
    (recipe) => recipe.sugarLevel,
  );
  const availableSizesCanVary = hasMultipleAvailableValues(
    banks.recipeRecords,
    (recipe) => recipe.size,
  );
  const availableSugarsCanVary = hasMultipleAvailableValues(
    banks.recipeRecords,
    (recipe) => recipe.sugarLevel,
  );

  if (
    availableSizesCanVary &&
    Object.keys(sizeDistribution).length === 1 &&
    generatedCount >= 3
  ) {
    return false;
  }

  if (
    availableSugarsCanVary &&
    Object.keys(sugarDistribution).length === 1 &&
    generatedCount >= 3
  ) {
    return false;
  }

  if (availableSugarsCanVary && generatedCount >= 5) {
    const maxAllowedDominance =
      generatedCount >= 8
        ? Math.ceil(generatedCount * 0.7)
        : Math.ceil(generatedCount * 0.8);

    if (getMaxDistributionCount(sugarDistribution) > maxAllowedDominance) {
      return false;
    }
  }

  return true;
}

function scoreRecipeForBalance(recipe, selectedSources, banks) {
  const selectedRecipes = getSelectedRecipeRecords(selectedSources, banks);
  const sizeCounts = countByValue(selectedRecipes, (item) => item.size);
  const sugarCounts = countByValue(selectedRecipes, (item) => item.sugarLevel);
  const currentSizeCount = sizeCounts[recipe.size] || 0;
  const currentSugarCount = sugarCounts[recipe.sugarLevel] || 0;

  return currentSizeCount * -8 + currentSugarCount * -10;
}

function scoreRecipeCandidate(
  recipe,
  selectedSources,
  banks,
  weakAreas,
  targetedPatternContext,
) {
  return (
    scoreRecipeForWeakAreas(recipe, weakAreas) * 100 +
    scoreRecipeForTargetedPatterns(recipe, targetedPatternContext) +
    scoreRecipeForBalance(recipe, selectedSources, banks)
  );
}

function selectRecipeSources({
  count,
  category,
  banks,
  usedConditionKeys,
  usedDrinkIdentityKeys,
  weakAreas,
  selectedSources,
  targetedPatternContext,
  randomizeCandidates = false,
  selectionMetrics = null,
}) {
  const selected = [];
  const candidateRecipes = banks.recipeRecords
    .filter((recipe) => categoryMatchesRecipe(recipe, category))
    .filter(
      (recipe) =>
        !hasUsedCondition(recipe, usedConditionKeys, banks) &&
        !hasUsedDrinkIdentity(recipe, usedDrinkIdentityKeys, banks),
    );
  const candidatePool = randomizeCandidates
    ? shuffleItems(candidateRecipes)
    : candidateRecipes;
  const pickedRecipeIds = new Set();

  if (selectionMetrics) {
    selectionMetrics.eligibleCandidateCount += candidateRecipes.length;
  }

  while (selected.length < count) {
    const currentSelectedSources = [...selectedSources, ...selected];
    const bestRecipe = candidatePool
      .filter(
        (recipe) =>
          !pickedRecipeIds.has(recipe.recipeId) &&
          !hasUsedCondition(recipe, usedConditionKeys, banks) &&
          !hasUsedDrinkIdentity(recipe, usedDrinkIdentityKeys, banks),
      )
      .sort((left, right) => {
        const scoreDelta =
          scoreRecipeCandidate(
            right,
            currentSelectedSources,
            banks,
            weakAreas,
            targetedPatternContext,
          ) -
          scoreRecipeCandidate(
            left,
            currentSelectedSources,
            banks,
            weakAreas,
            targetedPatternContext,
          );

        if (scoreDelta !== 0) {
          return scoreDelta;
        }

        if (randomizeCandidates) {
          return 0;
        }

        return left.drinkCondition.localeCompare(right.drinkCondition);
      })[0];

    if (!bestRecipe) {
      break;
    }

    pickedRecipeIds.add(bestRecipe.recipeId);
    selected.push({
      sourceKind: 'generatedRecipe',
      reason: category ? `category:${category}` : 'newRecipe',
      source: bestRecipe,
    });
    markUsedCondition(bestRecipe, usedConditionKeys, banks);
    markUsedDrinkIdentity(bestRecipe, usedDrinkIdentityKeys, banks);
  }

  if (selectionMetrics) {
    selectionMetrics.selectedCandidateCount += selected.length;
  }

  return selected;
}

function selectSourcesFromPlan({
  plan,
  history,
  banks,
  avoidConditionKeys = [],
  avoidQuestionTextKeys = [],
  avoidDrinkIdentityKeys = [],
  randomizeCandidates = false,
  selectionMetrics = null,
}) {
  const selected = [];
  const usedConditionKeys = new Set(
    avoidConditionKeys.map(normalizeText).filter(Boolean),
  );
  const usedQuestionTextKeys = new Set(
    avoidQuestionTextKeys.map(normalizeText).filter(Boolean),
  );
  const usedDrinkIdentityKeys = new Set(
    avoidDrinkIdentityKeys.map(normalizeText).filter(Boolean),
  );
  const weakAreas = buildTargetWeakAreas(history);
  const targetedPatternContext = buildTargetedWeakPatternContext(history, banks);

  plan.makeup.forEach((item) => {
    const remainingCount = plan.examSize - selected.length;

    if (remainingCount <= 0) {
      return;
    }

    const itemCount = Math.min(item.count, remainingCount);
    const itemSources =
      item.sourceType === 'repeatMistake'
        ? selectRepeatMistakeSources({
            count: itemCount,
            history,
            banks,
            usedConditionKeys,
            usedQuestionTextKeys,
            usedDrinkIdentityKeys,
          })
        : selectRecipeSources({
            count: itemCount,
            category: item.category,
            banks,
            usedConditionKeys,
            usedDrinkIdentityKeys,
            weakAreas,
            selectedSources: selected,
            targetedPatternContext,
            randomizeCandidates,
            selectionMetrics,
          });

    selected.push(...itemSources);
  });

  if (selected.length < plan.examSize) {
    selected.push(
      ...selectRecipeSources({
        count: plan.examSize - selected.length,
        category: '',
        banks,
        usedConditionKeys,
        usedDrinkIdentityKeys,
        weakAreas,
        selectedSources: selected,
        targetedPatternContext,
        randomizeCandidates,
        selectionMetrics,
      }),
    );
  }

  return selected.slice(0, plan.examSize);
}

function chunkArray(items, size) {
  const chunks = [];

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}

function buildWordingBatchPrompt(sources) {
  const recipes = sources.map(({ source }) => ({
    recipeId: source.recipeId,
    drinkCondition: source.drinkCondition,
    drinkName: source.drinkName,
    size: source.size,
    sugarLevel: source.sugarLevel,
    method: source.method,
    availableComponents: source.components.map((component) => ({
      name: component.name,
      category: component.category,
    })),
  }));

  return `
Generate fill-in-the-blank wording for the selected recipe records.

Rules:
- Return JSON only.
- Return one question for every recipeId supplied.
- Do not include answer values.
- Use only componentName values from availableComponents.
- Choose 2 to 4 useful blanks per question when possible.
- Vary questionText wording within this batch.
- Do not assign the exam.

Selected recipe records:
${JSON.stringify(recipes, null, 2)}
  `.trim();
}

function parseWordingBatch(rawContent, expectedRecipeIds) {
  const parsed = parseJsonObject(rawContent);

  if (!parsed || !Array.isArray(parsed.questions)) {
    return null;
  }

  const expectedIdSet = new Set(expectedRecipeIds);
  const questions = parsed.questions.filter(
    (question) =>
      question &&
      expectedIdSet.has(question.recipeId) &&
      isNonEmptyString(question.questionText) &&
      Array.isArray(question.blanks) &&
      question.blanks.length > 0,
  );

  return questions.length === expectedRecipeIds.length ? questions : null;
}

async function requestWordingBatchFromOpenAI({ client, sources }) {
  const expectedRecipeIds = sources.map(({ source }) => source.recipeId);
  const response = await client.chat.completions.create({
    model: OPENAI_MODEL,
    messages: [
      {
        role: 'developer',
        content:
          'Generate only question wording and selected component prompts. Never generate answer values.',
      },
      {
        role: 'user',
        content: buildWordingBatchPrompt(sources),
      },
    ],
    response_format: {
      type: 'json_schema',
      json_schema: wordingResponseSchema,
    },
  });

  return parseWordingBatch(
    response.choices?.[0]?.message?.content || '',
    expectedRecipeIds,
  );
}

function fallbackWordingForRecipe(recipe) {
  return {
    recipeId: recipe.recipeId,
    questionText: `Fill in the missing recipe details for ${recipe.drinkCondition}.`,
    blanks: recipe.components.slice(0, Math.min(4, recipe.components.length)).map((component) => ({
      componentName: component.name,
      prompt: component.category === 'Tea Base' ? 'What tea base' : `How much ${component.name}`,
      category: component.category,
    })),
  };
}

async function buildWordingDrafts({ client, generatedSources }) {
  const wordingByRecipeId = new Map();
  const batches = chunkArray(generatedSources, WORDING_BATCH_SIZE);

  for (const batch of batches) {
    const wordingBatch = await requestWordingBatchFromOpenAI({
      client,
      sources: batch,
    }).catch(() => null);

    if (!wordingBatch) {
      return null;
    }

    wordingBatch.forEach((question) => {
      wordingByRecipeId.set(question.recipeId, question);
    });
  }

  return wordingByRecipeId;
}

function findComponent(recipe, componentName) {
  const normalizedComponentName = normalizeText(componentName);

  return recipe.components.find(
    (component) => component.normalizedName === normalizedComponentName,
  );
}

function buildGeneratedQuestion({ selectedSource, wording }) {
  const recipe = selectedSource.source;
  const selectedBlanks = wording.blanks
    .map((blank, index) => {
      const component = findComponent(recipe, blank.componentName);

      if (!component || !isNonEmptyString(blank.prompt)) {
        return null;
      }

      return {
        blankIndex: index + 1,
        prompt: String(blank.prompt).trim(),
        answer: component.amount,
        category: component.category,
      };
    })
    .filter(Boolean);

  if (selectedBlanks.length === 0) {
    return null;
  }

  return {
    questionText: wording.questionText.trim(),
    drinkCondition: recipe.drinkCondition,
    blanks: selectedBlanks,
    source: {
      type: 'recipeBank',
      recipeId: recipe.recipeId,
    },
  };
}

function buildReusedQuestion(selectedSource) {
  const question = selectedSource.source;

  return {
    questionText: question.questionText,
    drinkCondition: question.drinkCondition,
    blanks: question.blanks.map((blank) => ({
      prompt: blank.prompt,
      answer: blank.answer,
      category: blank.category,
    })),
    source: {
      type: 'questionBank',
      sourceRow: question.sourceRow,
    },
  };
}

function validateQuestionAgainstSource(question, banks) {
  if (
    !question ||
    !isNonEmptyString(question.questionText) ||
    !isNonEmptyString(question.drinkCondition) ||
    !Array.isArray(question.blanks) ||
    question.blanks.length === 0
  ) {
    return false;
  }

  if (question.source?.type === 'questionBank') {
    const sourceQuestion = banks.indexes.questionsByDrinkCondition.get(
      normalizeText(question.drinkCondition),
    );

    if (!sourceQuestion) {
      return false;
    }

    return question.blanks.every((blank) =>
      sourceQuestion.blanks.some(
        (sourceBlank) =>
          normalizeText(sourceBlank.prompt) === normalizeText(blank.prompt) &&
          normalizeText(sourceBlank.answer) === normalizeText(blank.answer) &&
          normalizeText(sourceBlank.category) === normalizeText(blank.category),
      ),
    );
  }

  if (question.source?.type === 'recipeBank') {
    const sourceRecipe = banks.indexes.recipesById.get(question.source.recipeId);

    if (!sourceRecipe) {
      return false;
    }

    if (normalizeText(sourceRecipe.drinkCondition) !== normalizeText(question.drinkCondition)) {
      return false;
    }

    return question.blanks.every((blank) =>
      sourceRecipe.components.some(
        (component) =>
          normalizeText(component.amount) === normalizeText(blank.answer) &&
          normalizeText(component.category) === normalizeText(blank.category),
      ),
    );
  }

  return false;
}

function getQuestionRecipe(question, banks) {
  if (question.source?.type === 'recipeBank') {
    return banks.indexes.recipesById.get(question.source.recipeId) || null;
  }

  const normalizedDrinkCondition = normalizeText(question.drinkCondition);

  return (
    banks.indexes.recipesByDrinkCondition.get(normalizedDrinkCondition) ||
    banks.recipeRecords.find(
      (recipe) =>
        normalizeText(recipe.sourceConditionExample) === normalizedDrinkCondition,
    ) ||
    null
  );
}

function getQuestionDrinkIdentity(question, banks) {
  const recipe = getQuestionRecipe(question, banks);

  return (
    getRecipeDrinkIdentity(recipe) ||
    getDrinkIdentityFromCondition(question?.drinkCondition)
  );
}

function buildQuestionDistribution(questions, banks) {
  const recipes = questions
    .map((question) => getQuestionRecipe(question, banks))
    .filter(Boolean);

  return {
    sizeDistribution: countByValue(recipes, (recipe) => recipe.size),
    sugarDistribution: countByValue(recipes, (recipe) => recipe.sugarLevel),
  };
}

export function validateFinalDraft(
  draftExam,
  banks,
  requestedQuestionCount,
  options = {},
) {
  if (
    !draftExam ||
    !Array.isArray(draftExam.draftQuestions) ||
    requestedQuestionCount < 1 ||
    draftExam.draftQuestions.length !== requestedQuestionCount
  ) {
    return false;
  }

  const drinkConditions = new Set();
  const questionTexts = new Set();
  const drinkIdentities = new Set();

  for (const question of draftExam.draftQuestions) {
    const normalizedDrinkCondition = normalizeText(question.drinkCondition);
    const normalizedQuestionText = normalizeText(question.questionText);
    const normalizedDrinkIdentity = getQuestionDrinkIdentity(question, banks);

    if (
      !normalizedDrinkCondition ||
      !normalizedQuestionText ||
      !normalizedDrinkIdentity ||
      drinkConditions.has(normalizedDrinkCondition) ||
      questionTexts.has(normalizedQuestionText) ||
      (!options.allowDuplicateDrinkFamilies &&
        drinkIdentities.has(normalizedDrinkIdentity))
    ) {
      return false;
    }

    drinkConditions.add(normalizedDrinkCondition);
    questionTexts.add(normalizedQuestionText);
    drinkIdentities.add(normalizedDrinkIdentity);

    if (!validateQuestionAgainstSource(question, banks)) {
      return false;
    }
  }

  return true;
}

export function validateDraftQuestionsAgainstSource({
  questions,
  expectedQuestionCount,
  allowDuplicateDrinkFamilies = false,
}) {
  const banks = loadTrainingSourceBanks();

  if (!banks.available) {
    return {
      valid: false,
      message: banks.message,
    };
  }

  const draftExam = {
    draftQuestions: questions,
  };

  if (
    !validateFinalDraft(draftExam, banks, expectedQuestionCount, {
      allowDuplicateDrinkFamilies,
    })
  ) {
    return {
      valid: false,
      message: SAFE_VALIDATION_MESSAGE,
    };
  }

  return {
    valid: true,
    message: '',
  };
}

function buildRegeneratedPlanSummary({
  existingPlanSummary,
  keptQuestions,
  replacementQuestions,
  mergedQuestions,
  banks,
  targetedPatternContext,
}) {
  const { sizeDistribution, sugarDistribution } = buildQuestionDistribution(
    mergedQuestions,
    banks,
  );

  return {
    ...(existingPlanSummary || {}),
    examSize: mergedQuestions.length,
    makeup: [
      {
        sourceType: 'keptDraftQuestion',
        category: '',
        count: keptQuestions.length,
        reason: 'Manager-selected questions preserved from current draft',
      },
      {
        sourceType: 'regeneratedQuestion',
        category: '',
        count: replacementQuestions.length,
        reason: 'Replacement questions generated for unselected slots',
      },
    ],
    sizeDistribution,
    sugarDistribution,
    targetedWeakPatterns:
      existingPlanSummary?.targetedWeakPatterns ||
      targetedPatternContext.targetedWeakPatterns,
  };
}

function logRegenerationStatus({
  requestedCount,
  eligibleCandidateCount = 0,
  selectedCandidateCount = 0,
  generatedCount,
  filteredCount,
  retryUsed,
  status,
}) {
  console.log(
    `ai_regeneration requested=${requestedCount} eligible=${eligibleCandidateCount} selected=${selectedCandidateCount} generated=${generatedCount} filtered=${filteredCount} retryUsed=${retryUsed} status=${status}`,
  );
}

function buildQuestionKeySets(questions, banks) {
  return {
    conditionKeys: new Set(
      questions
        .map((question) => normalizeText(question.drinkCondition))
        .filter(Boolean),
    ),
    questionTextKeys: new Set(
      questions
        .map((question) => normalizeText(question.questionText))
        .filter(Boolean),
    ),
    drinkIdentityKeys: new Set(
      questions
        .map((question) => getQuestionDrinkIdentity(question, banks))
        .filter(Boolean),
    ),
  };
}

function filterReplacementQuestions({ keptQuestions, replacementQuestions, banks }) {
  const usedKeys = buildQuestionKeySets(keptQuestions, banks);
  const acceptedQuestions = [];
  const rejectedQuestions = [];

  replacementQuestions.forEach((question) => {
    const conditionKey = normalizeText(question?.drinkCondition);
    const questionTextKey = normalizeText(question?.questionText);
    const drinkIdentityKey = getQuestionDrinkIdentity(question, banks);
    const conflictsWithKeptOrBatch =
      !conditionKey ||
      !questionTextKey ||
      !drinkIdentityKey ||
      usedKeys.conditionKeys.has(conditionKey) ||
      usedKeys.questionTextKeys.has(questionTextKey) ||
      usedKeys.drinkIdentityKeys.has(drinkIdentityKey);

    if (conflictsWithKeptOrBatch) {
      rejectedQuestions.push(question);
      return;
    }

    usedKeys.conditionKeys.add(conditionKey);
    usedKeys.questionTextKeys.add(questionTextKey);
    usedKeys.drinkIdentityKeys.add(drinkIdentityKey);
    acceptedQuestions.push(question);
  });

  return {
    acceptedQuestions,
    rejectedQuestions,
  };
}

export async function generateReplacementDraftQuestions({
  traineeUsername,
  questionCount,
  keptQuestions,
  replacedQuestions = [],
  existingPlanSummary,
}) {
  if (!env.aiEnabled) {
    return {
      error: 'AI exam generation is disabled. Set AI_ENABLED=true to enable it.',
      statusCode: 400,
      questions: [],
      planSummary: existingPlanSummary || null,
    };
  }

  if (!env.openAiApiKey) {
    return {
      error:
        'AI exam generation is unavailable because OPENAI_API_KEY is not configured.',
      statusCode: 400,
      questions: [],
      planSummary: existingPlanSummary || null,
    };
  }

  const normalizedTraineeUsername = String(traineeUsername || '').trim();
  const replacementCount = normalizeQuestionCount(questionCount);
  const banks = loadTrainingSourceBanks();

  if (!banks.available) {
    return {
      error: banks.message,
      statusCode: 400,
      questions: [],
      planSummary: existingPlanSummary || null,
    };
  }

  const trainee = findTraineeUserByIdentity(normalizedTraineeUsername);

  if (!trainee) {
    return {
      error: 'Trainee not found for AI exam generation.',
      statusCode: 404,
      questions: [],
      planSummary: existingPlanSummary || null,
    };
  }

  const client = new OpenAI({ apiKey: env.openAiApiKey });
  const history = getTraineeHistoryByName(trainee.username);
  const targetedPatternContext = buildTargetedWeakPatternContext(history, banks);
  const baseAvoidQuestions = [...keptQuestions, ...replacedQuestions];
  const baseAvoidConditionKeys = baseAvoidQuestions
    .map((question) => question.drinkCondition)
    .filter(isNonEmptyString);
  const baseAvoidQuestionTextKeys = baseAvoidQuestions
    .map((question) => question.questionText)
    .filter(isNonEmptyString);
  const baseAvoidDrinkIdentityKeys = baseAvoidQuestions
    .map((question) => getQuestionDrinkIdentity(question, banks))
    .filter(isNonEmptyString);
  const rejectedDuplicateConditionKeys = [];
  const rejectedDuplicateQuestionTextKeys = [];
  const rejectedDuplicateDrinkIdentityKeys = [];
  const acceptedReplacementQuestions = [];
  const totalSelectionMetrics = {
    eligibleCandidateCount: 0,
    selectedCandidateCount: 0,
  };

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const retryUsed = attempt > 0;
    const selectionMetrics = {
      eligibleCandidateCount: 0,
      selectedCandidateCount: 0,
    };
    const remainingReplacementCount =
      replacementCount - acceptedReplacementQuestions.length;

    if (remainingReplacementCount <= 0) {
      break;
    }

    const acceptedAvoidConditionKeys = acceptedReplacementQuestions
      .map((question) => question.drinkCondition)
      .filter(isNonEmptyString);
    const acceptedAvoidQuestionTextKeys = acceptedReplacementQuestions
      .map((question) => question.questionText)
      .filter(isNonEmptyString);
    const acceptedAvoidDrinkIdentityKeys = acceptedReplacementQuestions
      .map((question) => getQuestionDrinkIdentity(question, banks))
      .filter(isNonEmptyString);
    const avoidConditionKeys = [
      ...baseAvoidConditionKeys,
      ...acceptedAvoidConditionKeys,
      ...rejectedDuplicateConditionKeys,
    ];
    const avoidQuestionTextKeys = [
      ...baseAvoidQuestionTextKeys,
      ...acceptedAvoidQuestionTextKeys,
      ...rejectedDuplicateQuestionTextKeys,
    ];
    const avoidDrinkIdentityKeys = [
      ...baseAvoidDrinkIdentityKeys,
      ...acceptedAvoidDrinkIdentityKeys,
      ...rejectedDuplicateDrinkIdentityKeys,
    ];
    const aiPlan = await requestPlanFromOpenAI({
      client,
      trainee,
      history,
      questionCount: remainingReplacementCount,
      banks,
    }).catch(() => null);
    const plan = aiPlan || buildFallbackPlan({
      questionCount: remainingReplacementCount,
      history,
    });
    const selectedSources = selectSourcesFromPlan({
      plan,
      history,
      banks,
      avoidConditionKeys,
      avoidQuestionTextKeys,
      avoidDrinkIdentityKeys,
      randomizeCandidates: true,
      selectionMetrics,
    });
    totalSelectionMetrics.eligibleCandidateCount +=
      selectionMetrics.eligibleCandidateCount;
    totalSelectionMetrics.selectedCandidateCount +=
      selectionMetrics.selectedCandidateCount;

    if (selectedSources.length !== remainingReplacementCount) {
      logRegenerationStatus({
        requestedCount: remainingReplacementCount,
        eligibleCandidateCount: selectionMetrics.eligibleCandidateCount,
        selectedCandidateCount: selectionMetrics.selectedCandidateCount,
        generatedCount: selectedSources.length,
        filteredCount: 0,
        retryUsed,
        status: 'insufficient_sources',
      });
      continue;
    }

    const generatedSources = selectedSources.filter(
      (source) => source.sourceKind === 'generatedRecipe',
    );
    let wordingFallbackUsed = false;
    const requestedWordingByRecipeId =
      generatedSources.length > 0
        ? await buildWordingDrafts({ client, generatedSources })
        : new Map();
    const wordingByRecipeId = requestedWordingByRecipeId || new Map();

    if (!requestedWordingByRecipeId) {
      wordingFallbackUsed = true;
      logRegenerationStatus({
        requestedCount: remainingReplacementCount,
        eligibleCandidateCount: selectionMetrics.eligibleCandidateCount,
        selectedCandidateCount: selectionMetrics.selectedCandidateCount,
        generatedCount: selectedSources.length,
        filteredCount: 0,
        retryUsed,
        status: 'wording_fallback',
      });
    }

    const replacementQuestions = selectedSources
      .map((selectedSource) => {
        if (selectedSource.sourceKind === 'reusedQuestion') {
          return buildReusedQuestion(selectedSource);
        }

        const wording =
          wordingByRecipeId.get(selectedSource.source.recipeId) ||
          fallbackWordingForRecipe(selectedSource.source);

        return buildGeneratedQuestion({ selectedSource, wording });
      })
      .filter(Boolean);

    if (replacementQuestions.length !== remainingReplacementCount) {
      logRegenerationStatus({
        requestedCount: remainingReplacementCount,
        eligibleCandidateCount: selectionMetrics.eligibleCandidateCount,
        selectedCandidateCount: selectionMetrics.selectedCandidateCount,
        generatedCount: replacementQuestions.length,
        filteredCount: 0,
        retryUsed,
        status: 'insufficient_questions',
      });
      continue;
    }

    const { acceptedQuestions, rejectedQuestions } = filterReplacementQuestions({
      keptQuestions: [...keptQuestions, ...acceptedReplacementQuestions],
      replacementQuestions,
      banks,
    });

    rejectedQuestions.forEach((question) => {
      if (question?.drinkCondition) {
        rejectedDuplicateConditionKeys.push(question.drinkCondition);
      }

      if (question?.questionText) {
        rejectedDuplicateQuestionTextKeys.push(question.questionText);
      }

      const drinkIdentity = getQuestionDrinkIdentity(question, banks);

      if (drinkIdentity) {
        rejectedDuplicateDrinkIdentityKeys.push(drinkIdentity);
      }
    });

    acceptedReplacementQuestions.push(...acceptedQuestions);

    if (acceptedReplacementQuestions.length !== replacementCount) {
      logRegenerationStatus({
        requestedCount: remainingReplacementCount,
        eligibleCandidateCount: selectionMetrics.eligibleCandidateCount,
        selectedCandidateCount: selectionMetrics.selectedCandidateCount,
        generatedCount: replacementQuestions.length,
        filteredCount: rejectedQuestions.length,
        retryUsed,
        status: 'duplicates_filtered',
      });
      continue;
    }

    const mergedQuestions = [...keptQuestions, ...acceptedReplacementQuestions];
    const draftExam = { draftQuestions: mergedQuestions };

    if (!validateFinalDraft(draftExam, banks, mergedQuestions.length)) {
      logRegenerationStatus({
        requestedCount: remainingReplacementCount,
        eligibleCandidateCount: selectionMetrics.eligibleCandidateCount,
        selectedCandidateCount: selectionMetrics.selectedCandidateCount,
        generatedCount: replacementQuestions.length,
        filteredCount: rejectedQuestions.length,
        retryUsed,
        status: 'validation_failed',
      });
      continue;
    }

    logRegenerationStatus({
      requestedCount: replacementCount,
      eligibleCandidateCount: selectionMetrics.eligibleCandidateCount,
      selectedCandidateCount: selectionMetrics.selectedCandidateCount,
      generatedCount: replacementQuestions.length,
      filteredCount: rejectedQuestions.length,
      retryUsed,
      status: wordingFallbackUsed ? 'validated_with_wording_fallback' : 'validated',
    });

    return {
      error: null,
      statusCode: 200,
      questions: acceptedReplacementQuestions,
      planSummary: buildRegeneratedPlanSummary({
        existingPlanSummary,
        keptQuestions,
        replacementQuestions: acceptedReplacementQuestions,
        mergedQuestions,
        banks,
        targetedPatternContext,
      }),
    };
  }

  logRegenerationStatus({
    requestedCount: replacementCount,
    eligibleCandidateCount: totalSelectionMetrics.eligibleCandidateCount,
    selectedCandidateCount: totalSelectionMetrics.selectedCandidateCount,
    generatedCount: 0,
    filteredCount:
      rejectedDuplicateConditionKeys.length +
      rejectedDuplicateQuestionTextKeys.length +
      rejectedDuplicateDrinkIdentityKeys.length,
    retryUsed: true,
    status: 'failed',
  });

  return {
    error: UNIQUE_REGENERATION_MESSAGE,
    statusCode: 400,
    questions: [],
    planSummary: existingPlanSummary || null,
  };
}

function buildPlanSummary(plan, selectedSources, banks, targetedPatternContext) {
  const { sizeDistribution, sugarDistribution } = buildCompositionDistribution(
    selectedSources,
    banks,
  );

  return {
    examSize: plan.examSize,
    makeup: plan.makeup.map((item) => ({
      sourceType: item.sourceType,
      category: item.category,
      count: item.count,
      reason: item.reason,
    })),
    sizeDistribution,
    sugarDistribution,
    targetedWeakPatterns: targetedPatternContext.targetedWeakPatterns,
  };
}

function buildDraftExam({
  trainee,
  history,
  plan,
  selectedSources,
  wordingByRecipeId,
  banks,
  targetedPatternContext,
}) {
  const traineeDisplayName = `${trainee.firstName || ''} ${trainee.lastName || ''}`.trim() || trainee.username;
  const draftQuestions = selectedSources.map((selectedSource) => {
    if (selectedSource.sourceKind === 'reusedQuestion') {
      return buildReusedQuestion(selectedSource);
    }

    const wording =
      wordingByRecipeId.get(selectedSource.source.recipeId) ||
      fallbackWordingForRecipe(selectedSource.source);

    return buildGeneratedQuestion({ selectedSource, wording });
  });

  if (draftQuestions.some((question) => !question)) {
    return null;
  }

  return {
    examTitle: `Exam #${history.currentExamNumber} Draft`,
    traineeName: traineeDisplayName,
    targetWeakAreas: buildTargetWeakAreas(history),
    planSummary: buildPlanSummary(
      plan,
      selectedSources,
      banks,
      targetedPatternContext,
    ),
    draftQuestions,
  };
}

export async function generateNextExamDraft(payload) {
  if (!env.aiEnabled) {
    return buildDisabledResponse(
      'AI exam generation is disabled. Set AI_ENABLED=true to enable it.',
    );
  }

  if (!env.openAiApiKey) {
    return buildDisabledResponse(
      'AI exam generation is unavailable because OPENAI_API_KEY is not configured.',
    );
  }

  const traineeIdentity = String(
    payload?.traineeUsername || payload?.traineeName || '',
  ).trim();

  if (!traineeIdentity) {
    return {
      aiEnabled: true,
      message: 'Trainee identity is required to generate a draft exam.',
      statusCode: 400,
    };
  }

  const trainee = findTraineeUserByIdentity(traineeIdentity);

  if (!trainee) {
    return {
      aiEnabled: true,
      message: 'Trainee not found for AI exam generation.',
      statusCode: 404,
    };
  }

  const currentAssignment = getCurrentAssignmentByTraineeName(trainee.username);

  if (currentAssignment) {
    return {
      aiEnabled: true,
      message:
        'Next exam already assigned. Wait for trainee to complete the assigned exam before generating another draft.',
      statusCode: 409,
    };
  }

  const banks = loadTrainingSourceBanks();

  if (!banks.available) {
    return {
      aiEnabled: true,
      message: banks.message,
    };
  }

  const client = new OpenAI({ apiKey: env.openAiApiKey });
  const questionCount = normalizeQuestionCount(payload?.numberOfQuestions);
  const history = getTraineeHistoryByName(trainee.username);
  const targetedPatternContext = buildTargetedWeakPatternContext(history, banks);
  const aiPlan = await requestPlanFromOpenAI({
    client,
    trainee,
    history,
    questionCount,
    banks,
  }).catch(() => null);
  const plan = aiPlan || buildFallbackPlan({ questionCount, history });
  const selectedSources = selectSourcesFromPlan({ plan, history, banks });

  if (selectedSources.length !== plan.examSize) {
    return buildSafeValidationResponse();
  }

  if (!validateSelectedComposition(selectedSources, banks)) {
    return buildBalanceValidationResponse();
  }

  const generatedSources = selectedSources.filter(
    (source) => source.sourceKind === 'generatedRecipe',
  );
  const wordingByRecipeId =
    generatedSources.length > 0
      ? await buildWordingDrafts({ client, generatedSources })
      : new Map();

  if (!wordingByRecipeId) {
    return buildSafeValidationResponse();
  }

  const draftExam = buildDraftExam({
    trainee,
    history,
    plan,
    selectedSources,
    wordingByRecipeId,
    banks,
    targetedPatternContext,
  });

  if (!validateFinalDraft(draftExam, banks, plan.examSize)) {
    return buildSafeValidationResponse();
  }

  const generatedAt = new Date().toISOString();
  const draftId = createDraftId();
  const persistedDraft = createAiDraftRecord({
    draftId,
    title: draftExam.examTitle,
    generatedAt,
    generatedByUsername: String(payload?.generatedByUsername || '').trim() || null,
    traineeUsername: trainee.username,
    traineeName: draftExam.traineeName,
    questions: draftExam.draftQuestions,
    planSummary: draftExam.planSummary,
    targetWeakAreas: draftExam.targetWeakAreas,
    validationStatus: 'validated',
    approvalStatus: 'draft',
    approvedByUsername: null,
    approvedAt: null,
    assignedAssignmentId: null,
  });

  return {
    aiEnabled: true,
    message: 'AI draft generated successfully.',
    draftExam: {
      ...draftExam,
      draftId: persistedDraft.draftId,
      generatedAt: persistedDraft.generatedAt,
      generatedByUsername: persistedDraft.generatedByUsername,
      traineeUsername: persistedDraft.traineeUsername,
      validationStatus: persistedDraft.validationStatus,
      approvalStatus: persistedDraft.approvalStatus,
      approvedByUsername: persistedDraft.approvedByUsername,
      approvedAt: persistedDraft.approvedAt,
      assignedAssignmentId: persistedDraft.assignedAssignmentId,
    },
  };
}
