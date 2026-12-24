const main = document.querySelector(".main");
const sectionHero = document.querySelector(".hero");
const sectionProdutos = document.querySelector(".produtos");
const sectionCatalogo = document.querySelector(".catalogo");

const links = document.querySelectorAll('.nav-list-item');
const indicador = document.querySelector('.indicador');
const linkSelecionado = document.querySelector('.nav-list-item.selecionada');

const abrirHamburguer = document.querySelector('.hamburguer-icon');
const fecharHamburguer = document.querySelector('.menu-exit');
const abrirPesquisa = document.querySelector('.search-button-hidden');

const menuHamburguer = document.querySelector('.hamburguer-menu');
const pesquisaMobile = document.querySelector('.search');
const blurBg = document.querySelector('.blur-bg');
const toggleH = document.getElementById("toggle1");

const filtros = document.querySelectorAll('.toggle-filter');
const campoDeBusca = document.querySelectorAll('.search-produto');
const campoMobileDeBusca = document.querySelector('.mobile-input');
const botaoDeBusca = document.querySelectorAll('.search-button');
const ordemAlfabetica = document.querySelectorAll('.alphabetic-order');
const numeroDeCards = document.querySelectorAll('.number-of-cards');

// "Adquira já": abre o WhatsApp com a mensagem do produto clicado (mesmo contato do "Fale conosco")
function linkWhatsApp(nomeProduto) {
    const mensagem = `Olá! Tenho interesse no produto ${nomeProduto}. Pode me passar mais informações?`;
    return `https://wa.me/554599811626?text=${encodeURIComponent(mensagem)}`;
}

