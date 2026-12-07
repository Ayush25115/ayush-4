# EdBytes Milestone 4 — Three-question quiz

A responsive quiz application completed from the supplied EdBytes beginner starter.

## Original question array
The three questions, choices and answer indexes are retained from the supplied `app.js`:
1. Which tag is a heading? — `h1`
2. Which language styles a page? — `CSS`
3. How many days in a week? — `7`

## Features
- Shows one question and its answer buttons at a time.
- Gives immediate correct/incorrect feedback.
- Counts a question only once; all answer buttons are disabled after selection.
- Requires an answer before moving to the next question.
- Shows the final score out of 3 after the third answer.
- Includes an optional restart button.
- Responsive layout for desktop and mobile.

## Run locally
Open `index.html` in a modern browser. No installation or build step is required.

## Test note
- Correct-answer run: select `h1`, `CSS`, and `7`. Expected final score: **3/3**.
- Mixed-answer run: select `p`, `CSS`, and `5`. Expected final score: **1/3**.
- Boundary case: click Next before choosing an answer. The button remains disabled and the quiz does not advance.
- Duplicate-answer case: after selecting an answer, the answer buttons become disabled, so another click cannot change the score.

## What I changed and learned
I completed the TODOs in the supplied JavaScript skeleton, kept the original question array, generated answer buttons using DOM methods, and added click handling and score calculation. I learned how to use JavaScript events and a boolean state variable to ensure each question is counted only once.
