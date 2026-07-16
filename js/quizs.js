
const data = [
  {
    question: "1. HTML តំណាងឱ្យអ្វី?",
    options: [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
    ],
    correct: 0,
  },
  {
    question: "2. Tag ណាមួយប្រើប្រាស់សម្រាប់ភ្ជាប់តំណភ្ជាប់ (link)?",
    options: ["<p>", "<a>", "<img>"],
    correct: 1,
  },
  {
    question: "3. ក្នុង CSS តើ property ណាប្រើពណ៌អក្សរ?",
    options: ["background", "font-style", "color"],
    correct: 2,
  },
  {
    question: "4. ក្នុង JavaScript តើពាក្យគន្លឹះណាមួយប្រើប្រាស់ប្រកាសអថេរ?",
    options: ["let", "loop", "link"],
    correct: 0,
  },
  {
    question: "5. document.getElementById() ប្រើសម្រាប់អ្វី?",
    options: ["បង្កើត file ថ្មី", "ស្វែងរក Element តាម id", "លុបទិន្នន័យ"],
    correct: 1,
  },
];

let index = 0;
let score = 0;

const qa = document.getElementById('quiz-screen');
const result = document.getElementById('result-screen');
const txt = document.getElementById('progress-text');
const scoreTxt = document.getElementById('score-badge');
const qaTxt = document.getElementById('question-text');
const options = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const finalScore = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');
const feedbackMsg = document.getElementById('feedback-message');

function loadQuiz(){
    resetState();
    let current = data[index];

    txt.innerText = `សំនួរ ${index + 1} / ${data.length}`;
    qaTxt.innerText = current.question;

    current.options.forEach((op, idx) => {
        const card = document.createElement('div');
        card.classList.add('option-card');

        const textSpan = document.createElement('span');
        textSpan.textContent = op; 

        const iconSpan = document.createElement('span');
        iconSpan.classList.add('icon-slot');

        card.appendChild(textSpan);
        card.appendChild(iconSpan);

        card.addEventListener('click', ()=> selectOption(card, idx));
        options.appendChild(card);
    })

}

// ===> reset 
function resetState(){
    nextBtn.disabled = true;
    nextBtn.classList.remove('active');
    options.innerHTML = '';
    feedbackMsg.innerText = ''; 
    feedbackMsg.className = 'feedback-msg';
}

function selectOption(select, idx){
    const current = data[index];
    const allOps = options.querySelectorAll('.option-card');

    allOps.forEach(card => card.classList.add('disabled'));

    if(idx === current.correct){
        select.classList.add('correct');
        select.querySelector('.icon-slot').innerHTML = `<i class="bi bi-check-circle" style="color:green"></i>`;
        score++;
        scoreTxt.innerText = `ពិន្ទុ ${score}`;

        feedbackMsg.innerText = "🎉 ត្រូវហើយ! ពូកែណាស់";
        feedbackMsg.classList.add('correct-msg');
    }else{
        select.classList.add('wrong');
        select.querySelector('.icon-slot').innerHTML = `<i class="bi bi-x-circle" style="color:red"></i>`;
        allOps[current.correct].classList.add('correct');

        feedbackMsg.innerText = "❌ ខុសហើយ! ព្យាយាមម្តងទៀត";
        feedbackMsg.classList.add('wrong-msg');
    }

    nextBtn.disabled = false;
    nextBtn.classList.add('active');
}

/// =====> next btn
nextBtn.addEventListener('click', ()=>{
    index++;
    if(index < data.length){
        loadQuiz();
    }else{
        showResults();
    }
})

//====>  result quiz
function showResults(){
    qa.classList.add('hidden');
    result.classList.remove('hidden');
    finalScore.innerText = `${score} / ${data.length}`;
}

/// ====> restart game
restartBtn.addEventListener('click', ()=> {
    score = 0;
    index = 0;
    scoreTxt.innerText = `ពិន្ទុ 0`;
    result.classList.add('hidden');
    qa.classList.remove('hidden');
    loadQuiz();

})

loadQuiz();



