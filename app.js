// The original three-question array supplied in the EdBytes starter pack.
const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById('question');
const questionNumber = document.getElementById('question-number');
const answersElement = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const progressLabel = document.getElementById('progress-label');
const progressFill = document.getElementById('progress-fill');
const quizContent = document.getElementById('quiz-content');
const resultSection = document.getElementById('result');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart');

function renderQuestion() {
  const current = questions[index];
  questionElement.textContent = current.text;
  questionNumber.textContent = `QUESTION ${String(index + 1).padStart(2, '0')}`;
  progressLabel.textContent = `Question ${index + 1} of ${questions.length}`;
  progressFill.style.width = `${((index + 1) / questions.length) * 100}%`;
  feedbackElement.textContent = '';
  feedbackElement.className = 'feedback';
  answersElement.replaceChildren();
  answered = false;
  nextButton.disabled = true;
  nextButton.textContent = index === questions.length - 1 ? 'See final score →' : 'Next question →';

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';

    const key = document.createElement('span');
    key.className = 'answer-key';
    key.textContent = String.fromCharCode(65 + choiceIndex);

    const label = document.createElement('span');
    label.textContent = choice;

    button.append(key, label);
    button.addEventListener('click', () => selectAnswer(choiceIndex));
    answersElement.append(button);
  });
}

function selectAnswer(choiceIndex) {
  // Ignore repeat clicks so one question can only be counted once.
  if (answered) return;
  answered = true;

  const current = questions[index];
  const isCorrect = choiceIndex === current.answer;
  if (isCorrect) score += 1;

  const buttons = answersElement.querySelectorAll('button');
  buttons.forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === current.answer) button.classList.add('correct');
    if (buttonIndex === choiceIndex && !isCorrect) button.classList.add('incorrect');
  });

  feedbackElement.textContent = isCorrect
    ? 'Correct! Well done.'
    : `Not quite. The correct answer is ${current.choices[current.answer]}.`;
  feedbackElement.classList.add(isCorrect ? 'correct' : 'incorrect');
  nextButton.disabled = false;
}

function showResult() {
  quizContent.hidden = true;
  resultSection.hidden = false;
  finalScore.textContent = String(score);

  if (score === questions.length) {
    resultMessage.textContent = 'Perfect score! You answered all three questions correctly.';
  } else if (score === 0) {
    resultMessage.textContent = 'You scored 0 out of 3. Review the basics and give it another try.';
  } else {
    resultMessage.textContent = `You answered ${score} out of ${questions.length} questions correctly. Keep practising!`;
  }
}

nextButton.addEventListener('click', () => {
  // Do not advance until the current question has been answered.
  if (!answered) return;

  if (index < questions.length - 1) {
    index += 1;
    renderQuestion();
  } else {
    showResult();
  }
});

restartButton.addEventListener('click', () => {
  index = 0;
  score = 0;
  answered = false;
  resultSection.hidden = true;
  quizContent.hidden = false;
  renderQuestion();
});

renderQuestion();
