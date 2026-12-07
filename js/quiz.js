// MCQ answer checking and score calculation
const mcqForm = document.getElementById('mcqForm');
const mcqResult = document.getElementById('mcqResult');
const correctAnswers = { q1: 'b', q2: 'c', q3: 'a', q4: 'b', q5: 'c' };

if (mcqForm) {
  mcqForm.addEventListener('submit', function (event) {
    event.preventDefault();
    let score = 0;
    let attempted = 0;

    Object.keys(correctAnswers).forEach(function (question) {
      const selected = mcqForm.querySelector('input[name="' + question + '"]:checked');
      if (selected) {
        attempted++;
        if (selected.value === correctAnswers[question]) score++;
      }
    });

    mcqResult.textContent = 'You scored ' + score + ' out of 5. Attempted: ' + attempted + '/5.';
    mcqResult.classList.add('show');
  });
}
