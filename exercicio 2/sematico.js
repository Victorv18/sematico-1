// ===== Exemplo 2 - Soma =====
 
const input1 = document.getElementById('num1');
const input2 = document.getElementById('num2');
const botaoSomar = document.getElementById('botaoSomar');
const resultadoSoma = document.getElementById('resultadoSoma');
 
botaoSomar.addEventListener('click', () => {
 
    // Conversão de texto para número
    const valor1 = Number(input1.value);
    const valor2 = Number(input2.value);
 
    const soma = valor1 + valor2;
 
    resultadoSoma.innerText =
        `Resultado: ${soma}`;
});
 