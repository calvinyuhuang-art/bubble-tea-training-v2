# Bobapop Explicit Recipe Bank Seed v1
Source: `Bobapop milk tea training data set(1).xlsx`

## Purpose
- Use this file as the **recipe answer-key source of truth**.
- Each record is an explicit drink condition with size, sugar level, and component amounts.
- AI should only generate questions from recipe records whose answer keys exist here.

## Important Review Note
The spreadsheet uses compressed M/L and sugar-level notation. I expanded that notation into explicit records. Please review with the owner before treating this as production truth.

## Rules for Codex / AI
- Do **not** allow AI to invent recipe answers.
- AI may choose wording and blanks, but answer keys must come from this recipe bank.
- If a generated `drinkCondition` is not found here, reject it.
- If a generated blank answer does not match this bank, reject it or replace it with the recipe-bank value.
- Use `recipeId` / `drinkCondition` for matching; use `components[]` for answer keys.

## Expansion Assumptions
- `Medium` values are taken from the left side of `M / L`; `Large` values are taken from the right side.
- Sugar-specific series are mapped in the order shown by the spreadsheet, usually `100, 70, 50, 30`, and sometimes `0` when five values are provided or explicitly listed.
- Honeydew no-sugar puree values are handled specially from the source notation `100%-50%-0%: 6.3/0/35 puree / 6.3/0/45 puree`.
- Brown Sugar Black has an explicit sample-verified Large 0 sugar alias because the sample row says `Large Brown Sugar Black at 0 sugar`, while the compressed reference lists `100%-70%-50%-30%`.

