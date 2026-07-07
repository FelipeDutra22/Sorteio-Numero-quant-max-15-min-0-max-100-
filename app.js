function sortear() {
        let quantidade = parseInt(document.getElementById('quantidade').value);
        let de = parseInt(document.getElementById('de').value);
        let ate = parseInt(document.getElementById('ate').value);

    let sorteados = [];
    let numeros;

    if (ate <=  100) {
        if (quantidade <= 15) {
            for (let i = 0; i < quantidade; i++) {
                numeros = obterNumerosAleatorios(de, ate);

                while (sorteados.includes(numeros)) {
                    numeros = obterNumerosAleatorios(de, ate);
                }

                sorteados.push(numeros);
            }
        } else {
            alert('A quantidade máxima de números sorteados é 15.');
        }
    } else {
        alert('O número máximo permitido é 100.');
    }
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = ` <label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`;
    alterarStatusBotao();
}

function obterNumerosAleatorios(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotao() {
    let botao = document.getElementById('btn-reiniciar');
    if (botao.classList.contains('container__botao-desabilitado')) {
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }
}

function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    alterarStatusBotao();
}