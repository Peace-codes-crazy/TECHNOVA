# TECHNOVA — Technical Interview Preparation Website

A beginner-friendly six-page web development project built with HTML5, CSS and JavaScript.

## Pages
1. `index.html` — Home
2. `topics.html` — Technical topics
3. `questions.html` — Topic-wise interview questions loaded from XML
4. `mcq.html` — Multiple-choice practice and score
5. `mocktest.html` — Timed mock test
6. `resources.html` — Learning resources and validated feedback form

## Folder structure
```text
TECHNOVA/
├── index.html
├── topics.html
├── questions.html
├── mcq.html
├── mocktest.html
├── resources.html
├── css/style.css
├── js/main.js
├── js/questions.js
├── js/quiz.js
├── js/mocktest.js
├── js/contact.js
└── data/questions.xml
```

## How to run
The XML question page uses `fetch()`, so open the folder in Visual Studio Code and run it with the **Live Server** extension. Open `index.html` through Live Server.

## JavaScript features
- Responsive mobile navigation menu
- XML question loading, search and show/hide answers
- MCQ answer checking and score calculation
- Timed mock test with question navigation
- Contact form validation and DOM feedback

## XML
`data/questions.xml` contains structured interview questions. The Questions page reads the file using `fetch()` and `DOMParser`.

## GitHub upload
Create a new GitHub repository, then upload all files and folders while keeping the same folder structure. GitHub Pages can host the static website. For GitHub Pages, the XML file is loaded from the same repository path.

## Design
Midnight black, clean white and neon lime only. No forest green or muted green shades are used.
