const themes = document.querySelectorAll('.theme-circle');
const contents = document.querySelectorAll('.content-page');
const backButtons = document.querySelectorAll('.back-content');
const backApprendre = document.getElementById('backButton');

// Support tactile amélioré
themes.forEach(theme => {
    theme.addEventListener('click', () => {
        const themeId = theme.getAttribute('data-theme');
        showContent(themeId);
    });
    
    // Support tactile
    theme.addEventListener('touchend', (e) => {
        e.preventDefault();
        const themeId = theme.getAttribute('data-theme');
        showContent(themeId);
    });
});

backButtons.forEach(btn => {
    btn.addEventListener('click', hideAllContent);
    btn.addEventListener('touchend', (e) => {
        e.preventDefault();
        hideAllContent();
    });
});

// Correction de la navigation retour
backApprendre.addEventListener('click', () => {
    window.location.href = 'index.html';
});

backApprendre.addEventListener('touchend', (e) => {
    e.preventDefault();
    window.location.href = 'index.html';
});

function showContent(themeId) {
    contents.forEach(c => c.style.display = 'none');
    const content = document.getElementById(`content-${themeId}`);
    if (content) {
        content.style.display = 'flex';
        // Scroll vers le haut du contenu
        content.scrollTop = 0;
    }
}

function hideAllContent() {
    contents.forEach(c => c.style.display = 'none');
}

// Fermer le contenu avec la touche Échap
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hideAllContent();
    }
});