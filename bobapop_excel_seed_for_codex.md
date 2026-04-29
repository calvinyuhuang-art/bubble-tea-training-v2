# Bobapop Training Data — Structured Seed File for Codex

This file was generated from the uploaded workbook `Bobapop milk tea training data set.xlsx`.

## Purpose
Use this file as **grounding context** for Codex when implementing the multi-blank exam system and, later, recipe-to-question generation.

## What this file captures
For each row in the workbook, this file preserves:
- the drink condition being tested
- the original question prompts
- the answer key pieces
- the raw full recipe reference
- a draft normalized `blanks` structure

## Important notes
- The `category` values below are **draft guesses** inferred from the question wording. They should be reviewed with the owner before being treated as authoritative.
- These samples show that **one recipe can produce multiple question variants**, and one exam item may test **multiple blanks / multiple categories**.
- Some answers include size-specific ambiguity such as `M / L`; those should remain explicit until the owner confirms how they want size-handling modeled.

## Recommended Codex usage
Tell Codex to:
1. read this file first
2. use the sample structure as the source of truth for the exam data model
3. avoid inventing new question structure before following these examples

## Suggested target data shape
```js
{
  id: 1,
  drink_condition: "Medium Mango Madness 50 sugar",
  blanks: [
    { prompt: "How much mango puree", answer: "50", category: "Ingredient Amount" },
    { prompt: "Milk powder scoops", answer: "3 scoops", category: "Ingredient Amount" }
  ],
  full_recipe_reference: "..."
}
```

---

## Sample 1 — Medium Mango Madness 50 sugar
### Normalized object
```json
{
  "id": 1,
  "drink_condition": "Medium Mango Madness 50 sugar",
  "blanks": [
    {
      "prompt": "How much mango puree",
      "answer": "50",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "Milk powder scoops",
      "answer": "3 scoops",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much hot water",
      "answer": "50 ml",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much Green tea until what line",
      "answer": "up to 250ml",
      "category": "Tea Fill Level"
    }
  ],
  "full_recipe_reference": "Mango Madness Milk Tea (Hand Shake)\n\nHot Water: 50 ml / 100 ml\n\nIce: 1 spoon / 1.5 spoons\n\nMango Puree: 60/55/50/45/40 / 70/65/60/55/50\n\nMilk Powder: 3 scoops / 4 scoops\n\nJasmine Tea: up to 250ml / up to 300 ml\n\n100%-70%-50%-30%-0%: See above"
}
```
### Original question prompts
- How much mango puree
- Milk powder scoops
- How much hot water
- How much Green tea until what line

### Original answer key parts
- 50
- 3 scoops
- 50 ml
- up to 250ml

---

## Sample 2 — Large Coconut 70 sugar
### Normalized object
```json
{
  "id": 2,
  "drink_condition": "Large Coconut 70 sugar",
  "blanks": [
    {
      "prompt": "What tea base",
      "answer": "Black Tea",
      "category": "Tea Base"
    },
    {
      "prompt": "Sugar level",
      "answer": "3.4",
      "category": "Sweetness Level"
    },
    {
      "prompt": "How much coconut",
      "answer": "45 ml",
      "category": "Ingredient Amount"
    }
  ],
  "full_recipe_reference": "Coconut (Madin)\n\nBlack Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nCoconut syrup: 40 ml / 45 ml\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: 3.4/6.4/6.3/0 / 2.4/3.4/6.4/6.3"
}
```
### Original question prompts
- What tea base
- Sugar level
- How much coconut

### Original answer key parts
- Black Tea
- 3.4
- 45 ml

---

## Sample 3 — Large Wintermelon Green 30 sugar
### Normalized object
```json
{
  "id": 3,
  "drink_condition": "Large Wintermelon Green 30 sugar",
  "blanks": [
    {
      "prompt": "How much Wintermelon",
      "answer": "30",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much milk powder",
      "answer": "3 spoons",
      "category": "Ingredient Amount"
    }
  ],
  "full_recipe_reference": "Winter Melon Green Milk Tea\n\nGreen Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nWintermelon syrup: 40/35/30/25/25 / 45/40/35/30/30\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: See above"
}
```
### Original question prompts
- How much Wintermelon
- How much milk powder

### Original answer key parts
- 30
- 3 spoons

---

## Sample 4 — Medium Salted Caramel 50 sugar
### Normalized object
```json
{
  "id": 4,
  "drink_condition": "Medium Salted Caramel 50 sugar",
  "blanks": [
    {
      "prompt": "How much salt",
      "answer": "2 large + 1 medium",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much caramel",
      "answer": "30 ml",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "Sugar level",
      "answer": "6.4",
      "category": "Sweetness Level"
    },
    {
      "prompt": "Tea base",
      "answer": "Black Tea",
      "category": "Tea Base"
    }
  ],
  "full_recipe_reference": "Salted Caramel\n\nBlack Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nSalt: 2 large + 1 medium / 3 large scoops\n\nCaramel syrup: 30 ml / 40 ml\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: 2.4/3.4/6.4/6.3 / 2.3/2.4/3.4/6.4\n\n(Scoop size: med = .15ml, lrg = .25ml)"
}
```
### Original question prompts
- How much salt
- How much caramel
- Sugar level
- Tea base

