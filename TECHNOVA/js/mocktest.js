// Simple timed mock test
const testQuestions = [
  { question: 'Which one is a non-volatile memory?', options: ['RAM', 'Cache', 'ROM'], answer: 2 },
  { question: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Array'], answer: 1 },
  { question: 'Which SQL clause is used to sort results?', options: ['ORDER BY', 'GROUP BY', 'WHERE'], answer: 0 },
  { question: 'Which protocol is used to browse websites securely?', options: ['FTP', 'HTTPS', 'SMTP'], answer: 1 },
  { question: 'Which part of a computer performs calculations?', options: ['ALU', 'Monitor', 'Keyboard'], answer: 0 }
];

const startButton = document.getElementById('startTest');
const nextButton = document.getElementById('nextQuestion');
const questionTitle = document.getElementById('testQuestion');
const optionsArea = document.getElementById('testOptions');
const questionNumber = document.getElementById('questionNumber');
const timerText = document.getElementById('timer');
const progress = document.getElementById('testProgress');
const testResult = document.getElementById('testResult');

let current = 0;
let score = 0;
let selectedAnswer = -1;
let timeLeft = 120;
let timerId;
let running = false;

function showQuestion() {
  const item = testQuestions[current];
  selectedAnswer = -1;
  questionNumber.textContent = 'QUESTION ' + String(current + 1).padStart(2, '0') + ' / 05';
  questionTitle.textContent = item.question;
  optionsArea.innerHTML = '';
  item.options.forEach(function (option, index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'test-option';
    button.textContent = option;
    button.addEventListener('click', function () {
      selectedAnswer = index;
      document.querySelectorAll('.test-option').forEach(function (choice) {
        choice.classList.remove('selected');
      });
      button.classList.add('selected');
    });
    optionsArea.appendChild(button);
  });
  progress.style.width = ((current / testQuestions.length) * 100) + '%';
  nextButton.textContent = current === testQuestions.length - 1 ? 'Finish test ✓' : 'Next question →';
  nextButton.disabled = false;
}

function finishTest() {
  clearInterval(timerId);
  running = false;
  questionTitle.textContent = 'Test completed!';
  optionsArea.innerHTML = '';
  questionNumber.textContent = 'YOUR RESULT';
  progress.style.width = '100%';
  nextButton.disabled = true;
  testResult.textContent = 'Your final score is ' + score + ' out of ' + testQuestions.length + '. Keep practicing!';
  testResult.classList.add('show');
}

function startTimer() {
  timerId = setInterval(function () {
    timeLeft--;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerText.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    if (timeLeft <= 0) finishTest();
  }, 1000);
}

if (startButton) {
  startButton.addEventListener('click', function () {
    if (running) return;
    running = true;
    startButton.disabled = true;
    showQuestion();
    startTimer();
  });
}

if (nextButton) {
  nextButton.addEventListener('click', function () {
    if (!running || selectedAnswer === -1) {
      if (running) alert('Please select an answer first.');
      return;
    }
    if (selectedAnswer === testQuestions[current].answer) score++;
    current++;
    if (current < testQuestions.length) showQuestion();
    else finishTest();
  });
}
