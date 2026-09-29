const CalculadoraCientifica = {

  /**
   * Soma dois números.
   * @param {number} a - Primeiro número.
   * @param {number} b - Segundo número.
   * @returns {number} Resultado da soma.
   */
  somar(a, b) {
    return a + b;
  },

  /**
   * Subtrai o segundo número do primeiro.
   * @param {number} a - Primeiro número.
   * @param {number} b - Segundo número.
   * @returns {number} Resultado da subtração.
   */
  subtrair(a, b) {
    return a - b;
  },

  /**
   * Multiplica dois números.
   * @param {number} a - Primeiro número.
   * @param {number} b - Segundo número.
   * @returns {number} Resultado da multiplicação.
   */
  multiplicar(a, b) {
    return a * b;
  },

  /**
   * Divide o primeiro número pelo segundo.
   * @param {number} a - Dividendo.
   * @param {number} b - Divisor.
   * @returns {number} Resultado da divisão.
   * @throws {Error} Quando o divisor é zero.
   */
  dividir(a, b) {
    if (b === 0) {
      throw new Error("Divisão por zero não é permitida.");
    }
    return a / b;
  },

  /**
   * Calcula uma potência.
   * @param {number} base - Valor da base.
   * @param {number} expoente - Valor do expoente.
   * @returns {number} Resultado da potência.
   */
  potencia(base, expoente) {
    return Math.pow(base, expoente);
  },

  /**
   * Calcula a raiz quadrada de um número.
   * @param {number} a - Número não negativo.
   * @returns {number} Raiz quadrada do número informado.
   * @throws {Error} Quando o número é negativo.
   */
  raizQuadrada(a) {
    if (a < 0) {
      throw new Error("Não é possível calcular raiz quadrada de número negativo.");
    }
    return Math.sqrt(a);
  },

  /**
   * Calcula o fatorial de um número inteiro não negativo.
   * @param {number} n - Número inteiro não negativo.
   * @returns {number} Resultado do fatorial.
   * @throws {Error} Quando o valor não é um inteiro não negativo.
   */
  fatorial(n) {
    // O fatorial é definido aqui apenas para inteiros não negativos.
    if (n < 0 || !Number.isInteger(n)) {
      throw new Error("Fatorial requer um número inteiro não negativo.");
    }

    // Chamada recursiva: n! = n × (n - 1)!.
    return n <= 1 ? 1 : n * this.fatorial(n - 1);
  },

  /**
   * Calcula o seno de um ângulo informado em graus.
   * @param {number} graus - Ângulo em graus.
   * @returns {number} Seno do ângulo.
   */
  seno(graus) {
    // Math.sin() utiliza radianos, por isso o ângulo é convertido antes do cálculo.
    return Math.sin(this._paraRadianos(graus));
  },

  /**
   * Calcula o cosseno de um ângulo informado em graus.
   * @param {number} graus - Ângulo em graus.
   * @returns {number} Cosseno do ângulo.
   */
  cosseno(graus) {
    // Math.cos() utiliza radianos, por isso o ângulo é convertido antes do cálculo.
    return Math.cos(this._paraRadianos(graus));
  },

  /**
   * Calcula a tangente de um ângulo informado em graus.
   * @param {number} graus - Ângulo em graus.
   * @returns {number} Tangente do ângulo.
   */
  tangente(graus) {
    // Math.tan() utiliza radianos, por isso o ângulo é convertido antes do cálculo.
    return Math.tan(this._paraRadianos(graus));
  },

  /**
   * Calcula o logaritmo de um número em uma determinada base.
   * @param {number} a - Número do qual será calculado o logaritmo.
   * @param {number} [base=10] - Base do logaritmo.
   * @returns {number} Resultado do logaritmo.
   * @throws {Error} Quando o número informado é menor ou igual a zero.
   */
  logaritmo(a, base = 10) {
    // O logaritmo real exige argumento maior que zero.
    if (a <= 0) {
      throw new Error("Logaritmo requer um número maior que zero.");
    }
    return Math.log(a) / Math.log(base);
  },

  /**
   * Calcula o logaritmo natural de um número.
   * @param {number} a - Número maior que zero.
   * @returns {number} Resultado do logaritmo natural.
   * @throws {Error} Quando o número informado é menor ou igual a zero.
   */
  logaritmoNatural(a) {
    // O logaritmo natural real exige argumento maior que zero.
    if (a <= 0) {
      throw new Error("Logaritmo natural requer um número maior que zero.");
    }
    return Math.log(a);
  },

  /**
   * Calcula uma porcentagem de um valor.
   * @param {number} valor - Valor utilizado no cálculo.
   * @param {number} percentual - Percentual a ser calculado.
   * @returns {number} Resultado da porcentagem.
   */
  porcentagem(valor, percentual) {
    return (valor * percentual) / 100;
  },

  /**
   * Converte um ângulo de graus para radianos.
   * Essa conversão é utilizada pelas funções trigonométricas.
   * @param {number} graus - Ângulo em graus.
   * @returns {number} Ângulo convertido para radianos.
   */
  _paraRadianos(graus) {
    return (graus * Math.PI) / 180;
  },
};

/**
 * Obtém e valida o valor numérico de um campo da interface.
 * @param {string} id - ID do elemento de entrada.
 * @returns {number} Valor numérico informado.
 * @throws {Error} Quando o campo está vazio ou não contém um número válido.
 */
function num(id) {
  const input = document.getElementById(id);
  const valor = Number(input.value);

  if (input.value.trim() === "" || Number.isNaN(valor)) {
    throw new Error("Informe um valor numérico válido.");
  }

  return valor;
}

/**
 * Formata um resultado numérico para exibição na interface.
 * @param {*} valor - Valor que será formatado.
 * @returns {string} Valor formatado para apresentação.
 */
function formatarResultado(valor) {
  if (typeof valor !== "number") return String(valor);
  if (!Number.isFinite(valor)) return String(valor);

  return Number.isInteger(valor)
    ? valor.toLocaleString("pt-BR")
    : valor.toLocaleString("pt-BR", {
        maximumFractionDigits: 12
      });
}

/**
 * Executa uma operação da calculadora e atualiza o resultado na interface.
 * Também captura e exibe erros gerados durante a operação.
 * @param {Function} funcao - Função contendo a operação que será executada.
 * @returns {void}
 */
function executar(funcao) {
  const resultado = document.getElementById("resultado");
  const alerta = document.getElementById("alerta");

  try {
    const valor = funcao();

    resultado.textContent = formatarResultado(valor);
    alerta.classList.add("d-none");
    alerta.textContent = "";

  } catch (erro) {
    resultado.textContent = "Erro";
    alerta.textContent = erro.message;
    alerta.classList.remove("d-none");
  }
}

/**
 * Limpa os campos de entrada, o resultado e as mensagens de erro.
 * A base do logaritmo é restaurada para o valor padrão 10.
 * @returns {void}
 */
function limpar() {
  document.querySelectorAll("input").forEach(input => input.value = "");

  document.getElementById("baseLog").value = "10";
  document.getElementById("resultado").textContent = "—";
  document.getElementById("alerta").classList.add("d-none");
  document.getElementById("alerta").textContent = "";
}