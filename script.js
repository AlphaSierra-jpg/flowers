// Script principal pour le site web

document.addEventListener('DOMContentLoaded', function() {
    console.log('Site web chargé avec succès !');

    // Sélection des éléments du DOM
    const ctaButton = document.getElementById('cta-button');
    const features = document.querySelectorAll('.features article');

    // Gestion du clic sur le bouton principal
    ctaButton.addEventListener('click', function() {
        alert('Bouton cliqué ! Vous pouvez ajouter votre logique ici.');
    });

    // Animation au survol des fonctionnalités
    features.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });

        feature.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Fonction pour changer la couleur du thème
    function changeThemeColor(color) {
        document.documentElement.style.setProperty('--primary-color', color);
    }

    // Exemple d'utilisation : changer la couleur après 2 secondes
    setTimeout(() => {
        changeThemeColor('#9b59b6');
    }, 2000);
});
