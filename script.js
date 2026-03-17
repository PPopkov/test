const burgerBtn = document.querySelector('.header__burger');
const mobileMenu = document.querySelector('.header__mobile-menu');

burgerBtn.addEventListener('click', () => {
    burgerBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
})

document.querySelectorAll('.header__mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        burgerBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    })
})

