// Fonction d'initialisation appelée au chargement de la page
function initGallery() {
    console.log("✅ Événement onload déclenché - Galerie initialisée");
    addTabFocusAttributes();
    preloadImages();
}

// Fonction pour ajouter les attributs tabindex à toutes les images
function addTabFocusAttributes() {
    const figures = document.querySelectorAll('figure');
    console.log(`🎯 Ajout de tabindex à ${figures.length} éléments`);

    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute('tabindex', '0');
        console.log(`✓ tabindex ajouté à l'élément ${figures[i].id}`);
    }
}

// Fonction pour précharger les images (bonus)
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const src = img.getAttribute('src');
        console.log(`🖼️ Préchargement de: ${src}`);
    });
}

// Gestion des événements souris
function highlightImage(elementId) {
    const element = document.getElementById(elementId);
    element.classList.add('active');
    console.log(`🐭 Souris sur: ${elementId}`);
}

function unhighlightImage(elementId) {
    const element = document.getElementById(elementId);
    element.classList.remove('active');
    console.log(`🐭 Souris quitte: ${elementId}`);
}

// Gestion des événements clavier (accessibilité)
function handleFocus(elementId) {
    const element = document.getElementById(elementId);
    element.classList.add('focused');
    console.log(`⌨️ Focus sur: ${elementId}`);
}

function handleBlur(elementId) {
    const element = document.getElementById(elementId);
    element.classList.remove('focused');
    console.log(`⌨️ Focus perdu: ${elementId}`);
}

// Fonction bonus: navigation au clavier
document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        const focusedElement = document.activeElement;
        if (focusedElement.tagName === 'FIGURE') {
            console.log(`↵ Entrée pressée sur: ${focusedElement.id}`);
            // Ici vous pourriez ajouter une fonction pour agrandir l'image
            alert(`Image ${focusedElement.id} sélectionnée!`);
        }
    }
});