# GTM Clay Formula Library

Production-grade IIFE JavaScript formulas for Clay. These are used in real outbound systems.

## Why IIFE?

Clay formulas must be wrapped in an immediately invoked function expression `(function() { ... })()` to use `var`, loops, and multi-step logic. A bare expression like `employees > 50 ? "SMB" : "Enterprise"` breaks the moment you need a second condition. These formulas all use the IIFE pattern so you can paste, extend, and ship.

## Formulas

| File | Returns | Use Case |
|------|---------|----------|
| `lead-scoring.js` | Integer 0–100 | Composite lead quality score |
| `icp-fit-grade.js` | Strong / Moderate / Weak / No Fit | Segment leads for routing |
| `email-quality-check.js` | Valid / Risky / Invalid / Missing | Pre-send deliverability check |
| `company-categorization.js` | Enterprise / Mid-Market / SMB / Startup | Route to right sequence |
| `personalization-hook.js` | String (opening line) | Cold email first sentence |
| `reply-intent-classifier.js` | Intent bucket | Auto-classify reply threads |

## Usage

1. In Clay, open a formula column
2. Paste the formula from the relevant file
3. Map the variable names in the formula to your Clay column names
4. Test on 1 row before running the full table

## Variable Naming

Each formula documents the Clay column variables it expects at the top. Example from `lead-scoring.js`:

```js
// Depends on: employees, industry, funding_stage, intent_score
```

Rename them inside the formula to match your actual column names.

## Customization

### Changing ICP criteria

Edit the array at the top of each formula:

```js
var ICP_INDUSTRIES = ["saas", "software", "fintech"];  // your verticals
var ICP_COUNTRIES = ["United States", "Canada"];        // your geos
```

### Adjusting score weights

Each scoring block has a comment showing point allocation. Change the numbers to weight signals differently for your ICP.

## Contributing

Open a PR with your formula. Requirements:
- IIFE pattern
- Variable names documented at top
- Returns a single value (string or number)
- At least one inline comment explaining the logic
