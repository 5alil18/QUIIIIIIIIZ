// Initialize score variables in the global scope for the timer system
window.reponsvrai = 0;
window.reponsfaux = 0;
let conteur = 0;

// Create question counter element
const questionCounter = document.createElement('div');
questionCounter.style.cssText = `
    position: absolute;
    top: 20px;
    left: 20px;
    background-color: #007bff;
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    font-size: 18px;
    font-weight: bold;
    z-index: 1000;
    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    transition: background-color 0.3s ease;
`;
questionCounter.textContent = 'Question: 0/8';
document.body.appendChild(questionCounter);

// Update counter position on scroll
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    questionCounter.style.top = `${scrollTop + 20}px`;
});

let container_1 = document.getElementById('conatainer');

// Create results modal
const resultsModal = document.createElement('div');
resultsModal.style.cssText = `
    display: none;
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0,0,0,0.3);
    z-index: 1000;
    min-width: 300px;
    text-align: center;
`;

const modalOverlay = document.createElement('div');
modalOverlay.style.cssText = `
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
    z-index: 999;
`;

document.body.appendChild(modalOverlay);
document.body.appendChild(resultsModal);

function showResults() {
    const score = window.reponsvrai;
    const wrong = window.reponsfaux;
    const total = 8;
    const percentage = (score / total) * 100;

    resultsModal.innerHTML = `
        <h2 style="color: #007bff; margin-bottom: 20px;">Résultats du Quiz</h2>
        <p style="font-size: 18px; margin-bottom: 10px;">Réponses correctes: <span style="color: #28a745; font-weight: bold;">${score}</span></p>
        <p style="font-size: 18px; margin-bottom: 20px;">Réponses incorrectes: <span style="color: #dc3545; font-weight: bold;">${wrong}</span></p>
        <p style="font-size: 20px; margin-bottom: 30px;">Score final: <span style="color: #007bff; font-weight: bold;">${percentage}%</span></p>
        <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
            <button onclick="window.location.href='index.html'" style="
                background-color: #007bff;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 16px;
                transition: background-color 0.3s;
            ">Retour à l'accueil</button>
            <button onclick="showAnswersButton.click()" style="
                background-color: #28a745;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 16px;
                transition: background-color 0.3s;
            ">Voir mes réponses</button>
            <button onclick="modalOverlay.style.display='none'; resultsModal.style.display='none';" style="
                background-color: #6c757d;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 16px;
                transition: background-color 0.3s;
            ">Fermer</button>
        </div>
    `;

    modalOverlay.style.display = 'block';
    resultsModal.style.display = 'block';
}

// Add click event to overlay to close modal
modalOverlay.addEventListener('click', function() {
    modalOverlay.style.display = 'none';
    resultsModal.style.display = 'none';
});

// Create show answers button
const showAnswersButton = document.createElement('button');
showAnswersButton.textContent = 'Voir mes réponses';
showAnswersButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background-color: #007bff;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    z-index: 1000;
    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
`;
document.body.appendChild(showAnswersButton);

// Create answers modal
const answersModal = document.createElement('div');
answersModal.style.cssText = `
    display: none;
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0,0,0,0.3);
    z-index: 1000;
    min-width: 300px;
    max-width: 80%;
    max-height: 80vh;
    overflow-y: auto;
    text-align: left;
`;

const answersOverlay = document.createElement('div');
answersOverlay.style.cssText = `
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
    z-index: 999;
`;

document.body.appendChild(answersOverlay);
document.body.appendChild(answersModal);

// Store user answers
let userAnswers = [];

let re = document.querySelectorAll('.r');

re.forEach(function(button) {
    button.onclick = function() {
        if (this.classList.contains('correct')) {    
            button.style.backgroundColor = 'green';
            conteur++;
            window.reponsvrai++;
            // Store correct answer
            const questionText = this.parentElement.previousElementSibling.textContent;
            const answerText = this.textContent;
            userAnswers.push({
                question: questionText,
                answer: answerText,
                isCorrect: true
            });
        } else if(this.classList.contains('false')) {
            button.style.backgroundColor = 'red';
            window.reponsfaux++;
            conteur++;
            // Store incorrect answer
            const questionText = this.parentElement.previousElementSibling.textContent;
            const answerText = this.textContent;
            const correctAnswer = this.parentElement.querySelector('.correct').textContent;
            userAnswers.push({
                question: questionText,
                answer: answerText,
                correctAnswer: correctAnswer,
                isCorrect: false
            });
        }

        // Update question counter
        questionCounter.textContent = `Question: ${conteur}/8`;
        if (conteur === 8) {
            questionCounter.style.backgroundColor = '#28a745';
            showResults();
        }

        let parent = this.parentElement;
        let buttons = parent.querySelectorAll('.r');
        buttons.forEach(function(btn) {
            btn.disabled = true;
        });

        let nextQuestion = parent.parentElement.nextElementSibling;
        if (nextQuestion) {
            nextQuestion.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };
});

// Show answers modal when button is clicked
showAnswersButton.onclick = function() {
    let answersHTML = '<h2 style="color: #007bff; margin-bottom: 20px;">Mes Réponses</h2>';
    
    if (userAnswers.length === 0) {
        answersHTML += '<p>Vous n\'avez pas encore répondu à des questions.</p>';
    } else {
        userAnswers.forEach((item, index) => {
            answersHTML += `
                <div style="margin-bottom: 20px; padding: 10px; border-radius: 5px; background-color: ${item.isCorrect ? '#d4edda' : '#f8d7da'}">
                    <p style="font-weight: bold; margin-bottom: 5px;">Question ${index + 1}:</p>
                    <p style="margin-bottom: 10px;">${item.question}</p>
                    <p style="margin-bottom: 5px;">Votre réponse: <span style="color: ${item.isCorrect ? '#28a745' : '#dc3545'}">${item.answer}</span></p>
                    ${!item.isCorrect ? `<p style="color: #28a745;">Réponse correcte: ${item.correctAnswer}</p>` : ''}
                </div>
            `;
        });
    }

    answersHTML += `
        <button onclick="answersModal.style.display='none'; answersOverlay.style.display='none';" style="
            background-color: #6c757d;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            margin-top: 20px;
        ">Fermer</button>
    `;

    answersModal.innerHTML = answersHTML;
    answersModal.style.display = 'block';
    answersOverlay.style.display = 'block';
};

// Close modal when clicking overlay
answersOverlay.onclick = function() {
    answersModal.style.display = 'none';
    answersOverlay.style.display = 'none';
};
 