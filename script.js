const menuBtn = document.querySelector('.menu-btn');
const menuIcon = menuBtn.querySelector('i'); // pega o ícone dentro do botão
const nav = document.querySelector('.nav');

menuBtn.addEventListener('click', () => {
    const aberto = nav.classList.toggle('ativo'); // true se abriu, false se fechou

    if (aberto) {
        menuIcon.classList.replace('fa-bars', 'fa-xmark');
        menuBtn.setAttribute('aria-label', 'Fechar menu');
    } else {
        menuIcon.classList.replace('fa-xmark', 'fa-bars');
        menuBtn.setAttribute('aria-label', 'Abrir menu');
    }
});

// Fecha o menu e volta o ícone para hambúrguer ao clicar em um link
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('ativo');
        menuIcon.classList.replace('fa-xmark', 'fa-bars');
        menuBtn.setAttribute('aria-label', 'Abrir menu');
    });
});