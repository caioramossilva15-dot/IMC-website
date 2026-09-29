const links = document.querySelectorAll('.nav-list-item');
const indicador = document.querySelector('.indicador');
const linkSelecionado = document.querySelector('.nav-list-item.selecionada');

const abrirHamburguer = document.querySelector('.hamburguer-icon');
const fecharHamburguer = document.querySelector('.menu-exit');
const abrirPesquisa = document.querySelector('.search-button-hidden');
const fecharPesquisa = document.querySelector('.search-exit');

const menuHamburguer = document.querySelector('.hamburguer-menu');
const pesquisaMobile = document.querySelector('.search');
const blurBg = document.querySelector('.blur-bg');
const toggleH = document.getElementById("toggle1");

abrirPesquisa.addEventListener('click', () => {
    pesquisaMobile.style.display = 'flex';
    blurBg.style.display = 'flex';
    
    blurBg.classList.remove('reverseBlurAnimation');
    blurBg.classList.add('blurAnimation');

    fecharPesquisa.addEventListener('click', () => {
    toggleH.checked = false;
    pesquisaMobile.style.display = 'none';
    blurBg.classList.remove('blurAnimation');
    blurBg.classList.add('reverseBlurAnimation');

    blurBg.addEventListener('animationend', () => {
        blurBg.style.display = 'none';

        blurBg.classList.remove('reverseBlurAnimation');
    }, {once: true})
})

})

abrirHamburguer.addEventListener('click', () => {
    menuHamburguer.style.display = 'flex';
    blurBg.style.display = 'flex';

    
    blurBg.classList.remove('reverseBlurAnimation');
    blurBg.classList.add('blurAnimation');
})

fecharHamburguer.addEventListener('click', () => {
    toggleH.checked = false;

    blurBg.classList.remove('blurAnimation');
    blurBg.classList.add('reverseBlurAnimation');

    blurBg.addEventListener('animationend', () => {
        menuHamburguer.style.display = 'none';
        blurBg.style.display = 'none';

        blurBg.classList.remove('reverseBlurAnimation');
    }, {once: true})
})

indicador.style.left = `${linkSelecionado.offsetLeft}px`;
indicador.style.width = `${linkSelecionado.offsetWidth}px`;

links.forEach(link => {
    link.addEventListener('click', () => {
        links.forEach(link => {
            link.classList.remove('selecionada');
        });
        link.classList.add('selecionada');
        indicador.style.left = `${link.offsetLeft}px`;
        indicador.style.width = `${link.offsetWidth}px`;
    })
})