// Compara sem diferenciar maiúsculas e acentos ("alcool" encontra "Álcool")
function normalizarTexto(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

// Uma ou duas letras: produtos com alguma palavra começando por elas.
// A partir de três letras: também vale qualquer trecho do nome ("col" encontra "Supercol").
function nomeCorresponde(nome, busca) {
    if (!busca) return true;

    const nomeNormalizado = normalizarTexto(nome);
    const buscaNormalizada = normalizarTexto(busca);

    if (nomeNormalizado.split(/\s+/).some(palavra => palavra.startsWith(buscaNormalizada))) return true;

    return buscaNormalizada.length >= 3 && nomeNormalizado.includes(buscaNormalizada);
}

async function criarCards(){
    try {
        const resposta = await fetch("resources/data/produtos.json");

        if (!resposta.ok) throw new Error("Erro ao buscar produtos.");

        const dados = await resposta.json();

        const container = document.querySelector("#container-produtos");

        if (!container) {
            throw new Error("Container de produtos não encontrado.");
        }

        dados.forEach(dado => {
            const card = document.createElement("div");
            card.classList.add("card");
            card.dataset.categoria = dado.valor;

            const campoImagem = document.createElement("div");
            campoImagem.classList.add("card-img");
            campoImagem.innerHTML = `<img src="${dado.imagem}">`;

            const campoDescricao = document.createElement("div");
            campoDescricao.classList.add("produto-desc");
            campoDescricao.innerHTML = `
                <a href="#">${dado.nome}</a>
                <p>${dado.descricao}</p>
                <a class="card-button" href="${linkWhatsApp(dado.nome)}" target="_blank" rel="noopener">Adquira já</a>
            `;

            card.append(campoImagem, campoDescricao);
            container.appendChild(card);
        });

        return Array.from(container.querySelectorAll(".card"));

    } catch (error) {
        console.log("Não foi possível realizar a consulta, erro:", error);
        return [];
    }
};

let cards = [];
let textoBuscaAtual = "";
let categoriaSelecionada = "todos";
let quantidadeExibida = 25;
let ordemAtual = "asc";
let paginaAtual = 1;

const paginacao = document.querySelector("#paginas");

const produtos = document.querySelector("#container-produtos");

let pesquisasGuardadas = JSON.parse(localStorage.getItem("pesquisasRecentes")) || [];
const historico = document.querySelector(".search-recently");
const historicoPc = document.querySelector("#recent-searches");
const historicoHero = document.querySelector("#hero-buscas");
const pesquisaPc = document.querySelector("#search-pc");

const paginaProdutos = window.location.pathname.includes("produtos.html");
const parametros = new URLSearchParams(window.location.search);
const pesquisaInicial = parametros.get("busca");
const categoriaInicial = parametros.get("categoria");

function atualizarPaginacao(totalPaginas) {
    if (!paginacao) return;

    paginacao.innerHTML = "";

    if (totalPaginas <= 1) {
        paginacao.style.display = "none";
        paginacao.innerHTML = "";
        return;
    }

    paginacao.style.display = "flex";

    for (let i = 1; i <= totalPaginas; i++) {
        const botao = document.createElement("button");

        botao.textContent = i;
        botao.classList.add("hero-dropdown");

        if (i === paginaAtual) {
            botao.classList.add("selecionada");
        }

        botao.addEventListener("click", () => {
            paginaAtual = i;
            atualizarProdutos();
        });

        paginacao.appendChild(botao);
    }
}

function atualizarHistorico() {
    if (pesquisasGuardadas.length >= 1) {
        if (historico) {
            historico.innerHTML = "<p>ÚLTIMAS BUSCAS</p>";
        }
        if (historicoPc) {
            historicoPc.innerHTML = "";
        }
    } else {
        if (historico) {
            historico.innerHTML = "<p>ÚLTIMAS BUSCAS</p> <i>Nenhuma busca recente.</i>";
        }
        if (historicoPc) {
            historicoPc.innerHTML = "";
        }

        if (historicoHero) {
            historicoHero.innerHTML = "<i>Histórico de buscas aparece aqui</i>";
        }
    }

    const heroBtns = document.querySelector(".hero-btns");

    pesquisasGuardadas.forEach(pesquisa => {
        if (historico) {
            const busca = document.createElement("button");
            busca.classList.add("searched-item");
            busca.innerHTML = `<div>R</div><p>${pesquisa}</p>`;

            busca.addEventListener("click", () => {
                toggleH.checked = false;
                pesquisaMobile.style.display = 'none';
                blurBg.classList.remove('blurAnimation');
                blurBg.classList.add('reverseBlurAnimation');

                blurBg.addEventListener('animationend', () => {
                    blurBg.style.display = 'none';
                    blurBg.classList.remove('reverseBlurAnimation');
                }, {once: true})

                campoMobileDeBusca.value = pesquisa;
                buscarProduto(campoMobileDeBusca);
            });

            historico.appendChild(busca);
        }

        if (historicoPc) {
            const option = document.createElement("option");
            option.value = pesquisa;
            option.textContent = pesquisa;

            historicoPc.appendChild(option);
        }

        if (heroBtns) {
            console.log("Estou atualizando o Hero!!!");
            const busca = document.createElement("button");
            busca.classList.add("hero-button");
            busca.textContent = pesquisa;

            busca.addEventListener("click", () => {
                campoDeBusca.value = pesquisa;
                buscarProduto(campoDeBusca);
            });

            heroBtns.appendChild(busca);
        }
    })
}

atualizarHistorico();

const exitMobile = document.createElement("button");
exitMobile.classList.add("search-exit");
exitMobile.textContent = "Fechar";
if (pesquisaMobile) {
    pesquisaMobile.appendChild(exitMobile);
}

const fecharPesquisa = document.querySelector('.search-exit');

if (pesquisaPc) {
    pesquisaPc.addEventListener("change", () => {
        const pesquisaSelecionada = pesquisaPc.value;

        campoDeBusca[0].value = pesquisaSelecionada;
        buscarProduto(campoDeBusca[0]);
    });
}

function guardarTextoBuscado(texto) {
    try {
        if (!texto) return;

        if (texto && !pesquisasGuardadas.includes(texto)) {
            pesquisasGuardadas.unshift(texto);
            pesquisasGuardadas = pesquisasGuardadas.slice(0, 5);

            localStorage.setItem("pesquisasRecentes", JSON.stringify(pesquisasGuardadas));
        } else if (texto && pesquisasGuardadas.includes(texto)) {
            pesquisasGuardadas = pesquisasGuardadas.filter(item => item !== texto);

            pesquisasGuardadas.unshift(texto);
            pesquisasGuardadas = pesquisasGuardadas.slice(0, 5);

            localStorage.setItem("pesquisasRecentes", JSON.stringify(pesquisasGuardadas));
        }
        
        atualizarHistorico();
    } catch (error) {
        console.log("Erro ao guardar pesquisa:", error);
    }
}

if (abrirPesquisa) {
    abrirPesquisa.addEventListener('click', () => {
        blurBg.style.display = 'flex';
        
        blurBg.classList.remove('reverseBlurAnimation');
        blurBg.classList.add('blurAnimation');

        pesquisaMobile.style.display = 'flex';
    })

}

if (campoMobileDeBusca) {
    campoMobileDeBusca.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter") {
            evento.preventDefault();

            buscarProduto(campoMobileDeBusca);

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
}

if (fecharPesquisa) {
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
}

if (botaoDeBusca) {
    botaoDeBusca.forEach(button => {
        button.addEventListener("click", () => {
            const campo = button.parentElement.querySelector(".search-produto");

            toggleH.checked = false;
            pesquisaMobile.style.display = 'none';
            blurBg.classList.remove('blurAnimation');
            blurBg.classList.add('reverseBlurAnimation');

            blurBg.addEventListener('animationend', () => {
                blurBg.style.display = 'none';
                blurBg.classList.remove('reverseBlurAnimation');
            }, {once: true})

            if (campo) {
                buscarProduto(campo);
            }
        });
});
}

if (campoDeBusca) {
    campoDeBusca.forEach(campo => {
        campo.addEventListener("keydown", (evento) => {
            if (evento.key === "Enter") {
                evento.preventDefault();
                buscarProduto(campo);
            }
        });

        // Na página de produtos, filtra enquanto a pessoa digita (sem precisar dar Enter)
        campo.addEventListener("input", () => {
            if (!paginaProdutos || !cards.length) return;

            const texto = campo.value.trim().toLowerCase();

            textoBuscaAtual = texto;
            paginaAtual = 1;
            categoriaSelecionada = "todos";
            filtros.forEach(filtro => {
                filtro.checked = !texto && filtro.value === "todos";
            });

            atualizarProdutos();
        });
    });
}

function buscarProduto(campo) {
    if (!campo) return;
    
    const textoBusca = campo.value.trim().toLowerCase();

    if (!textoBusca) return;

    // Se estiver na página inicial, redireciona
    if (!paginaProdutos) {
        guardarTextoBuscado(textoBusca);
        window.location.href = `produtos.html?busca=${encodeURIComponent(textoBusca)}`;
        return;
    }

    textoBuscaAtual = textoBusca;
    paginaAtual = 1;

    const tituloHero = document.querySelector(".hero-h1");
    if (tituloHero) {
        tituloHero.classList.remove("filtro");
        tituloHero.classList.add("searched");
        tituloHero.textContent = `Resultados para: "${textoBusca}"`;
    }
    if (historicoHero) {
        historicoHero.innerHTML = `Buscar por: `

        const tirarBusca = document.createElement("button");
        tirarBusca.classList.add("hero-button");
        tirarBusca.classList.add("searched");
        tirarBusca.innerHTML = `
                <p>${textoBusca}</p> <div class="hero-button quit">X</div>
        `;

        tirarBusca.addEventListener("click", () => {
            textoBuscaAtual = "";

            tituloHero.classList.remove("searched");
            tituloHero.textContent = `Catalogo de produtos`;

            categoriaSelecionada = "todos";

            filtros.forEach(filtro => filtro.checked = filtro.value === "todos");
            historicoHero.innerHTML = `Buscar por: <div class="hero-btns"></div>`
            
            atualizarHistorico();
            atualizarProdutos();
        });

        historicoHero.appendChild(tirarBusca);
    }

    categoriaSelecionada = "todos";

    filtros.forEach(filtro => {
        filtro.checked = false;
    });

    atualizarProdutos();
    guardarTextoBuscado(textoBusca);
}

if (abrirHamburguer) {
    abrirHamburguer.addEventListener('click', () => {
        menuHamburguer.style.display = 'flex';
        blurBg.style.display = 'flex';

        
        blurBg.classList.remove('reverseBlurAnimation');
        blurBg.classList.add('blurAnimation');
    });
}

if (fecharHamburguer) {
    fecharHamburguer.addEventListener('click', () => {
        toggleH.checked = false;

        blurBg.classList.remove('blurAnimation');
        blurBg.classList.add('reverseBlurAnimation');

        blurBg.addEventListener('animationend', () => {
            menuHamburguer.style.display = 'none';
            blurBg.style.display = 'none';

            blurBg.classList.remove('reverseBlurAnimation');
        }, {once: true})
    });
}

if (indicador) {
    indicador.style.left = `${linkSelecionado.offsetLeft}px`;
    indicador.style.width = `${linkSelecionado.offsetWidth}px`;
}

if (links) {
    links.forEach(link => {
        link.addEventListener('click', () => {
            links.forEach(link => {
                link.classList.remove('selecionada');
            });
            link.classList.add('selecionada');
            indicador.style.left = `${link.offsetLeft}px`;
            indicador.style.width = `${link.offsetWidth}px`;
        })
    });
}

// Atualiza os produtos conforme o filtro e a quantidade
function atualizarProdutos() {
    // 1. Filtra os produtos pela categoria e pesquisa
    const cardsFiltrados = cards.filter(card => {
        const categoriaCard = card.dataset.categoria;
        const nome = card.querySelector("a").textContent.toLowerCase();

        const correspondeCategoria =
            categoriaSelecionada === "todos" ||
            categoriaCard === categoriaSelecionada;

        const correspondePesquisa = nomeCorresponde(nome, textoBuscaAtual);

        return correspondeCategoria && correspondePesquisa;
    });

    // 2. Ordena os produtos alfabeticamente
    cardsFiltrados.sort((a, b) => {
        const nomeA = a.querySelector("a").textContent.toLowerCase();
        const nomeB = b.querySelector("a").textContent.toLowerCase();

        return ordemAtual === "asc"
            ? nomeA.localeCompare(nomeB)
            : nomeB.localeCompare(nomeA);
    });

    cardsFiltrados.forEach(card => {
    produtos.appendChild(card);
});

     // 3. Calcula a quantidade de páginas
    const totalPaginas = Math.ceil(
        cardsFiltrados.length / quantidadeExibida
    );

    // Impede que a página atual ultrapasse o limite
    if (totalPaginas <= 1) {
        paginaAtual = 1;
    }

    // 4. Descobre quais produtos pertencem à página atual
    const inicio = (paginaAtual - 1) * quantidadeExibida;
    const fim = inicio + quantidadeExibida;

    const cardsPagina = cardsFiltrados.slice(
        inicio,
        fim
    );    

    // 4. Esconde os produtos que não passaram pelos filtros
    cards.forEach(card => {
    card.classList.toggle("oculto", !cardsPagina.includes(card));
});

    // 6. Atualiza os botões de paginação
    atualizarPaginacao(totalPaginas);
}

function configurarCatalogo() {

    // Filtros de categoria
    filtros.forEach(filtro => {
        filtro.addEventListener("change", () => {
            main.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            categoriaSelecionada = filtro.value;
            paginaAtual = 1;

            textoBuscaAtual = "";

            campoDeBusca.forEach(campo => {
                campo.value = "";
            });

            const tituloHero = document.querySelector(".hero-h1");

            if (tituloHero) {
                tituloHero.classList.remove("searched");

                if (filtro.value === "todos") {
                    tituloHero.classList.remove("filtro");
                    tituloHero.textContent = "Catálogo de produtos";
                    historicoHero.innerHTML = `Buscar por: <div class="hero-btns"></div>`;
                    atualizarHistorico();
                } else {
                    tituloHero.classList.add("filtro");
                    tituloHero.textContent = filtro.parentElement.textContent.trim();
                    historicoHero.innerHTML = "";
                }
            }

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
            paginaAtual = 1;

            atualizarProdutos();
        });
    });

    // Ordenação alfabética
    ordemAlfabetica.forEach(ordem => {
        ordem.addEventListener("click", () => {

            ordemAlfabetica.forEach(botao => {
                botao.classList.remove("selecionada");
            });

            ordem.classList.add("selecionada");

            ordemAtual = ordem.value.trim();
            console.log("Ordem selecionada:", ordemAtual);
            paginaAtual = 1;

            atualizarProdutos();
        });
    });

    // Exibição inicial
    atualizarProdutos();
}

async function iniciarCatalogo() {
    if (!produtos) return;

    cards = await criarCards();

    configurarCatalogo();

    if (paginaProdutos && pesquisaInicial) {
        campoDeBusca.forEach(campo => {
            campo.value = pesquisaInicial;
        });

        buscarProduto(campoDeBusca[0]);
    }

    // Link de categoria do footer (ex.: produtos.html?categoria=lavanderia) já abre com o filtro marcado
    if (paginaProdutos && categoriaInicial && !pesquisaInicial) {
        const filtroInicial = Array.from(filtros).find(filtro => filtro.value === categoriaInicial);

        if (filtroInicial) {
            filtroInicial.checked = true;
            filtroInicial.dispatchEvent(new Event("change"));
        }
    }

    criarBotaoVoltarTopo();
}

// Seta para voltar ao começo, aparece quando a pessoa chega ao fim da lista de produtos
function criarBotaoVoltarTopo() {
    if (!paginaProdutos || !produtos) return;

    const botao = document.createElement("button");
    botao.className = "voltar-topo";
    botao.setAttribute("aria-label", "Voltar ao topo");
    botao.innerHTML = `<i class="fa-solid fa-arrow-up"></i>`;
    document.body.appendChild(botao);

    botao.addEventListener("click", () => {
        const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduzirMovimento ? "auto" : "smooth" });
    });

    let agendado = false;

    function atualizarBotao() {
        agendado = false;
        const fimDosProdutos = produtos.getBoundingClientRect().bottom;
        botao.classList.toggle("visivel", window.scrollY > 300 && fimDosProdutos < window.innerHeight + 80);
    }

    window.addEventListener("scroll", () => {
        if (!agendado) {
            agendado = true;
            requestAnimationFrame(atualizarBotao);
        }
    }, { passive: true });

    atualizarBotao();
}

