// let niveau=document.getElementById('niveau')
// niveau.onchange=function(){
//     let valeur=niveau.value
//     window.location.href=valeur
// }

let container_1 = document.getElementById('conatainer');
// let container_2 = document.getElementById('conatiner_2');
// let container_3 = document.getElementById('container_3');
// let niveau = document.getElementById('niveau');

// niveau.onchange = function() {
// let valeur = niveau.value;
// if (valeur === 'Débutant') {
//     window.location.href='index.html'
// } else if (valeur === 'intermediat') {
//     container_1.innerHTML = '';
//     container_2.classList.remove('disactiver');
//     container_3.innerHTML='';
// } else if (valeur === 'professional') {
//     container_1.innerHTML = '';
//     container_2.innerHTML = '';
//     container_3.classList.remove('disactiver');

// } else {
//     window.location.href = valeur;
// }
// } 

let reponsvrai = 0;
let reponsfaux=0;
let conteur=0;

let re= document.querySelectorAll('.r')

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

re.forEach(function(button) {
    button.onclick = function() {
        if (this.classList.contains('correct')) {    
            button.style.backgroundColor='green'
            
            conteur++;
            reponsvrai++;
        } else if(this.classList.contains('false')) {
            button.style.backgroundColor='red'
            
            reponsfaux++;
            conteur++
            

        }


        let parent = this.parentElement; //pour recupier le parent des element fils
        let buttons = parent.querySelectorAll('.r');
        buttons.forEach(function(btn) {
            btn.disabled = true;
            });
            // pour passer a la deuxieme question(scrooll autmatiq)
            let nextQuestion = parent.parentElement.nextElementSibling;
            if (nextQuestion) {
                nextQuestion.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }


        console.log('Nombre de réponses correctes: ' + reponsvrai + '/8' ) ;
        console.log('Nombre de réponses false: ' + reponsfaux + '/8' ) ;
        console.log(conteur);
        if (conteur === 8) {
            showResults();
        }
    };
});





function fin() {
    if (conteur == 8) {
        let result = document.createElement('button');
        let result2 = document.createElement('button');
        result.id = 'result'
        result2.id='result2'
        container_1.innerHTML = ''
        result.innerHTML = ` VOUS AVEZ  (${reponsvrai}) REPONS VRAI`;  
        result2.innerHTML = ` VOUS AVEZ  (${reponsfaux}) REPONS FAUSSE`;  

        container_1.appendChild(result);  
        container_1.appendChild(result2)
        
        //button pour recomoncer
        let rede=document.createElement('button');
        rede.id='recmoncer';
        rede.innerHTML='redemarer'
        
        rede.onclick=function(){
            location.reload();
        }
        container_1.appendChild(rede)
        document.body.style.height="100vh"
        document.body.style.display="flex"
        document.body.style.marginTop="140px"
        document.body.style.justifyContent="center"
        
    }
}


