// Common quiz timer and scoring logic
function initializeQuiz() {
    const timeModal = document.getElementById('timeModal');
    const timerDisplay = document.getElementById('timer');
    const container = document.getElementById('conatainer');
    let selectedTime = 0;
    let scoreMultiplier = 1;
    let timeLeft = 0;
    let timerInterval;

    // Hide the quiz container initially
    if (container) {
        container.style.display = 'none';
    }

    // Time selection
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            selectedTime = parseInt(this.dataset.time);
            scoreMultiplier = parseFloat(this.dataset.multiplier);
            timeLeft = selectedTime * 60; // Convert minutes to seconds
            timeModal.style.display = 'none';
            if (container) {
                container.style.display = 'block';
            }
            startTimer();
        });
    });

    function startTimer() {
        updateTimerDisplay();
        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                finishQuiz();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        if (timerDisplay) {
            timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            // Change color when time is running low
            if (timeLeft <= 60) {
                timerDisplay.style.color = 'red';
            } else {
                timerDisplay.style.color = 'white';
            }
        }
    }

    function finishQuiz() {
        clearInterval(timerInterval);
        if (!container) return;

        // Calculate final score with multiplier
        const finalScore = Math.round(window.reponsvrai * scoreMultiplier);
        container.innerHTML = '';
        
        let result = document.createElement('button');
        let result2 = document.createElement('button');
        result.id = 'result';
        result2.id = 'result2';
        
        result.innerHTML = `VOUS AVEZ (${finalScore}) POINTS SUR ${window.reponsvrai} RÉPONSES CORRECTES`;
        result2.innerHTML = `VOUS AVEZ (${window.reponsfaux}) RÉPONSES FAUSSES`;
        
        result.style.cssText = `
            background-color: #28a745;
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 5px;
            margin: 10px;
            font-size: 18px;
            cursor: default;
        `;
        
        result2.style.cssText = `
            background-color: #dc3545;
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 5px;
            margin: 10px;
            font-size: 18px;
            cursor: default;
        `;
        
        container.appendChild(result);
        container.appendChild(result2);
        
        let rede = document.createElement('button');
        rede.id = 'recmoncer';
        rede.innerHTML = 'Redémarrer';
        rede.style.cssText = `
            background-color: #007bff;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            margin: 10px;
            transition: background-color 0.3s;
        `;
        rede.onclick = function() {
            location.reload();
        };
        container.appendChild(rede);

        let closeButton = document.createElement('button');
        closeButton.id = 'fermer';
        closeButton.innerHTML = 'Fermer';
        closeButton.style.cssText = `
            background-color: #6c757d;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            margin: 10px;
            transition: background-color 0.3s;
        `;
        closeButton.onclick = function() {
            container.style.display = 'none';
        };
        container.appendChild(closeButton);
        
        document.body.style.height = "100vh";
        document.body.style.display = "flex";
        document.body.style.marginTop = "140px";
        document.body.style.justifyContent = "center";
    }

    // Expose finishQuiz to be called from quiz-specific scripts
    window.finishQuiz = finishQuiz;
}

// Initialize immediately and when DOM is loaded
initializeQuiz();
document.addEventListener('DOMContentLoaded', initializeQuiz); 