iniciarCatalogo();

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

// Carrossel de produtos da página inicial
(function iniciarVitrine() {
    const vitrine = document.querySelector(".vitrine");
    if (!vitrine) return;

    const track = vitrine.querySelector(".vitrine-track");
    const slides = vitrine.querySelectorAll(".vitrine-slide");
    const thumbs = vitrine.querySelectorAll(".vitrine-thumb");
    const contador = vitrine.querySelector(".vitrine-contador strong");
    const viewport = vitrine.querySelector(".vitrine-viewport");
    let atual = 0;

    function irPara(indice) {
        atual = (indice + slides.length) % slides.length;

        track.style.transform = `translateX(-${atual * 100}%)`;

        slides.forEach((slide, i) => {
            slide.classList.toggle("ativo", i === atual);
            slide.inert = i !== atual;
        });

        thumbs.forEach((thumb, i) => {
            thumb.classList.toggle("ativo", i === atual);
        });

        contador.textContent = String(atual + 1).padStart(2, "0");
    }

    // O avanço automático acontece quando a barrinha da miniatura ativa termina de encher
    thumbs.forEach((thumb, i) => {
        thumb.addEventListener("click", () => irPara(i));
        thumb.querySelector(".vitrine-progresso").addEventListener("animationend", () => irPara(atual + 1));
    });

    vitrine.querySelector(".anterior").addEventListener("click", () => irPara(atual - 1));
    vitrine.querySelector(".proximo").addEventListener("click", () => irPara(atual + 1));

    vitrine.addEventListener("keydown", (evento) => {
        if (evento.key === "ArrowLeft") irPara(atual - 1);
        if (evento.key === "ArrowRight") irPara(atual + 1);
    });

    // Arrastar no celular
    let inicioX = null;

    viewport.addEventListener("pointerdown", (evento) => {
        inicioX = evento.clientX;
    });

    viewport.addEventListener("pointerup", (evento) => {
        if (inicioX === null) return;

        const distancia = evento.clientX - inicioX;
        inicioX = null;

        if (Math.abs(distancia) > 50) {
            irPara(distancia < 0 ? atual + 1 : atual - 1);
        }
    });

    irPara(0);
})();