### Original answer key parts
- 2 large + 1 medium
- 30 ml
- 6.4
- Black Tea

---

## Sample 5 — Medium Honey Amber Oolong 70 sugar
### Normalized object
```json
{
  "id": 5,
  "drink_condition": "Medium Honey Amber Oolong 70 sugar",
  "blanks": [
    {
      "prompt": "How much honey",
      "answer": "35",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much milk powder",
      "answer": "2 spoons",
      "category": "Ingredient Amount"
    }
  ],
  "full_recipe_reference": "Honey Amber Oolong\n\nOolong Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nHoney: 40/35/30/25/20 / 50/45/40/35/30\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: See above"
}
```
### Original question prompts
- How much honey
- How much milk powder

### Original answer key parts
- 35
- 2 spoons

---

## Sample 6 — Large Vanilla 30 sugar
### Normalized object
```json
{
  "id": 6,
  "drink_condition": "Large Vanilla 30 sugar",
  "blanks": [
    {
      "prompt": "How much vanilla",
      "answer": "30 ml",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "Tea base",
      "answer": "Black Tea",
      "category": "Tea Base"
    },
    {
      "prompt": "Sugar Level",
      "answer": "6.4",
      "category": "Sweetness Level"
    }
  ],
  "full_recipe_reference": "Vanilla\n\nBlack Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nVanilla syrup: 20 ml / 30 ml\n\nMilk Powder: 2 spoons / 3 spoons\n\n100%-70%-50%-30%: 2.4/3.4/6.4/6.3 / 2.3/2.4/3.4/6.4"
}
```
### Original question prompts
- How much vanilla
- Tea base
- Sugar Level

### Original answer key parts
- 30 ml
- Black Tea
- 6.4

---

## Sample 7 — Large Honeydew No sugar added
### Normalized object
```json
{
  "id": 7,
  "drink_condition": "Large Honeydew No sugar added",
  "blanks": [
    {
      "prompt": "How much honeydew",
      "answer": "45 puree",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much milk powder",
      "answer": "4 scoops",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much green tea to what line",
      "answer": "up to 300 ml",
      "category": "Tea Fill Level"
    },
    {
      "prompt": "What equipment is used",
      "answer": "Hand Shake",
      "category": "Equipment"
    }
  ],
  "full_recipe_reference": "Honeydew Melon Milk Tea (Hand Shake)\n\nHot Water: 50 ml / 100 ml\n\nIce: 1 spoon / 1.5 spoons\n\nHoneydew Puree: 40 / 50\n\nMilk Powder: 3 scoops / 4 scoops\n\nJasmine Tea: up to 250 / up to 300 ml\n\n100%-50%-0%: 6.3/0/35 puree / 6.3/0/45 puree"
}
```
### Original question prompts
- How much honeydew
- How much milk powder
- How much green tea to what line
- What equipment is used

### Original answer key parts
- 45 puree
- 4 scoops
- up to 300 ml
- Hand Shake

---

## Sample 8 — Medium Thai 70 sugar
### Normalized object
```json
{
  "id": 8,
  "drink_condition": "Medium Thai 70 sugar",
  "blanks": [
    {
      "prompt": "How much condense milk",
      "answer": "30 ml",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much milk powder",
      "answer": "1.5 spoons",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "Sugar level",
      "answer": "6.3",
      "category": "Sweetness Level"
    }
  ],
  "full_recipe_reference": "Thai Ice Tea (Hand Shake)\n\nThai Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nCondense Milk: 30 ml / 40 ml\n\nMilk Powder: 1.5 spoons / 2 spoons\n\n100%-70%-50%-30%: 6.4/6.3/0/0 / 3.4/6.4/6.3/0"
}
```
### Original question prompts
- How much condense milk
- How much milk powder
- Sugar level

### Original answer key parts
- 30 ml
- 1.5 spoons
- 6.3

---

## Sample 9 — Large Taro Green 30 sugar
### Normalized object
```json
{
  "id": 9,
  "drink_condition": "Large Taro Green 30 sugar",
  "blanks": [
    {
      "prompt": "How much taro powder",
      "answer": "4 spoons",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much milk powder",
      "answer": "4 spoons",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "Sugar level",
      "answer": "3.4",
      "category": "Sweetness Level"
    }
  ],
  "full_recipe_reference": "Taro Green Milk Tea\n\nGreen Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nTaro Powder: 3 spoons / 4 spoons\n\nMilk Powder: 3 spoons / 4 spoons\n\n100%-70%-50%-30%: 1.4/2.4/3.4/6.4 / 1.3/1.4/2.4/3.4"
}
```
### Original question prompts
- How much taro powder
- How much milk powder
- Sugar level

