# Bobapop Question Bank Seed v2
Source: `Bobapop milk tea training data set(1).xlsx`

## Purpose
- Use this file as the **question/answer example bank**.
- This teaches the app/AI what a fill-in-blank training question looks like.
- This is **not** the recipe source of truth. Correct answer validation should come from the recipe bank.

## Rules for Codex / AI
- Each question can have one or more blanks.
- Each blank must include `prompt`, `answer`, and `category`.
- AI may reuse the question style, but should not invent answer keys from this file alone.

## Question Records
```json
[
  {
    "sourceRow": 1,
    "drinkCondition": "Medium Mango Madness 50 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much mango puree",
        "answer": "50",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "Milk powder scoops",
        "answer": "3 scoops",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 3,
        "prompt": "How much hot water",
        "answer": "50 ml",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 4,
        "prompt": "How much Green tea until what line",
        "answer": "up to 250ml",
        "category": "Tea Fill Level"
      }
    ],
    "fullRecipeReference": "Mango Madness Milk Tea (Hand Shake)\n\nHot Water: 50 ml / 100 ml\n\nIce: 1 spoon / 1.5 spoons\n\nMango Puree: 60/55/50/45/40 / 70/65/60/55/50\n\nMilk Powder: 3 scoops / 4 scoops\n\nJasmine Tea: up to 250ml / up to 300 ml\n\n100%-70%-50%-30%-0%: See above"
  },
  {
    "sourceRow": 2,
    "drinkCondition": "Large Coconut 70 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "What tea base",
        "answer": "Black Tea",
        "category": "Tea Base"
      },
      {
        "blankIndex": 2,
        "prompt": "Sugar level",
        "answer": "3.4",
        "category": "Sweetness Level"
      },
      {
        "blankIndex": 3,
        "prompt": "How much coconut",
        "answer": "45 ml",
        "category": "Ingredient Amount"
      }
    ],
    "fullRecipeReference": "Coconut (Madin)\n\nBlack Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nCoconut syrup: 40 ml / 45 ml\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: 3.4/6.4/6.3/0 / 2.4/3.4/6.4/6.3"
  },
  {
    "sourceRow": 3,
    "drinkCondition": "Large Wintermelon Green 30 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much Wintermelon",
        "answer": "30",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "How much milk powder",
        "answer": "3 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "fullRecipeReference": "Winter Melon Green Milk Tea\n\nGreen Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nWintermelon syrup: 40/35/30/25/25 / 45/40/35/30/30\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: See above"
  },
  {
    "sourceRow": 4,
    "drinkCondition": "Medium Salted Caramel 50 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much salt",
        "answer": "2 large + 1 medium",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "How much caramel",
        "answer": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 3,
        "prompt": "Sugar level",
        "answer": "6.4",
        "category": "Sweetness Level"
      },
      {
        "blankIndex": 4,
        "prompt": "Tea base",
        "answer": "Black Tea",
        "category": "Tea Base"
      }
    ],
    "fullRecipeReference": "Salted Caramel\n\nBlack Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nSalt: 2 large + 1 medium / 3 large scoops\n\nCaramel syrup: 30 ml / 40 ml\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: 2.4/3.4/6.4/6.3 / 2.3/2.4/3.4/6.4\n\n(Scoop size: med = .15ml, lrg = .25ml)"
  },
  {
    "sourceRow": 5,
    "drinkCondition": "Medium Honey Amber Oolong 70 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much honey",
        "answer": "35",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "How much milk powder",
        "answer": "2 spoons",
        "category": "Ingredient Amount"
      }
    ],
    "fullRecipeReference": "Honey Amber Oolong\n\nOolong Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nHoney: 40/35/30/25/20 / 50/45/40/35/30\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: See above"
  },
  {
    "sourceRow": 6,
    "drinkCondition": "Large Vanilla 30 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much vanilla",
        "answer": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "Tea base",
        "answer": "Black Tea",
        "category": "Tea Base"
      },
      {
        "blankIndex": 3,
        "prompt": "Sugar Level",
        "answer": "6.4",
        "category": "Sweetness Level"
      }
    ],
    "fullRecipeReference": "Vanilla\n\nBlack Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nVanilla syrup: 20 ml / 30 ml\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: 2.4/3.4/6.4/6.3 / 2.3/2.4/3.4/6.4"
  },
  {
    "sourceRow": 7,
    "drinkCondition": "Large Honeydew No sugar added",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much honeydew",
        "answer": "45 puree",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "How much milk powder",
        "answer": "4 scoops",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 3,
        "prompt": "How much green tea to what line",
        "answer": "up to 300 ml",
        "category": "Tea Fill Level"
      },
      {
        "blankIndex": 4,
        "prompt": "What equipment is used",
        "answer": "Hand Shake",
        "category": "Equipment"
      }
    ],
    "fullRecipeReference": "Honeydew Melon Milk Tea (Hand Shake)\n\nHot Water: 50 ml / 100 ml\n\nIce: 1 spoon / 1.5 spoons\n\nHoneydew Puree: 40 / 50\n\nMilk Powder: 3 scoops / 4 scoops\n\nJasmine Tea: up to 250 / up to 300 ml\n\n100%-50%-0%: 6.3/0/35 puree / 6.3/0/45 puree"
  },
  {
    "sourceRow": 8,
    "drinkCondition": "Medium Thai 70 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much condense milk",
        "answer": "30 ml",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "How much milk powder",
        "answer": "1.5 spoons",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 3,
        "prompt": "Sugar level",
        "answer": "6.3",
        "category": "Sweetness Level"
      }
    ],
    "fullRecipeReference": "Thai Ice Tea (Hand Shake)\n\nThai Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nCondense Milk: 30 ml / 40 ml\n\nMilk Powder: 1.5 spoons / 2 spoons\n\n100%-70%-50%-30%: 6.4/6.3/0/0 / 3.4/6.4/6.3/0"
  },
  {
    "sourceRow": 9,
    "drinkCondition": "Large Taro Green 30 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much taro powder",
        "answer": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "How much milk powder",
        "answer": "4 spoons",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 3,
        "prompt": "Sugar level",
        "answer": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "fullRecipeReference": "Taro Green Milk Tea\n\nGreen Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nTaro Powder: 3 spoons / 4 spoons\n\nMilk Powder: 3 spoons / 4 spoons\n\n100%-70%-50%-30%: 1.4/2.4/3.4/6.4 / 1.3/1.4/2.4/3.4"
  },
  {
    "sourceRow": 10,
    "drinkCondition": "3Q 30 sugar (Size Unspecified)",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "Sugar level",
        "answer": "6.3 (M) / 3.4 (L)",
        "category": "Sweetness Level"
      },
      {
        "blankIndex": 2,
        "prompt": "What tea base",
        "answer": "Black Tea",
        "category": "Tea Base"
      },
      {
        "blankIndex": 3,
        "prompt": "How much milk powder",
        "answer": "1.5 spoons (M) / 2.5 spoons (L)",
        "category": "Ingredient Amount"
      }
    ],
    "fullRecipeReference": "3Q Milk Tea (Madin)\n\nBlack Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nMilk Powder: 1.5 spoons / 2.5 spoons\n\n100%-70%-50%-30%: 2.4/3.4/6.4/6.3 / 2.2/2.3/2.4/3.4"
  },
  {
    "sourceRow": 11,
    "drinkCondition": "Medium Darling Milk Tea 100 Sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much milk powder",
        "answer": "1.5\n1.3",
        "category": "Ingredient Amount"
      }
    ],
    "fullRecipeReference": "Darling Milk Tea\n\nTea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoon\n\nMilk Powder: 1.5 spoons / 2.5 spoons\n\n100%-70%-50%-30%: 1.3/1.4/2.4/3.4 / 1.1/1.2/1.3/1.4"
  },
  {
    "sourceRow": 12,
    "drinkCondition": "Large Brown Sugar Black at 0 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much tea",
        "answer": "200 ml",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "How much brown sugar",
        "answer": "30 ml",
        "category": "Sweetness Level"
      }
    ],
    "fullRecipeReference": "Brown Sugar Black\n\nBlack Tea: 150 ml / 200 ml\n\nMilk Powder: 2 scoops / 3 scoops\n\nIce: 1 scoop / 2 scoop\n\nBrown Sugar Syrup: 35/30/25/20 / 45/40/35/30\n\n100%-70%-50%-30%: see above"
  },
  {
    "sourceRow": 13,
    "drinkCondition": "Medium Fresh Flower Green at 50 sugar",
    "questionText": "Fill in the missing recipe details for this drink condition.",
    "blanks": [
      {
        "blankIndex": 1,
        "prompt": "How much tea",
        "answer": "200 ml",
        "category": "Ingredient Amount"
      },
      {
        "blankIndex": 2,
        "prompt": "Sugar level",
        "answer": "3.4",
        "category": "Sweetness Level"
      }
    ],
    "fullRecipeReference": "SIGNATURE FRESH TEA (Madin)\n\nTea: 200 ml / 300 ml\n\nIce: 1 spoon / 2 spoons\n\n100%-70%-50%-30%: 2.3/2.4/3.4/6.4 / 2.1/2.2/2.3/2.4"
  }
]
```
