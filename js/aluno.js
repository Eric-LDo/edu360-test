// Área do aluno: só entra quem está logado. Mostra o nome, os cursos matriculados
// e o bloco "Minha conta" (editar e excluir = Update e Delete do CRUD).

let sessao = JSON.parse(localStorage.getItem('login')) || JSON.parse(sessionStorage.getItem('login'))
if (sessao === null) {
    window.location.href = "entrar.html"
}

let usuarios = JSON.parse(localStorage.getItem('usuarios')) || []
let usuario = usuarios.find(function (u) {
    return sessao && u.email === sessao.email
})

// Salva o usuário no array de usuários e na sessão (no mesmo storage em que ela está)
function salvarUsuario(emailAntigo) {
    let posicao = usuarios.findIndex(function (u) {
        return u.email === emailAntigo
    })
    usuarios[posicao] = usuario
    localStorage.setItem('usuarios', JSON.stringify(usuarios))
    if (localStorage.getItem('login') !== null) {
        localStorage.setItem('login', JSON.stringify(usuario))
    } else {
        sessionStorage.setItem('login', JSON.stringify(usuario))
    }
}

function sair() {
    localStorage.removeItem('login')
    sessionStorage.removeItem('login')
    window.location.href = "entrar.html"
}

function mostrarNome() {
    document.querySelector('.boas-vindas h1').textContent = 'Olá, ' + usuario.nome
    document.querySelector('.usuario-nome').textContent = usuario.nome
    let partes = usuario.nome.split(' ')
    document.querySelector('.avatar').textContent = (partes[0][0] + partes[partes.length - 1][0]).toUpperCase()
}

// Cursos em que o aluno se matriculou (a matrícula é feita na página de cursos)
function mostrarMeusCursos() {
    let cursos = usuario.cursos || []
    let lista = document.getElementById('meus-cursos')
    lista.innerHTML = ''

    cursos.forEach(function (curso) {
        lista.innerHTML += '<a href="#" class="card-curso">' +
            '<img class="card-imagem" src="' + curso.imagem + '" alt="Curso ' + curso.titulo + '">' +
            '<div class="card-corpo">' +
            '<span class="categoria">' + curso.categoria + '</span>' +
            '<h3>' + curso.titulo + '</h3>' +
            '</div></a>'
    })

    document.querySelector('.vazio').style.display = cursos.length > 0 ? 'none' : 'block'
    document.getElementById('total-cursos').textContent = cursos.length + ' Cursos'
}

// Se a conta não existe mais (foi excluída), encerra a sessão
if (sessao !== null && usuario === undefined) {
    sair()
}

if (usuario) {
    mostrarNome()
    mostrarMeusCursos()

    document.querySelector('.sair').addEventListener('click', function (evento) {
        evento.preventDefault()
        sair()
    })

    // ---------- Minha conta: o formulário já vem preenchido com o que está no storage ----------
    const formConta = document.getElementById('form-conta')
    const contaNome = document.getElementById('conta-nome')
    const contaEmail = document.getElementById('conta-email')
    const contaTelefone = document.getElementById('conta-telefone')

    contaNome.value = usuario.nome
    contaEmail.value = usuario.email
    contaTelefone.value = usuario.telefone

    // Editar (Update)
    formConta.addEventListener('submit', function (evento) {
        evento.preventDefault()
        let nome = contaNome.value.trim()
        let email = contaEmail.value.trim().toLowerCase()
        let telefone = contaTelefone.value.replace(/\D/g, '')

        let error = []
        if (nome.split(' ').length < 2) error.push('Digite seu nome completo.')
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error.push('E-mail inválido.')
        if (telefone.length < 10 || telefone.length > 11) error.push('Telefone inválido.')

        // o e-mail novo não pode ser de outra pessoa
        let emailDeOutro = usuarios.some(function (u) {
            return u.email === email && u.email !== usuario.email
        })
        if (emailDeOutro) error.push('Esse e-mail já é usado por outra conta.')

        if (error.length > 0) {
            alert(error.join('\n'))
            return
        }

        let emailAntigo = usuario.email
        usuario.nome = nome
        usuario.email = email
        usuario.telefone = telefone
        salvarUsuario(emailAntigo)
        mostrarNome()
        alert('Dados atualizados!')
    })

    // Excluir (Delete)
    document.getElementById('excluir-conta').addEventListener('click', function () {
        if (!confirm('Tem certeza que deseja excluir sua conta? Isso não pode ser desfeito.')) return

        usuarios = usuarios.filter(function (u) {
            return u.email !== usuario.email
        })
        localStorage.setItem('usuarios', JSON.stringify(usuarios))
        localStorage.removeItem('emailLembrado')
        alert('Conta excluída.')
        sair()
    })
}
