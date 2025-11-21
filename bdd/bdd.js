document.addEventListener('DOMContentLoaded', function() {
    const radioButtons = document.querySelectorAll('input[name="language"]');
    const sqlModal = document.getElementById('sqlModal');
    const nosqlModal = document.getElementById('nosqlModal');
    const closeButtons = document.querySelectorAll('.close');
    
    let selectedCategory = '';
    let selectedLanguage = '';

    // Gérer l'ouverture des modales
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'sql') {
                sqlModal.style.display = 'block';
                selectedLanguage = 'sql';
            } else if (this.value === 'nosql') {
                nosqlModal.style.display = 'block';
                selectedLanguage = 'nosql';
            }
        });
    });

    // Fermer les modales quand on clique sur X
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            sqlModal.style.display = 'none';
            nosqlModal.style.display = 'none';
        });
    });

    // Fermer les modales quand on clique en dehors
    window.addEventListener('click', function(event) {
        if (event.target === sqlModal) {
            sqlModal.style.display = 'none';
        }
        if (event.target === nosqlModal) {
            nosqlModal.style.display = 'none';
        }
    });

    // Gérer la sélection des catégories
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', function() {
            // Enlever la sélection précédente
            document.querySelectorAll('.category-item').forEach(i => {
                i.classList.remove('selected');
            });
            
            // Ajouter la sélection actuelle
            this.classList.add('selected');
            selectedCategory = this.dataset.value;
            
            // Fermer la modale après un court délai
            setTimeout(() => {
                sqlModal.style.display = 'none';
                nosqlModal.style.display = 'none';
            }, 300);
        });
    });

    // Gérer la soumission du formulaire
    document.getElementById('quizForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!selectedCategory) {
            alert('Veuillez sélectionner une catégorie');
            return;
        }

        // Ici, vous pouvez ajouter le code pour rediriger vers le quiz approprié
        console.log('Language:', selectedLanguage);
        console.log('Category:', selectedCategory);
    });
});
