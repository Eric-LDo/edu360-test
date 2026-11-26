// Botão de olho dos campos de senha: mostra/oculta o que foi digitado
document.querySelectorAll('.botao-olho').forEach(function (botao) {
  botao.addEventListener('click', function () {
    var campo = botao.closest('.caixa-campo').querySelector('input');
    var mostrar = campo.type === 'password';

    campo.type = mostrar ? 'text' : 'password';
    botao.setAttribute('aria-pressed', mostrar);
    botao.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
  });
});