// Fundo animado: camada independente, atrás de todo o conteúdo (página inicial e produtos)
(function criarFundoAnimado() {
    if (document.querySelector(".ambiente")) return;

    const ambiente = document.createElement("div");
    ambiente.className = "ambiente";
    ambiente.setAttribute("aria-hidden", "true");

    for (let i = 1; i <= 7; i++) {
        const mancha = document.createElement("div");
        mancha.className = `ambiente-mancha m${i}`;
        ambiente.appendChild(mancha);
    }

    const sorteio = (min, max) => min + Math.random() * (max - min);
    const celular = window.matchMedia("(max-width: 768px)").matches;

    // Como na referência: a luz se concentra na lateral esquerda e na parte de baixo
    function posicao() {
        const zona = Math.random();

        if (zona < 0.4) return [sorteio(-2, 24), sorteio(5, 95)];
        if (zona < 0.8) return [sorteio(5, 95), sorteio(68, 100)];
        return [sorteio(66, 96), sorteio(15, 70)];
    }

    function criarParticula(tipo, tamanhoMin, tamanhoMax, opacidade) {
        const particula = document.createElement("span");
        particula.className = `ambiente-particula ${tipo}`;

        const [x, y] = posicao();
        const variaveis = {
            "--x": `${x.toFixed(1)}%`,
            "--y": `${y.toFixed(1)}%`,
            "--tamanho": `${sorteio(tamanhoMin, tamanhoMax).toFixed(0)}px`,
            "--dx": `${sorteio(-40, 40).toFixed(0)}px`,
            "--dy": `${sorteio(-70, 20).toFixed(0)}px`,
            "--deriva": `${sorteio(30, 55).toFixed(1)}s`,
            "--brilho": `${sorteio(6, 13).toFixed(1)}s`,
            "--atraso": `${-sorteio(0, 50).toFixed(1)}s`,
            "--opacidade-min": (opacidade[0] * sorteio(.8, 1.2)).toFixed(2),
            "--opacidade-max": (opacidade[1] * sorteio(.8, 1.1)).toFixed(2)
        };

        for (const [nome, valor] of Object.entries(variaveis)) {
            particula.style.setProperty(nome, valor);
        }

        ambiente.appendChild(particula);
    }

    const bokeh = celular ? 8 : 16;
    const pontos = celular ? 8 : 16;

    for (let i = 0; i < bokeh; i++) criarParticula("bokeh", celular ? 14 : 18, celular ? 46 : 72, [.35, .8]);
    for (let i = 0; i < pontos; i++) criarParticula("ponto", 4, 9, [.3, .85]);

    document.body.prepend(ambiente);
})();

