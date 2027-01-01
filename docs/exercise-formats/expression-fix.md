# Expression-fix exercise format

A hands-on exercise where the learner sees a wrong algebraic expression, clicks the exact term that is wrong, and supplies the correction. Each number or term separated by an operator is an index.

## When to use

- Derivative mistakes (power rule, product rule, chain rule)
- Coefficient or exponent errors
- Sign errors in a sum or difference
- Constant-term mistakes

## Schema

```yaml
- key: expression-repair
  concept: power-rule
  kind: check
  dimension: application
  format: expression-fix
  prompt: "Someone differentiated 5x + 9x² and wrote 5x + 18x. Find the mistake and fix it."
  expression: "5x + 18x"          # the wrong result shown to the learner
  tokens:                         # each number/term separated by an operator is an index
    - index: 0
      text: "5x"
      correct: "5"                # what this token should be
    - index: 1
      text: "+"
      operator: true              # operators are not selectable
    - index: 2
      text: "18x"
      correct: "18x"
  wrong_indices: [0]              # which token(s) contain the error
  reference_answer: "The derivative of 5x is 5, not 5x. Correct result: 5 + 18x."
  difficulty: 2
  replies:
    - piece: "5x"
      note: "Derivative of 5x is the constant 5."
```

## Fields

| Field | Required | Meaning |
|-------|----------|---------|
| `format` | yes | Must be `expression-fix` |
| `prompt` | yes | What the learner sees |
| `expression` | yes | The wrong expression as a single string |
| `tokens` | yes | Ordered list of tokens. Each has `index`, `text`, and either `operator: true` or a `correct` string |
| `wrong_indices` | yes | List of token indices that are incorrect |
| `reference_answer` | yes | Full correct explanation |
| `replies` | no | Feedback when a specific wrong piece is chosen |

## Interaction

1. Render the expression with each non-operator token clickable.
2. Learner clicks one token (its index).
3. Learner types the corrected text for that token.
4. Accept if the chosen index is in `wrong_indices` and the typed text matches that token’s `correct` value.
5. Show the matching `replies` note on a miss.

## Example mistakes this format catches

- Derivative of 5x written as 5x instead of 5
- Power rule applied but power not reduced (12x³ instead of 12x²)
- Sign error on one term of a sum
- Forgetting a coefficient

## Notes for implementers

- Tokens are indexed in the order they appear, left to right.
- Operators (`+`, `-`, `*`, `/`, `=`) are marked `operator: true` and are not selectable.
- A single exercise may have more than one wrong index if multiple terms are incorrect.
- Keep expressions short so the tokens stay easy to scan.
