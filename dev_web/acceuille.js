
document.getElementById('quizForm').addEventListener('submit', function(event) {
        event.preventDefault();
    
        // Récupérer la valeur du langage sélectionné via radio
        let languageRadio = document.querySelector('input[name="language"]:checked').value
        let niveau = document.getElementById('niveau').value;
        
        if (!languageRadio) {
            alert("Veuillez choisir un langage.");
            
        }
    
        let language = languageRadio
        let page = '';
    
        if(language === 'html' && niveau === 'debutant'){
            page = 'debutanthtml.html';
        } else if(language === 'html' && niveau === 'intermediaire'){
            page = 'intermediarehtml.html';
        } else if(language === 'html' && niveau === 'professionnel'){
            page = 'professionalhtml.html';
        }
    
        if(language === 'css' && niveau === 'debutant'){
            page = 'débutantcss.html';
        } else if(language === 'css' && niveau === 'intermediaire'){
            page = 'intermediarecss.html';
        } else if(language === 'css' && niveau === 'professionnel'){
            page = 'professionalcss.html';
        }
    
        if(language === 'javascript' && niveau === 'debutant'){
            page = 'débutantjs.html';
        } else if(language === 'javascript' && niveau === 'intermediaire'){
            page = 'intermediarejs.html';
        } else if(language === 'javascript' && niveau === 'professionnel'){
            page = 'professionaljs.html';
        }
    
        if(language === 'react' && niveau === 'debutant'){
            page = 'débutantreact.html';
        } else if(language === 'react' && niveau === 'intermediaire'){
            page = 'intermediarereact.html';
        } else if(language === 'react' && niveau === 'professionnel'){
            page = 'professionalreact.html';
        }
    
        if (page) {
            window.location.href = page;
        } else {
            alert('Cette page nexiste pas.');
        }
    });
    