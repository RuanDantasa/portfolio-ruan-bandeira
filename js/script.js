// Seleciona o formulário pelo ID
const formulario = document.getElementById('meu-formulario');

// Adiciona um "escutador" para o evento de envio (submit)
formulario.addEventListener('submit', function(event) {
    // Impede que a página recarregue ao clicar no botão
    event.preventDefault();

    // Captura os valores digitados nos campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // 1. Validação: Verifica se algum campo está vazio
    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos antes de enviar.');
        return; // Para a execução da função aqui
    }

    // 2. Validação: Verifica o formato do e-mail usando uma Expressão Regular simples
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        alert('Por favor, insira um e-mail em um formato válido (exemplo: usuario@dominio.com).');
        return;
    }

    // 3. Simulação de envio: Exibe alerta de sucesso
    alert('Mensagem enviada com sucesso!');

    // 4. Limpa os campos do formulário
    formulario.reset();
});