### Original answer key parts
- 4 spoons
- 4 spoons
- 3.4

---

## Sample 10 — 3Q 30 sugar (Size Unspecified)
### Normalized object
```json
{
  "id": 10,
  "drink_condition": "3Q 30 sugar (Size Unspecified)",
  "blanks": [
    {
      "prompt": "Sugar level",
      "answer": "6.3 (M) / 3.4 (L)",
      "category": "Sweetness Level"
    },
    {
      "prompt": "What tea base",
      "answer": "Black Tea",
      "category": "Tea Base"
    },
    {
      "prompt": "How much milk powder",
      "answer": "1.5 spoons (M) / 2.5 spoons (L)",
      "category": "Ingredient Amount"
    }
  ],
  "full_recipe_reference": "3Q Milk Tea (Madin)\n\nBlack Tea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoons\n\nMilk Powder: 1.5 spoons / 2.5 spoons\n\n100%-70%-50%-30%: 2.4/3.4/6.4/6.3 / 2.2/2.3/2.4/3.4"
}
```
### Original question prompts
- Sugar level
- What tea base
- How much milk powder

### Original answer key parts
- 6.3 (M) / 3.4 (L)
- Black Tea
- 1.5 spoons (M) / 2.5 spoons (L)

---

## Sample 11 — Medium Darling Milk Tea 100 Sugar
### Normalized object
```json
{
  "id": 11,
  "drink_condition": "Medium Darling Milk Tea 100 Sugar",
  "blanks": [
    {
      "prompt": "How much milk powder",
      "answer": "1.5\n1.3",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "Sugar level",
      "answer": null,
      "category": "Sweetness Level"
    }
  ],
  "full_recipe_reference": "Darling Milk Tea\n\nTea: 150 ml / 200 ml\n\nIce: 1 spoon / 2 spoon\n\nMilk Powder: 1.5 spoons / 2.5 spoons\n\n100%-70%-50%-30%: 1.3/1.4/2.4/3.4 / 1.1/1.2/1.3/1.4"
}
```
### Original question prompts
- How much milk powder
- Sugar level

### Original answer key parts
- 1.5
1.3

---

## Sample 12 — Large Brown Sugar Black at 0 sugar
### Normalized object
```json
{
  "id": 12,
  "drink_condition": "Large Brown Sugar Black at 0 sugar",
  "blanks": [
    {
      "prompt": "How much tea",
      "answer": "200 ml",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "How much brown sugar",
      "answer": "30 ml",
      "category": "Sweetness Level"
    }
  ],
  "full_recipe_reference": "Brown Sugar Black\n\nBlack Tea: 150 ml / 200 ml\n\nMilk Powder: 2 scoops / 3 scoops\n\nIce: 1 scoop / 2 scoop\n\nBrown Sugar Syrup: 35/30/25/20 / 45/40/35/30\n\n100%-70%-50%-30%: see above"
}
```
### Original question prompts
- How much tea
- How much brown sugar

### Original answer key parts
- 200 ml
- 30 ml

---

## Sample 13 — Medium Fresh Flower Green at 50 sugar
### Normalized object
```json
{
  "id": 13,
  "drink_condition": "Medium Fresh Flower Green at 50 sugar",
  "blanks": [
    {
      "prompt": "How much tea",
      "answer": "200 ml",
      "category": "Ingredient Amount"
    },
    {
      "prompt": "Sugar level",
      "answer": "3.4",
      "category": "Sweetness Level"
    }
  ],
  "full_recipe_reference": "SIGNATURE FRESH TEA (Madin)\n\nTea: 200 ml / 300 ml\n\nIce: 1 spoon / 2 spoons\n\n100%-70%-50%-30%: 2.3/2.4/3.4/6.4 / 2.1/2.2/2.3/2.4"
}
```
### Original question prompts
- How much tea
- Sugar level

### Original answer key parts
- 200 ml
- 3.4

---

## Pattern summary

Across the samples, the workbook suggests these recurring generation patterns:

1. **One drink condition can map to multiple blanks**
   - Example: ingredient amount + sugar level + tea base

2. **Blank types repeat across drinks**
   - ingredient amount
   - sweetness level
   - tea base
   - equipment
   - tea fill level / line target

3. **Drink condition matters**
   - size
   - sugar percentage
   - sometimes preparation mode (for example, hand shake)

4. **The same underlying recipe can support multiple question variants**
   - ask only one missing part
   - ask several missing parts
   - ask base, sweetness, or amount in different combinations

5. **Question generation should probably be structured first, AI second**
   - use recipe fields and drink condition to derive candidate blanks
   - use AI later only to vary wording or generate new candidate questions

## Suggested next step
Use this file to help Codex implement:
- a `questions.js` sample file
- a multi-blank trainee exam page
- answer arrays per question
- later, a recipe-to-question generation layer
