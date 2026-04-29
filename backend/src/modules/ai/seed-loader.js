import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../../../..');

const questionBankPath = path.join(projectRoot, 'bobapop_question_bank_seed_v2.md');
const recipeBankPath = path.join(projectRoot, 'bobapop_recipe_bank_seed_v1.md');

function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function extractFirstJsonBlock(markdown) {
  const match = String(markdown || '').match(/```json\s*([\s\S]*?)```/i);

  if (!match) {
    throw new Error('Seed file does not contain a JSON code block.');
  }

  return JSON.parse(match[1].trim());
}

function loadSeedJson(filePath) {
  const markdown = readFileSync(filePath, 'utf8');
  const parsed = extractFirstJsonBlock(markdown);

  if (!Array.isArray(parsed)) {
    throw new Error('Seed JSON must be an array.');
  }

  return parsed;
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function normalizeQuestionRecord(record) {
  if (
    !record ||
    typeof record !== 'object' ||
    !isNonEmptyString(record.drinkCondition) ||
    !isNonEmptyString(record.questionText) ||
    !Array.isArray(record.blanks)
  ) {
    return null;
  }

  const blanks = record.blanks
    .map((blank, index) => ({
      blankIndex: Number(blank.blankIndex) || index + 1,
      prompt: String(blank.prompt || '').trim(),
      answer: String(blank.answer || '').trim(),
      category: String(blank.category || '').trim(),
    }))
    .filter(
      (blank) =>
        isNonEmptyString(blank.prompt) &&
        isNonEmptyString(blank.answer) &&
        isNonEmptyString(blank.category),
    );

  if (blanks.length === 0) {
    return null;
  }

  return {
    sourceType: 'questionBank',
    sourceRow: record.sourceRow || null,
    drinkCondition: record.drinkCondition.trim(),
    normalizedDrinkCondition: normalizeText(record.drinkCondition),
    questionText: record.questionText.trim(),
    blanks,
  };
}

function normalizeRecipeRecord(record) {
  if (
    !record ||
    typeof record !== 'object' ||
    !isNonEmptyString(record.recipeId) ||
    !isNonEmptyString(record.drinkCondition) ||
    !Array.isArray(record.components)
  ) {
    return null;
  }

  const components = record.components
    .map((component) => ({
      name: String(component.name || '').trim(),
      normalizedName: normalizeText(component.name),
      amount: String(component.amount || '').trim(),
      category: String(component.category || '').trim(),
    }))
    .filter(
      (component) =>
        isNonEmptyString(component.name) &&
        isNonEmptyString(component.amount) &&
        isNonEmptyString(component.category),
    );

  if (components.length === 0) {
    return null;
  }

  return {
    sourceType: 'recipeBank',
    recipeId: record.recipeId.trim(),
    drinkName: String(record.drinkName || '').trim(),
    method: String(record.method || '').trim(),
    size: String(record.size || '').trim(),
    sugarLevel: String(record.sugarLevel || '').trim(),
    drinkCondition: record.drinkCondition.trim(),
    normalizedDrinkCondition: normalizeText(record.drinkCondition),
    components,
    sourceRow: record.sourceRow || null,
    sourceConditionExample: String(record.sourceConditionExample || '').trim(),
    sourceRecipeName: String(record.sourceRecipeName || '').trim(),
  };
}

function buildRecipeCategories(recipeRecords) {
  const categories = new Set();

  recipeRecords.forEach((recipe) => {
    if (recipe.drinkName) {
      categories.add(recipe.drinkName);
    }

    if (recipe.method) {
      categories.add(recipe.method);
    }

    recipe.components.forEach((component) => {
      if (component.category) {
        categories.add(component.category);
      }
    });
  });

  return Array.from(categories).sort((left, right) => left.localeCompare(right));
}

function buildIndexes(questionRecords, recipeRecords) {
  return {
    questionsByDrinkCondition: new Map(
      questionRecords.map((question) => [question.normalizedDrinkCondition, question]),
    ),
    recipesByDrinkCondition: new Map(
      recipeRecords.map((recipe) => [recipe.normalizedDrinkCondition, recipe]),
    ),
    recipesById: new Map(recipeRecords.map((recipe) => [recipe.recipeId, recipe])),
  };
}

export function loadTrainingSourceBanks() {
  try {
    const questionRecords = loadSeedJson(questionBankPath)
      .map(normalizeQuestionRecord)
      .filter(Boolean);
    const recipeRecords = loadSeedJson(recipeBankPath)
      .map(normalizeRecipeRecord)
      .filter(Boolean);

    if (questionRecords.length === 0 || recipeRecords.length === 0) {
      throw new Error('Seed banks did not contain usable records.');
    }

    return {
      available: true,
      message: '',
      questionRecords,
      recipeRecords,
      categories: buildRecipeCategories(recipeRecords),
      indexes: buildIndexes(questionRecords, recipeRecords),
    };
  } catch (error) {
    return {
      available: false,
      message:
        'AI recipe/question source files are unavailable. Please check seed files and try again.',
      error: error.message,
      questionRecords: [],
      recipeRecords: [],
      categories: [],
      indexes: buildIndexes([], []),
    };
  }
}

export { normalizeText };