## Recipe Records
```json
[
  {
    "recipeId": "medium-mango-madness-milk-tea-100-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Mango Madness Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "50 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "60",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 250ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-mango-madness-milk-tea-70-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Mango Madness Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "50 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "55",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 250ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-mango-madness-milk-tea-50-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Mango Madness Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "50 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "50",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 250ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-mango-madness-milk-tea-30-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Mango Madness Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "50 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "45",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 250ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-mango-madness-milk-tea-0-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "0",
    "drinkCondition": "Medium Mango Madness Milk Tea 0 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "50 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "40",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 250ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-mango-madness-milk-tea-100-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Mango Madness Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "100 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "70",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 300 ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-mango-madness-milk-tea-70-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Mango Madness Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "100 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "65",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 300 ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-mango-madness-milk-tea-50-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Mango Madness Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "100 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "60",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 300 ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-mango-madness-milk-tea-30-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Mango Madness Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "100 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "55",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 300 ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-mango-madness-milk-tea-0-sugar",
    "drinkName": "Mango Madness Milk Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "0",
    "drinkCondition": "Large Mango Madness Milk Tea 0 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "100 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Mango Puree",
        "amount": "50",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 300 ml",
        "category": "Tea Fill Level"
      }
    ],
    "sourceRow": 1,
    "sourceConditionExample": "Medium Mango Madness 50 sugar",
    "sourceRecipeName": "Mango Madness Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-coconut-100-sugar",
    "drinkName": "Coconut",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Coconut 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Coconut syrup",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 2,
    "sourceConditionExample": "Large Coconut 70 sugar",
    "sourceRecipeName": "Coconut (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-coconut-70-sugar",
    "drinkName": "Coconut",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Coconut 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Coconut syrup",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 2,
    "sourceConditionExample": "Large Coconut 70 sugar",
    "sourceRecipeName": "Coconut (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-coconut-50-sugar",
    "drinkName": "Coconut",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Coconut 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Coconut syrup",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 2,
    "sourceConditionExample": "Large Coconut 70 sugar",
    "sourceRecipeName": "Coconut (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-coconut-30-sugar",
    "drinkName": "Coconut",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Coconut 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Coconut syrup",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "0",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 2,
    "sourceConditionExample": "Large Coconut 70 sugar",
    "sourceRecipeName": "Coconut (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-coconut-100-sugar",
    "drinkName": "Coconut",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Coconut 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Coconut syrup",
        "amount": "45 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 2,
    "sourceConditionExample": "Large Coconut 70 sugar",
    "sourceRecipeName": "Coconut (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-coconut-70-sugar",
    "drinkName": "Coconut",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Coconut 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Coconut syrup",
        "amount": "45 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 2,
    "sourceConditionExample": "Large Coconut 70 sugar",
    "sourceRecipeName": "Coconut (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-coconut-50-sugar",
    "drinkName": "Coconut",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Coconut 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Coconut syrup",
        "amount": "45 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 2,
    "sourceConditionExample": "Large Coconut 70 sugar",
    "sourceRecipeName": "Coconut (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-coconut-30-sugar",
    "drinkName": "Coconut",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Coconut 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Coconut syrup",
        "amount": "45 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 2,
    "sourceConditionExample": "Large Coconut 70 sugar",
    "sourceRecipeName": "Coconut (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-winter-melon-green-milk-tea-100-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Winter Melon Green Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "40",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-winter-melon-green-milk-tea-70-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Winter Melon Green Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "35",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-winter-melon-green-milk-tea-50-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Winter Melon Green Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "30",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-winter-melon-green-milk-tea-30-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Winter Melon Green Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "25",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-winter-melon-green-milk-tea-0-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "0",
    "drinkCondition": "Medium Winter Melon Green Milk Tea 0 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "25",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-winter-melon-green-milk-tea-100-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Winter Melon Green Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "45",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-winter-melon-green-milk-tea-70-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Winter Melon Green Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "40",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-winter-melon-green-milk-tea-50-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Winter Melon Green Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "35",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-winter-melon-green-milk-tea-30-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Winter Melon Green Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "30",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-winter-melon-green-milk-tea-0-sugar",
    "drinkName": "Winter Melon Green Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "0",
    "drinkCondition": "Large Winter Melon Green Milk Tea 0 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Wintermelon syrup",
        "amount": "30",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 3,
    "sourceConditionExample": "Large Wintermelon Green 30 sugar",
    "sourceRecipeName": "Winter Melon Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-salted-caramel-100-sugar",
    "drinkName": "Salted Caramel",
    "method": "",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Salted Caramel 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Salt",
        "amount": "2 large + 1 medium",
        "category": "Ingredient Amount"
      },
      {
        "name": "Caramel syrup",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "(Scoop size",
        "amount": "med = .15ml, lrg = .25ml)",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 4,
    "sourceConditionExample": "Medium Salted Caramel 50 sugar",
    "sourceRecipeName": "Salted Caramel",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-salted-caramel-70-sugar",
    "drinkName": "Salted Caramel",
    "method": "",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Salted Caramel 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Salt",
        "amount": "2 large + 1 medium",
        "category": "Ingredient Amount"
      },
      {
        "name": "Caramel syrup",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "(Scoop size",
        "amount": "med = .15ml, lrg = .25ml)",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 4,
    "sourceConditionExample": "Medium Salted Caramel 50 sugar",
    "sourceRecipeName": "Salted Caramel",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-salted-caramel-50-sugar",
    "drinkName": "Salted Caramel",
    "method": "",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Salted Caramel 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Salt",
        "amount": "2 large + 1 medium",
        "category": "Ingredient Amount"
      },
      {
        "name": "Caramel syrup",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "(Scoop size",
        "amount": "med = .15ml, lrg = .25ml)",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 4,
    "sourceConditionExample": "Medium Salted Caramel 50 sugar",
    "sourceRecipeName": "Salted Caramel",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-salted-caramel-30-sugar",
    "drinkName": "Salted Caramel",
    "method": "",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Salted Caramel 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Salt",
        "amount": "2 large + 1 medium",
        "category": "Ingredient Amount"
      },
      {
        "name": "Caramel syrup",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "(Scoop size",
        "amount": "med = .15ml, lrg = .25ml)",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 4,
    "sourceConditionExample": "Medium Salted Caramel 50 sugar",
    "sourceRecipeName": "Salted Caramel",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-salted-caramel-100-sugar",
    "drinkName": "Salted Caramel",
    "method": "",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Salted Caramel 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Salt",
        "amount": "3 large scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Caramel syrup",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "(Scoop size",
        "amount": "med = .15ml, lrg = .25ml)",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 4,
    "sourceConditionExample": "Medium Salted Caramel 50 sugar",
    "sourceRecipeName": "Salted Caramel",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-salted-caramel-70-sugar",
    "drinkName": "Salted Caramel",
    "method": "",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Salted Caramel 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Salt",
        "amount": "3 large scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Caramel syrup",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "(Scoop size",
        "amount": "med = .15ml, lrg = .25ml)",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 4,
    "sourceConditionExample": "Medium Salted Caramel 50 sugar",
    "sourceRecipeName": "Salted Caramel",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-salted-caramel-50-sugar",
    "drinkName": "Salted Caramel",
    "method": "",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Salted Caramel 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Salt",
        "amount": "3 large scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Caramel syrup",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "(Scoop size",
        "amount": "med = .15ml, lrg = .25ml)",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 4,
    "sourceConditionExample": "Medium Salted Caramel 50 sugar",
    "sourceRecipeName": "Salted Caramel",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-salted-caramel-30-sugar",
    "drinkName": "Salted Caramel",
    "method": "",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Salted Caramel 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Salt",
        "amount": "3 large scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Caramel syrup",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "(Scoop size",
        "amount": "med = .15ml, lrg = .25ml)",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 4,
    "sourceConditionExample": "Medium Salted Caramel 50 sugar",
    "sourceRecipeName": "Salted Caramel",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-honey-amber-oolong-100-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Honey Amber Oolong 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "40",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-honey-amber-oolong-70-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Honey Amber Oolong 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "35",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-honey-amber-oolong-50-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Honey Amber Oolong 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "30",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-honey-amber-oolong-30-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Honey Amber Oolong 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "25",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-honey-amber-oolong-0-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Medium",
    "sugarLevel": "0",
    "drinkCondition": "Medium Honey Amber Oolong 0 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "20",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-honey-amber-oolong-100-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Honey Amber Oolong 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "50",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-honey-amber-oolong-70-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Honey Amber Oolong 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "45",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-honey-amber-oolong-50-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Honey Amber Oolong 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "40",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-honey-amber-oolong-30-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Honey Amber Oolong 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "35",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-honey-amber-oolong-0-sugar",
    "drinkName": "Honey Amber Oolong",
    "method": "",
    "size": "Large",
    "sugarLevel": "0",
    "drinkCondition": "Large Honey Amber Oolong 0 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Oolong Tea",
        "category": "Tea Base"
      },
      {
        "name": "Oolong Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honey",
        "amount": "30",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 5,
    "sourceConditionExample": "Medium Honey Amber Oolong 70 sugar",
    "sourceRecipeName": "Honey Amber Oolong",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-vanilla-100-sugar",
    "drinkName": "Vanilla",
    "method": "",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Vanilla 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Vanilla syrup",
        "amount": "20 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 6,
    "sourceConditionExample": "Large Vanilla 30 sugar",
    "sourceRecipeName": "Vanilla",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-vanilla-70-sugar",
    "drinkName": "Vanilla",
    "method": "",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Vanilla 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Vanilla syrup",
        "amount": "20 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 6,
    "sourceConditionExample": "Large Vanilla 30 sugar",
    "sourceRecipeName": "Vanilla",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-vanilla-50-sugar",
    "drinkName": "Vanilla",
    "method": "",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Vanilla 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Vanilla syrup",
        "amount": "20 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 6,
    "sourceConditionExample": "Large Vanilla 30 sugar",
    "sourceRecipeName": "Vanilla",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-vanilla-30-sugar",
    "drinkName": "Vanilla",
    "method": "",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Vanilla 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Vanilla syrup",
        "amount": "20 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 6,
    "sourceConditionExample": "Large Vanilla 30 sugar",
    "sourceRecipeName": "Vanilla",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-vanilla-100-sugar",
    "drinkName": "Vanilla",
    "method": "",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Vanilla 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Vanilla syrup",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 6,
    "sourceConditionExample": "Large Vanilla 30 sugar",
    "sourceRecipeName": "Vanilla",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-vanilla-70-sugar",
    "drinkName": "Vanilla",
    "method": "",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Vanilla 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Vanilla syrup",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 6,
    "sourceConditionExample": "Large Vanilla 30 sugar",
    "sourceRecipeName": "Vanilla",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-vanilla-50-sugar",
    "drinkName": "Vanilla",
    "method": "",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Vanilla 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Vanilla syrup",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 6,
    "sourceConditionExample": "Large Vanilla 30 sugar",
    "sourceRecipeName": "Vanilla",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-vanilla-30-sugar",
    "drinkName": "Vanilla",
    "method": "",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Vanilla 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Vanilla syrup",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 6,
    "sourceConditionExample": "Large Vanilla 30 sugar",
    "sourceRecipeName": "Vanilla",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-honeydew-melon-milk-tea-100-sugar",
    "drinkName": "Honeydew Melon Milk Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Honeydew Melon Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "50 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honeydew Puree",
        "amount": "40",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 250",
        "category": "Tea Fill Level"
      },
      {
        "name": "Sugar Level",
        "amount": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 7,
    "sourceConditionExample": "Large Honeydew No sugar added",
    "sourceRecipeName": "Honeydew Melon Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-honeydew-melon-milk-tea-50-sugar",
    "drinkName": "Honeydew Melon Milk Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Honeydew Melon Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "50 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honeydew Puree",
        "amount": "40",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 250",
        "category": "Tea Fill Level"
      },
      {
        "name": "Sugar Level",
        "amount": "0",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 7,
    "sourceConditionExample": "Large Honeydew No sugar added",
    "sourceRecipeName": "Honeydew Melon Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-honeydew-melon-milk-tea-0-sugar",
    "drinkName": "Honeydew Melon Milk Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "0",
    "drinkCondition": "Medium Honeydew Melon Milk Tea 0 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "50 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honeydew Puree",
        "amount": "35 puree",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 250",
        "category": "Tea Fill Level"
      },
      {
        "name": "Sugar Level",
        "amount": "0",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 7,
    "sourceConditionExample": "Large Honeydew No sugar added",
    "sourceRecipeName": "Honeydew Melon Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-honeydew-melon-milk-tea-100-sugar",
    "drinkName": "Honeydew Melon Milk Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Honeydew Melon Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "100 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honeydew Puree",
        "amount": "50",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 300 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Sugar Level",
        "amount": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 7,
    "sourceConditionExample": "Large Honeydew No sugar added",
    "sourceRecipeName": "Honeydew Melon Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-honeydew-melon-milk-tea-50-sugar",
    "drinkName": "Honeydew Melon Milk Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Honeydew Melon Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "100 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honeydew Puree",
        "amount": "50",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 300 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Sugar Level",
        "amount": "0",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 7,
    "sourceConditionExample": "Large Honeydew No sugar added",
    "sourceRecipeName": "Honeydew Melon Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-honeydew-melon-milk-tea-0-sugar",
    "drinkName": "Honeydew Melon Milk Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "0",
    "drinkCondition": "Large Honeydew Melon Milk Tea 0 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Jasmine Tea",
        "category": "Tea Base"
      },
      {
        "name": "Hot Water",
        "amount": "100 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Honeydew Puree",
        "amount": "45 puree",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Jasmine Tea",
        "amount": "up to 300 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Sugar Level",
        "amount": "0",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 7,
    "sourceConditionExample": "Large Honeydew No sugar added",
    "sourceRecipeName": "Honeydew Melon Milk Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-thai-ice-tea-100-sugar",
    "drinkName": "Thai Ice Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Thai Ice Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Thai Tea",
        "category": "Tea Base"
      },
      {
        "name": "Thai Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Condense Milk",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 8,
    "sourceConditionExample": "Medium Thai 70 sugar",
    "sourceRecipeName": "Thai Ice Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-thai-ice-tea-70-sugar",
    "drinkName": "Thai Ice Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Thai Ice Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Thai Tea",
        "category": "Tea Base"
      },
      {
        "name": "Thai Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Condense Milk",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 8,
    "sourceConditionExample": "Medium Thai 70 sugar",
    "sourceRecipeName": "Thai Ice Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-thai-ice-tea-50-sugar",
    "drinkName": "Thai Ice Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Thai Ice Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Thai Tea",
        "category": "Tea Base"
      },
      {
        "name": "Thai Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Condense Milk",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "0",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 8,
    "sourceConditionExample": "Medium Thai 70 sugar",
    "sourceRecipeName": "Thai Ice Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-thai-ice-tea-30-sugar",
    "drinkName": "Thai Ice Tea",
    "method": "Hand Shake",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Thai Ice Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Thai Tea",
        "category": "Tea Base"
      },
      {
        "name": "Thai Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Condense Milk",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "0",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 8,
    "sourceConditionExample": "Medium Thai 70 sugar",
    "sourceRecipeName": "Thai Ice Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-thai-ice-tea-100-sugar",
    "drinkName": "Thai Ice Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Thai Ice Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Thai Tea",
        "category": "Tea Base"
      },
      {
        "name": "Thai Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Condense Milk",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 8,
    "sourceConditionExample": "Medium Thai 70 sugar",
    "sourceRecipeName": "Thai Ice Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-thai-ice-tea-70-sugar",
    "drinkName": "Thai Ice Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Thai Ice Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Thai Tea",
        "category": "Tea Base"
      },
      {
        "name": "Thai Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Condense Milk",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 8,
    "sourceConditionExample": "Medium Thai 70 sugar",
    "sourceRecipeName": "Thai Ice Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-thai-ice-tea-50-sugar",
    "drinkName": "Thai Ice Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Thai Ice Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Thai Tea",
        "category": "Tea Base"
      },
      {
        "name": "Thai Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Condense Milk",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 8,
    "sourceConditionExample": "Medium Thai 70 sugar",
    "sourceRecipeName": "Thai Ice Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-thai-ice-tea-30-sugar",
    "drinkName": "Thai Ice Tea",
    "method": "Hand Shake",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Thai Ice Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Thai Tea",
        "category": "Tea Base"
      },
      {
        "name": "Thai Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Condense Milk",
        "amount": "40 ml",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "0",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 8,
    "sourceConditionExample": "Medium Thai 70 sugar",
    "sourceRecipeName": "Thai Ice Tea (Hand Shake)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-taro-green-milk-tea-100-sugar",
    "drinkName": "Taro Green Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Taro Green Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Taro Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "1.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 9,
    "sourceConditionExample": "Large Taro Green 30 sugar",
    "sourceRecipeName": "Taro Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-taro-green-milk-tea-70-sugar",
    "drinkName": "Taro Green Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Taro Green Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Taro Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 9,
    "sourceConditionExample": "Large Taro Green 30 sugar",
    "sourceRecipeName": "Taro Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-taro-green-milk-tea-50-sugar",
    "drinkName": "Taro Green Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Taro Green Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Taro Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 9,
    "sourceConditionExample": "Large Taro Green 30 sugar",
    "sourceRecipeName": "Taro Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-taro-green-milk-tea-30-sugar",
    "drinkName": "Taro Green Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Taro Green Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Taro Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "3 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 9,
    "sourceConditionExample": "Large Taro Green 30 sugar",
    "sourceRecipeName": "Taro Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-taro-green-milk-tea-100-sugar",
    "drinkName": "Taro Green Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Taro Green Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Taro Powder",
        "amount": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "1.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 9,
    "sourceConditionExample": "Large Taro Green 30 sugar",
    "sourceRecipeName": "Taro Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-taro-green-milk-tea-70-sugar",
    "drinkName": "Taro Green Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Taro Green Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Taro Powder",
        "amount": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "1.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 9,
    "sourceConditionExample": "Large Taro Green 30 sugar",
    "sourceRecipeName": "Taro Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-taro-green-milk-tea-50-sugar",
    "drinkName": "Taro Green Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Taro Green Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Taro Powder",
        "amount": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 9,
    "sourceConditionExample": "Large Taro Green 30 sugar",
    "sourceRecipeName": "Taro Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-taro-green-milk-tea-30-sugar",
    "drinkName": "Taro Green Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Taro Green Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Green Tea",
        "category": "Tea Base"
      },
      {
        "name": "Green Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Taro Powder",
        "amount": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 9,
    "sourceConditionExample": "Large Taro Green 30 sugar",
    "sourceRecipeName": "Taro Green Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-3q-milk-tea-100-sugar",
    "drinkName": "3Q Milk Tea",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium 3Q Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 10,
    "sourceConditionExample": "3Q 30 sugar (Size Unspecified)",
    "sourceRecipeName": "3Q Milk Tea (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-3q-milk-tea-70-sugar",
    "drinkName": "3Q Milk Tea",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium 3Q Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 10,
    "sourceConditionExample": "3Q 30 sugar (Size Unspecified)",
    "sourceRecipeName": "3Q Milk Tea (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-3q-milk-tea-50-sugar",
    "drinkName": "3Q Milk Tea",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium 3Q Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 10,
    "sourceConditionExample": "3Q 30 sugar (Size Unspecified)",
    "sourceRecipeName": "3Q Milk Tea (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-3q-milk-tea-30-sugar",
    "drinkName": "3Q Milk Tea",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium 3Q Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 10,
    "sourceConditionExample": "3Q 30 sugar (Size Unspecified)",
    "sourceRecipeName": "3Q Milk Tea (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-3q-milk-tea-100-sugar",
    "drinkName": "3Q Milk Tea",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large 3Q Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.2",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 10,
    "sourceConditionExample": "3Q 30 sugar (Size Unspecified)",
    "sourceRecipeName": "3Q Milk Tea (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-3q-milk-tea-70-sugar",
    "drinkName": "3Q Milk Tea",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large 3Q Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 10,
    "sourceConditionExample": "3Q 30 sugar (Size Unspecified)",
    "sourceRecipeName": "3Q Milk Tea (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-3q-milk-tea-50-sugar",
    "drinkName": "3Q Milk Tea",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large 3Q Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 10,
    "sourceConditionExample": "3Q 30 sugar (Size Unspecified)",
    "sourceRecipeName": "3Q Milk Tea (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-3q-milk-tea-30-sugar",
    "drinkName": "3Q Milk Tea",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large 3Q Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 10,
    "sourceConditionExample": "3Q 30 sugar (Size Unspecified)",
    "sourceRecipeName": "3Q Milk Tea (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-darling-milk-tea-100-sugar",
    "drinkName": "Darling Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Darling Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "1.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 11,
    "sourceConditionExample": "Medium Darling Milk Tea 100 Sugar",
    "sourceRecipeName": "Darling Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-darling-milk-tea-70-sugar",
    "drinkName": "Darling Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Darling Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "1.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 11,
    "sourceConditionExample": "Medium Darling Milk Tea 100 Sugar",
    "sourceRecipeName": "Darling Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-darling-milk-tea-50-sugar",
    "drinkName": "Darling Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Darling Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 11,
    "sourceConditionExample": "Medium Darling Milk Tea 100 Sugar",
    "sourceRecipeName": "Darling Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-darling-milk-tea-30-sugar",
    "drinkName": "Darling Milk Tea",
    "method": "",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Darling Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 11,
    "sourceConditionExample": "Medium Darling Milk Tea 100 Sugar",
    "sourceRecipeName": "Darling Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-darling-milk-tea-100-sugar",
    "drinkName": "Darling Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Darling Milk Tea 100 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "1.1",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 11,
    "sourceConditionExample": "Medium Darling Milk Tea 100 Sugar",
    "sourceRecipeName": "Darling Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-darling-milk-tea-70-sugar",
    "drinkName": "Darling Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Darling Milk Tea 70 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "1.2",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 11,
    "sourceConditionExample": "Medium Darling Milk Tea 100 Sugar",
    "sourceRecipeName": "Darling Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-darling-milk-tea-50-sugar",
    "drinkName": "Darling Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Darling Milk Tea 50 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "1.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 11,
    "sourceConditionExample": "Medium Darling Milk Tea 100 Sugar",
    "sourceRecipeName": "Darling Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-darling-milk-tea-30-sugar",
    "drinkName": "Darling Milk Tea",
    "method": "",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Darling Milk Tea 30 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Milk Powder",
        "amount": "2.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "1.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 11,
    "sourceConditionExample": "Medium Darling Milk Tea 100 Sugar",
    "sourceRecipeName": "Darling Milk Tea",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-brown-sugar-black-100-sugar",
    "drinkName": "Brown Sugar Black",
    "method": "",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium Brown Sugar Black 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Milk Powder",
        "amount": "2 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 scoop",
        "category": "Ingredient Amount"
      },
      {
        "name": "Brown Sugar Syrup",
        "amount": "35",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 12,
    "sourceConditionExample": "Large Brown Sugar Black at 0 sugar",
    "sourceRecipeName": "Brown Sugar Black",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-brown-sugar-black-70-sugar",
    "drinkName": "Brown Sugar Black",
    "method": "",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium Brown Sugar Black 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Milk Powder",
        "amount": "2 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 scoop",
        "category": "Ingredient Amount"
      },
      {
        "name": "Brown Sugar Syrup",
        "amount": "30",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 12,
    "sourceConditionExample": "Large Brown Sugar Black at 0 sugar",
    "sourceRecipeName": "Brown Sugar Black",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-brown-sugar-black-50-sugar",
    "drinkName": "Brown Sugar Black",
    "method": "",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium Brown Sugar Black 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Milk Powder",
        "amount": "2 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 scoop",
        "category": "Ingredient Amount"
      },
      {
        "name": "Brown Sugar Syrup",
        "amount": "25",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 12,
    "sourceConditionExample": "Large Brown Sugar Black at 0 sugar",
    "sourceRecipeName": "Brown Sugar Black",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-brown-sugar-black-30-sugar",
    "drinkName": "Brown Sugar Black",
    "method": "",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium Brown Sugar Black 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "150 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Milk Powder",
        "amount": "2 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "1 scoop",
        "category": "Ingredient Amount"
      },
      {
        "name": "Brown Sugar Syrup",
        "amount": "20",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 12,
    "sourceConditionExample": "Large Brown Sugar Black at 0 sugar",
    "sourceRecipeName": "Brown Sugar Black",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-brown-sugar-black-100-sugar",
    "drinkName": "Brown Sugar Black",
    "method": "",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large Brown Sugar Black 100 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "2 scoop",
        "category": "Ingredient Amount"
      },
      {
        "name": "Brown Sugar Syrup",
        "amount": "45",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 12,
    "sourceConditionExample": "Large Brown Sugar Black at 0 sugar",
    "sourceRecipeName": "Brown Sugar Black",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-brown-sugar-black-70-sugar",
    "drinkName": "Brown Sugar Black",
    "method": "",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large Brown Sugar Black 70 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "2 scoop",
        "category": "Ingredient Amount"
      },
      {
        "name": "Brown Sugar Syrup",
        "amount": "40",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 12,
    "sourceConditionExample": "Large Brown Sugar Black at 0 sugar",
    "sourceRecipeName": "Brown Sugar Black",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-brown-sugar-black-50-sugar",
    "drinkName": "Brown Sugar Black",
    "method": "",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large Brown Sugar Black 50 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "2 scoop",
        "category": "Ingredient Amount"
      },
      {
        "name": "Brown Sugar Syrup",
        "amount": "35",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 12,
    "sourceConditionExample": "Large Brown Sugar Black at 0 sugar",
    "sourceRecipeName": "Brown Sugar Black",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-brown-sugar-black-30-sugar",
    "drinkName": "Brown Sugar Black",
    "method": "",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large Brown Sugar Black 30 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "2 scoop",
        "category": "Ingredient Amount"
      },
      {
        "name": "Brown Sugar Syrup",
        "amount": "30",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 12,
    "sourceConditionExample": "Large Brown Sugar Black at 0 sugar",
    "sourceRecipeName": "Brown Sugar Black",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-brown-sugar-black-0-sugar-sample",
    "drinkName": "Brown Sugar Black",
    "method": "",
    "size": "Large",
    "sugarLevel": "0",
    "drinkCondition": "Large Brown Sugar Black 0 sugar",
    "components": [
      {
        "name": "Tea Base",
        "amount": "Black Tea",
        "category": "Tea Base"
      },
      {
        "name": "Black Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Milk Powder",
        "amount": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "name": "Ice",
        "amount": "2 scoop",
        "category": "Ingredient Amount"
      },
      {
        "name": "Brown Sugar Syrup",
        "amount": "30 ml",
        "category": "Ingredient Amount"
      }
    ],
    "sourceRow": 12,
    "sourceConditionExample": "Large Brown Sugar Black at 0 sugar",
    "sourceRecipeName": "Brown Sugar Black",
    "derivationStatus": "sample_question_verified_alias_owner_review_recommended"
  },
  {
    "recipeId": "medium-signature-fresh-tea-100-sugar",
    "drinkName": "SIGNATURE FRESH TEA",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "100",
    "drinkCondition": "Medium SIGNATURE FRESH TEA 100 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 13,
    "sourceConditionExample": "Medium Fresh Flower Green at 50 sugar",
    "sourceRecipeName": "SIGNATURE FRESH TEA (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-signature-fresh-tea-70-sugar",
    "drinkName": "SIGNATURE FRESH TEA",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "70",
    "drinkCondition": "Medium SIGNATURE FRESH TEA 70 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 13,
    "sourceConditionExample": "Medium Fresh Flower Green at 50 sugar",
    "sourceRecipeName": "SIGNATURE FRESH TEA (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-signature-fresh-tea-50-sugar",
    "drinkName": "SIGNATURE FRESH TEA",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "50",
    "drinkCondition": "Medium SIGNATURE FRESH TEA 50 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 13,
    "sourceConditionExample": "Medium Fresh Flower Green at 50 sugar",
    "sourceRecipeName": "SIGNATURE FRESH TEA (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "medium-signature-fresh-tea-30-sugar",
    "drinkName": "SIGNATURE FRESH TEA",
    "method": "Madin",
    "size": "Medium",
    "sugarLevel": "30",
    "drinkCondition": "Medium SIGNATURE FRESH TEA 30 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "200 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "1 spoon",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 13,
    "sourceConditionExample": "Medium Fresh Flower Green at 50 sugar",
    "sourceRecipeName": "SIGNATURE FRESH TEA (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-signature-fresh-tea-100-sugar",
    "drinkName": "SIGNATURE FRESH TEA",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "100",
    "drinkCondition": "Large SIGNATURE FRESH TEA 100 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "300 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.1",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 13,
    "sourceConditionExample": "Medium Fresh Flower Green at 50 sugar",
    "sourceRecipeName": "SIGNATURE FRESH TEA (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-signature-fresh-tea-70-sugar",
    "drinkName": "SIGNATURE FRESH TEA",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "70",
    "drinkCondition": "Large SIGNATURE FRESH TEA 70 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "300 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.2",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 13,
    "sourceConditionExample": "Medium Fresh Flower Green at 50 sugar",
    "sourceRecipeName": "SIGNATURE FRESH TEA (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-signature-fresh-tea-50-sugar",
    "drinkName": "SIGNATURE FRESH TEA",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "50",
    "drinkCondition": "Large SIGNATURE FRESH TEA 50 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "300 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.3",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 13,
    "sourceConditionExample": "Medium Fresh Flower Green at 50 sugar",
    "sourceRecipeName": "SIGNATURE FRESH TEA (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  },
  {
    "recipeId": "large-signature-fresh-tea-30-sugar",
    "drinkName": "SIGNATURE FRESH TEA",
    "method": "Madin",
    "size": "Large",
    "sugarLevel": "30",
    "drinkCondition": "Large SIGNATURE FRESH TEA 30 sugar",
    "components": [
      {
        "name": "Tea",
        "amount": "300 ml",
        "category": "Tea Fill Level"
      },
      {
        "name": "Ice",
        "amount": "2 spoons",
        "category": "Ingredient Amount"
      },
      {
        "name": "Sugar Level",
        "amount": "2.4",
        "category": "Sweetness Level"
      }
    ],
    "sourceRow": 13,
    "sourceConditionExample": "Medium Fresh Flower Green at 50 sugar",
    "sourceRecipeName": "SIGNATURE FRESH TEA (Madin)",
    "derivationStatus": "expanded_from_spreadsheet_reference_needs_owner_review"
  }
]
```
