// Load interview questions from the XML file
const questionList = document.getElementById('questionList');
const searchBox = document.getElementById('questionSearch');
const questionCount = document.getElementById('questionCount');
let questionData = [];

async function loadQuestions() {
  try {
    const response = await fetch('data/questions.xml');
    if (!response.ok) throw new Error('XML file could not be loaded');

    const xmlText = await response.text();
    const xml = new DOMParser().parseFromString(xmlText, 'application/xml');
    questionData = Array.from(xml.getElementsByTagName('question')).map(function (item) {
      return {
        topic: item.getAttribute('topic'),
        title: item.getElementsByTagName('title')[0].textContent,
        answer: item.getElementsByTagName('answer')[0].textContent
      };
    });
    showQuestions(questionData);
  } catch (error) {
    questionList.innerHTML = '<p class="glass empty-state">Could not load questions. Please run this website using Live Server.</p>';
    questionCount.textContent = 'XML loading error';
  }
}

function showQuestions(items) {
  questionList.innerHTML = '';
  questionCount.textContent = items.length + ' QUESTIONS';

  if (items.length === 0) {
    questionList.innerHTML = '<p class="glass empty-state">No matching questions found.</p>';
    return;
  }

  items.forEach(function (item, index) {
    const card = document.createElement('article');
    card.className = 'question-item glass';

    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = '<span>' + String(index + 1).padStart(2, '0') + ' / ' + item.topic + '</span><span>＋</span>';
    button.firstChild.textContent += '  ' + item.title;

    const answer = document.createElement('p');
    answer.className = 'answer';
    answer.textContent = item.answer;

    button.addEventListener('click', function () {
      answer.classList.toggle('show');
      button.lastChild.textContent = answer.classList.contains('show') ? '−' : '＋';
    });

    card.append(button, answer);
    questionList.appendChild(card);
  });
}

if (searchBox) {
  searchBox.addEventListener('input', function () {
    const word = searchBox.value.toLowerCase();
    const filtered = questionData.filter(function (item) {
      return item.title.toLowerCase().includes(word) ||
        item.answer.toLowerCase().includes(word) ||
        item.topic.toLowerCase().includes(word);
    });
    showQuestions(filtered);
  });
}

loadQuestions();