// Detalhes do produto: abre ao clicar em qualquer card (página inicial e produtos)
(function iniciarDetalhes() {
    const categorias = {
        cozinha: "Cozinha e utensílios",
        higiene: "Higiene pessoal e clínica",
        lavanderia: "Lavanderia",
        limpeza: "Limpeza Geral"
    };

    // Produtos usados direto na pele: não levam aviso de luvas nem de diluição
    const usoNaPele = ["Álcool Spray", "Apollo Esfoliante", "Brisa ED", "Brisa TC", "Foam Col", "Sepcol", "Shower Gel"];

    // Orientações gerais. A diluição e o modo de uso exatos são sempre os do rótulo de cada produto.
    function orientacoes(nome, descricao) {
        const texto = normalizarTexto(descricao);

        if (usoNaPele.includes(nome)) {
            const cuidados = [
                "Uso externo. Não ingerir.",
                "Evite contato com os olhos. Se acontecer, lave com bastante água.",
                "Se a pele ficar irritada, pare de usar e procure orientação médica.",
                "Mantenha fora do alcance de crianças e animais."
            ];

            if (nome === "Álcool Spray") cuidados.unshift("Inflamável: mantenha longe de fogo, faíscas e calor.");

            return {
                aviso: "Atenção: leia o rótulo antes de usar",
                uso: [
                    "Leia o rótulo antes de usar.",
                    "Aplique na pele a quantidade indicada no rótulo.",
                    "Siga o rótulo para saber se precisa enxaguar."
                ],
                cuidados
            };
        }

        const cuidados = [
            "Use luvas e óculos de proteção, em local ventilado.",
            "Nunca misture com outros produtos: pode soltar gases tóxicos.",
            "Não ingerir. Evite contato com a pele e os olhos.",
            "Se atingir a pele ou os olhos, lave com bastante água e procure um médico, levando o rótulo.",
            "Mantenha na embalagem original, fora do alcance de crianças e animais."
        ];

        if (/alcalino/.test(texto)) cuidados.unshift("Produto alcalino: pode irritar ou queimar a pele e os olhos.");
        if (/acido/.test(texto)) cuidados.unshift("Produto ácido: pode irritar ou queimar a pele e os olhos. Nunca misture com cloro.");
        if (/clor(o|ado)/.test(texto) && !/residuos de cloro/.test(texto)) {
            cuidados.unshift("Contém cloro: nunca misture com ácidos ou amoníaco. Pode manchar tecidos.");
        }

        return {
            aviso: "Perigo: produto químico de uso profissional",
            uso: [
                "Leia o rótulo antes de usar.",
                "Coloque as luvas e os óculos de proteção.",
                "Use a quantidade e a diluição indicadas no rótulo.",
                "Aplique somente no uso indicado para o produto e siga o rótulo para enxaguar."
            ],
            cuidados
        };
    }

    function preencherLista(lista, itens) {
        lista.replaceChildren(...itens.map(item => {
            const li = document.createElement("li");
            li.textContent = item;
            return li;
        }));
    }

    const janela = document.createElement("dialog");
    janela.className = "detalhe-produto";
    janela.setAttribute("aria-labelledby", "detalhe-nome");
    janela.innerHTML = `
        <button class="detalhe-fechar" aria-label="Fechar"><i class="fa-solid fa-xmark"></i></button>
        <div class="detalhe-conteudo">
            <div class="detalhe-foto"><img alt=""></div>
            <div class="detalhe-texto">
                <span class="detalhe-categoria"></span>
                <h2 id="detalhe-nome"></h2>
                <p class="detalhe-desc"></p>
                <h3>Como usar</h3>
                <ol class="detalhe-uso"></ol>
                <div class="detalhe-perigo">
                    <h3><i class="fa-solid fa-triangle-exclamation"></i> <span></span></h3>
                    <ul></ul>
                    <p>Em caso de intoxicação, ligue para o Disque-Intoxicação: <a href="tel:08007226001">0800 722 6001</a></p>
                </div>
                <a class="detalhe-comprar" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Adquira já</a>
            </div>
        </div>
    `;
    document.body.appendChild(janela);

    document.addEventListener("click", (evento) => {
        const card = evento.target.closest(".card");

        // O "Adquira já" do card continua indo direto para o WhatsApp
        if (!card || evento.target.closest(".card-button")) return;

        evento.preventDefault();

        const nome = card.querySelector(".produto-desc a").textContent;
        const foto = janela.querySelector("img");

        foto.src = card.querySelector(".card-img img").src;
        foto.alt = nome;
        janela.querySelector(".detalhe-categoria").textContent = categorias[card.dataset.categoria] || "";
        janela.querySelector("h2").textContent = nome;
        const descricao = card.querySelector(".produto-desc p").textContent;
        const { aviso, uso, cuidados } = orientacoes(nome, descricao);

        janela.querySelector(".detalhe-desc").textContent = descricao;
        janela.querySelector(".detalhe-perigo h3 span").textContent = aviso;
        preencherLista(janela.querySelector(".detalhe-uso"), uso);
        preencherLista(janela.querySelector(".detalhe-perigo ul"), cuidados);
        janela.querySelector(".detalhe-comprar").href = linkWhatsApp(nome);
        janela.showModal();
        janela.querySelector(".detalhe-conteudo").scrollTop = 0;
    });

    janela.querySelector(".detalhe-fechar").addEventListener("click", () => janela.close());

    // Clique fora da janela também fecha (o Esc já funciona sozinho)
    janela.addEventListener("click", (evento) => {
        if (evento.target === janela) janela.close();
    });
})();
