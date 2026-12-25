# 267 Interview Prep AI - AI

A local interview practice tool: a seeded question bank, a practice
timer, keyword coverage checking against model points, a self-score
rubric, and persisted progress statistics. Runs fully offline.

## Honest label
This is a local, rule-based practice demo. It is not a cloud LLM and
not a real interviewer. Coverage is keyword matching against fixed
model points written into script.js. It cannot judge whether an answer
is correct, only whether expected terms appear. A high coverage score
with wrong explanations is still a wrong answer.

## Features
- Seeded bank of 20 questions in 4 categories (Frontend, Backend,
  Python and Data, Behavioural), 5 per category, each tagged Easy,
  Medium or Hard and carrying 4 model points
- Category and difficulty filters plus a random-question button
- Practice timer: 2, 5 or 10 minutes, with start, pause, reset and a
  time-up message
- Answer box with live word count
- Coverage check: each model point is marked covered or missed, with
  the matched keyword shown, or the keywords that would have counted
- Self-score rubric: Clarity, Depth, Examples, Structure, each 1 to 5
- Progress stats: attempts, distinct questions attempted, average and
  best coverage, average self-score, and a per-category table
- Attempt history saved in localStorage (guarded), with per-attempt
  delete and clear-all
- Validation: answers under 10 words are rejected; all rendered text
  is escaped

## How to run
Open index.html in any browser. No server, no network, no build step.
Works from file:// offline.

## How coverage works
1. Your answer is lowercased and punctuation is stripped.
2. Each model point has a list of keywords or short phrases. The point
   counts as covered if at least one keyword appears in the answer.
   Keyword stems are allowed, so "propagat" matches "propagation".
3. Coverage percent = covered points / total points x 100, rounded.

Worked example: for "difference between let, const and var", an answer
mentioning block scope, hoisting and "cannot be reassigned" covers
3 of 4 points, which is 75%.

## Honest limits
- Keyword presence is not understanding. Stuffing keywords inflates
  the score without improving the answer.
- Correct answers phrased with unusual synonyms can be marked missed.
  The missed-point keyword list shows what the checker expected.
- The bank is 20 fixed questions. It does not generate follow-ups,
  probe weak answers, or judge delivery, tone or confidence.
- Self-scores are your own judgement; the app does not grade you.
- History lives only in this browser.

Built by MITHAIGHAR TOUFIQ
