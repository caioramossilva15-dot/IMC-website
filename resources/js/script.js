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

const filtros = document.querySelectorAll('.toggle-filter');
const cards = Array.from(document.querySelectorAll(".card"));
const campoDeBusca = document.querySelectorAll('.search-produto');
const campoMobileDeBusca = document.querySelector('.mobile-input');
const botaoDeBusca = document.querySelectorAll('.search-button');
const ordemAlfabetica = document.querySelectorAll('.alphabetic-order');
const numeroDeCards = document.querySelectorAll('.number-of-cards');

abrirPesquisa.addEventListener('click', () => {
    pesquisaMobile.style.display = 'flex';
    blurBg.style.display = 'flex';
    
    blurBg.classList.remove('reverseBlurAnimation');
    blurBg.classList.add('blurAnimation');

      campoMobileDeBusca.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter") {
          toggleH.checked = false;
          pesquisaMobile.style.display = 'none';
          blurBg.classList.remove('blurAnimation');
          blurBg.classList.add('reverseBlurAnimation');

          blurBg.addEventListener('animationend', () => {
            blurBg.style.display = 'none';
            blurBg.classList.remove('reverseBlurAnimation');
          }, {once: true})
        }
    })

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

botaoDeBusca.forEach(button => {
    button.addEventListener("click", () => {
        const campo = button.parentElement.querySelector(".search-produto");
        buscarProduto(campo);
    });
});

campoDeBusca.forEach(campo => {
    campo.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter") {
            buscarProduto(campo);
        }
    });
});

function buscarProduto(campo) {
    const textoBusca = campo.value.trim().toLowerCase();

    cards.forEach(card => {
        const nome = card.querySelector("a").textContent.toLowerCase();

        if (nome.includes(textoBusca)) {
            card.classList.remove("oculto");
        } else {
            card.classList.add("oculto");
        }
    });

    filtros.forEach(filtro => {
      filtro.checked = false;
    })
}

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


let categoriaSelecionada = "todos";
let quantidadeExibida = 25;

// Atualiza os produtos conforme o filtro e a quantidade
function atualizarProdutos() {
    // 1. Filtra os produtos pela categoria
    const cardsFiltrados = cards.filter(card => {
        const categoriaCard = card.dataset.categoria;

        return categoriaSelecionada === "todos" ||
               categoriaCard === categoriaSelecionada;
    });

    // 2. Percorre todos os produtos e decide quais exibir
    cards.forEach(card => {
        const indice = cardsFiltrados.indexOf(card);

        const deveExibir =
            indice !== -1 && indice < quantidadeExibida;

        card.classList.toggle("oculto", !deveExibir);
    });
}

// Filtros de categoria
filtros.forEach(filtro => {
    filtro.addEventListener("change", () => {
        categoriaSelecionada = filtro.value;
        atualizarProdutos();
    });
});

// Quantidade de produtos
numeroDeCards.forEach(numero => {
    numero.addEventListener("click", () => {
        numeroDeCards.forEach(botao => {
            botao.classList.remove("selecionada");
        });

        numero.classList.add("selecionada");

        quantidadeExibida = Number(numero.value);

        atualizarProdutos();
    });
});

// Exibição inicial
atualizarProdutos();


const produtos = document.querySelector('.produtos');
cards.sort((a, b) => 
        a.textContent.trim().localeCompare(b.textContent.trim(), 'pt', { sensitivity: 'base' })
    );

ordemAlfabetica.forEach(ordem => {
  ordem.addEventListener("click", () => {
    
    ordemAlfabetica.forEach(botao => {
      botao.classList.remove("selecionada");
    })
    
    ordem.classList.add("selecionada");
    if (ordem.value.trim() === "asc") {
      cards.sort((a, b) => 
        a.textContent.trim().localeCompare(b.textContent.trim(), 'pt', { sensitivity: 'base' })
    );
    } else {
      cards.sort((a, b) => 
        b.textContent.trim().localeCompare(a.textContent.trim(), 'pt', { sensitivity: 'base' })
    );
    }

    produtos.replaceChildren(...cards);

  })
})

// Remove todos do container e reinsere na nova ordem
    produtos.innerHTML = '';
    cards.forEach(card => produtos.appendChild(card));


document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    root: null,
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.produtos-section .reveal-card').forEach(card => {
    observer.observe(card);
  });
});