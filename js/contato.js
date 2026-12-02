// Contato: guarda o rascunho enquanto a pessoa digita e salva as mensagens enviadas no storage.

const formContato = document.querySelector('.form-contato')
const campoNome = document.getElementById('nome')
const campoEmail = document.getElementById('email')
const campoAssunto = document.getElementById('assunto')
const campoMensagem = document.getElementById('mensagem')

// Rascunho: o que já foi digitado volta se a página recarregar
let rascunho = JSON.parse(localStorage.getItem('rascunhoContato')) || {}
campoNome.value = rascunho.nome || ''
campoEmail.value = rascunho.email || ''
campoAssunto.value = rascunho.assunto || campoAssunto.value
campoMensagem.value = rascunho.mensagem || ''

// Quem está logado já tem nome e e-mail preenchidos
let sessao = JSON.parse(localStorage.getItem('login')) || JSON.parse(sessionStorage.getItem('login'))
if (sessao !== null) {
    if (campoNome.value === '') campoNome.value = sessao.nome
    if (campoEmail.value === '') campoEmail.value = sessao.email
}

formContato.addEventListener('input', function () {
    localStorage.setItem('rascunhoContato', JSON.stringify({
        nome: campoNome.value,
        email: campoEmail.value,
        assunto: campoAssunto.value,
        mensagem: campoMensagem.value
    }))
})

formContato.addEventListener('submit', function (evento) {
    evento.preventDefault()

    let mensagens = JSON.parse(localStorage.getItem('mensagens')) || []
    mensagens.push({
        nome: campoNome.value.trim(),
        email: campoEmail.value.trim().toLowerCase(),
        assunto: campoAssunto.value,
        mensagem: campoMensagem.value.trim(),
        enviadaEm: new Date().toISOString()
    })
    localStorage.setItem('mensagens', JSON.stringify(mensagens))
    localStorage.removeItem('rascunhoContato')

    alert('Mensagem enviada! Respondemos em até 2 dias úteis.')
    formContato.reset()
})
