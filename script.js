// Controle do menu responsivo para telas menores
const botaoMenu = document.getElementById('botaoMenu');
const linksMenu = document.getElementById('linksMenu');

botaoMenu.addEventListener('click', () => {
    linksMenu.classList.toggle('aberto');
});

// Alternância entre tema claro e tema escuro usando JavaScript
const botaoTema = document.getElementById('botaoTema');

botaoTema.addEventListener('click', () => {
    document.body.classList.toggle('tema-escuro');
    const temaEscuroAtivo = document.body.classList.contains('tema-escuro');
    botaoTema.textContent = temaEscuroAtivo ? 'Tema claro' : 'Tema escuro';
});

// Validação do formulário de contato e simulação de envio
const formulario = document.getElementById('formContato');
const mensagemRetorno = document.getElementById('mensagemRetorno');

function emailValido(email) {
    // Expressão regular simples para validar o formato básico de e-mail
    const padrao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return padrao.test(email);
}

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    mensagemRetorno.className = 'mensagem-retorno';

    if (!nome || !email || !mensagem) {
        mensagemRetorno.textContent = 'Preencha todos os campos antes de enviar.';
        mensagemRetorno.classList.add('erro');
        return;
    }

    if (!emailValido(email)) {
        mensagemRetorno.textContent = 'Digite um e-mail válido. Exemplo: usuario@dominio.com';
        mensagemRetorno.classList.add('erro');
        return;
    }

    // Simulação do envio: limpa os campos e exibe confirmação ao usuário
    formulario.reset();
    mensagemRetorno.textContent = 'Mensagem enviada com sucesso!';
    mensagemRetorno.classList.add('sucesso');
    alert('Mensagem enviada com sucesso!');
});
