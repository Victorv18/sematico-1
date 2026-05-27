// ===== Exemplo 1 - Captura de texto =====
 
const inputNome = document.getElementById('campoNome');
const botaoEnviar = document.getElementById('botaoEnviar');
const resultado = document.getElementById('resultado');
 
function processarClique() {
    const nomeDigitado = inputNome.value;
    resultado.innerText =
        `Olá, ${nomeDigitado}! Bem-vindo ao JS.`;
}
 
botaoEnviar.addEventListener('click', processarClique);
 