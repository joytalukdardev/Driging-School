const navMenu = document.querySelector('.nav-menu');
const navMenuOpen = document.querySelector('.nav-open-btn');
const navMenuClose = document.querySelector('.nav-close-btn');

navMenuOpen.addEventListener('click', () => {
    navMenu.style.display = 'flex'; // Fixed typo
    navMenuOpen.style.display = 'none';
    navMenuClose.style.display = 'inline-block';
});

navMenuClose.addEventListener('click', () => {
    navMenu.style.display = 'none';
    navMenuOpen.style.display = 'inline-block';
    navMenuClose.style.display = 'none';
});
