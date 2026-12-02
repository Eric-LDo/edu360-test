// Página de cursos: lista vinda do array, busca, filtros, ordenação e matrícula.

const cursos = [
    { id: 1, titulo: 'Como sair das dívidas', descricao: 'Aprenda a sair das dívidas com estratégias práticas de organização financeira.', categoria: 'Educação financeira', nivel: 'Iniciante', horas: 5, nota: 5.0, alunos: 1840, imagem: 'imagens/como-sair-das-dividas.webp' },
    { id: 2, titulo: 'Orçamento pessoal', descricao: 'Monte um orçamento simples e descubra para onde vai o seu dinheiro.', categoria: 'Educação financeira', nivel: 'Iniciante', horas: 2, nota: 4.7, alunos: 960, imagem: 'imagens/como-sair-das-dividas.webp' },
    { id: 3, titulo: 'Primeiros investimentos', descricao: 'Reserva de emergência, renda fixa e como comparar opções.', categoria: 'Educação financeira', nivel: 'Intermediário', horas: 8, nota: 4.8, alunos: 1210, imagem: 'imagens/como-sair-das-dividas.webp' },
    { id: 4, titulo: 'Lógica de programação', descricao: 'Algoritmos, variáveis, condições e laços para começar na tecnologia.', categoria: 'Tecnologia', nivel: 'Iniciante', horas: 6, nota: 4.9, alunos: 2310, imagem: 'imagens/jornada-tecnologia.png' },
    { id: 5, titulo: 'Desenvolvimento web', descricao: 'HTML, CSS e JavaScript na prática, do primeiro site até um projeto com login.', categoria: 'Tecnologia', nivel: 'Avançado', horas: 24, nota: 4.6, alunos: 1530, imagem: 'imagens/jornada-tecnologia.png' }
]

const lista = document.querySelector('.conteudo .lista-cursos')
const campoBusca = document.querySelector('.busca')
const selectOrdem = document.querySelector('.ordenar select')
const textoResultado = document.querySelector('.ordenar span')
const filtros = document.querySelectorAll('.filtros input[type="checkbox"]')

// Valores marcados de um grupo de filtro (categoria, nivel ou duracao)
function marcados(grupo) {
    let valores = []
    filtros.forEach(function (input) {
        if (input.name === grupo && input.checked) valores.push(input.value)
    })
    return valores
}

function dentroDaDuracao(horas, faixa) {
    if (faixa === '0-2') return horas <= 2
    if (faixa === '3-10') return horas >= 3 && horas <= 10
    return horas > 10
}

function mostrarCursos() {
    let busca = campoBusca.value.trim().toLowerCase()
    let categorias = marcados('categoria')
    let niveis = marcados('nivel')
    let duracoes = marcados('duracao')

    // Busca + filtros (dentro do mesmo grupo vale "ou"; entre grupos vale "e")
    let resultado = cursos.filter(function (curso) {
        let passaBusca = curso.titulo.toLowerCase().includes(busca)
        let passaCategoria = categorias.length === 0 || categorias.includes(curso.categoria)
        let passaNivel = niveis.length === 0 || niveis.includes(curso.nivel)
        let passaDuracao = duracoes.length === 0 || duracoes.some(function (faixa) {
            return dentroDaDuracao(curso.horas, faixa)
        })
        return passaBusca && passaCategoria && passaNivel && passaDuracao
    })

    // Ordenação
    let ordem = selectOrdem.value
    resultado.sort(function (a, b) {
        if (ordem === 'Mais populares') return b.alunos - a.alunos
        if (ordem === 'Mais avaliados') return b.nota - a.nota
        if (ordem === 'Mais antigos') return a.id - b.id
        return b.id - a.id // Mais recentes
    })

    textoResultado.textContent = resultado.length + (resultado.length === 1 ? ' resultado' : ' resultados')

    if (resultado.length === 0) {
        lista.innerHTML = '<p>Nenhum curso encontrado.</p>'
        return
    }

    lista.innerHTML = ''
    resultado.forEach(function (curso) {
        lista.innerHTML += '<a href="#" class="card-curso" data-id="' + curso.id + '">' +
            '<img class="card-imagem" src="' + curso.imagem + '" alt="Curso ' + curso.titulo + '">' +
            '<div class="card-corpo">' +
            '<div class="card-info"><span class="categoria">' + curso.categoria + '</span>' +
            '<span class="nota"><span class="estrela">★</span> ' + curso.nota.toFixed(1) + '</span></div>' +
            '<h3>' + curso.titulo + '</h3>' +
            '<p>' + curso.descricao + '</p>' +
            '<div class="card-rodape">' +
            '<span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> ' + curso.horas + ' horas</span>' +
            '<span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 20v-4M10 20v-8M15 20V8M20 20V4"/></svg> ' + curso.nivel + '</span>' +
            '</div>' +
            '</div></a>'
    })
}

// Matrícula: clicar no card matricula quem está logado
lista.addEventListener('click', function (evento) {
    let card = evento.target.closest('.card-curso')
    if (!card) return
    evento.preventDefault()

    let sessao = JSON.parse(localStorage.getItem('login')) || JSON.parse(sessionStorage.getItem('login'))
    if (sessao === null) {
        alert('Entre na sua conta para se matricular.')
        window.location.href = 'entrar.html'
        return
    }

    let curso = cursos.find(function (c) {
        return c.id === Number(card.dataset.id)
    })
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || []
    let usuario = usuarios.find(function (u) {
        return u.email === sessao.email
    })
    if (!usuario) return

    usuario.cursos = usuario.cursos || []
    let jaMatriculado = usuario.cursos.some(function (c) {
        return c.id === curso.id
    })
    if (jaMatriculado) {
        alert('Você já está matriculado neste curso.')
        return
    }

    usuario.cursos.push({ id: curso.id, titulo: curso.titulo, categoria: curso.categoria, imagem: curso.imagem })
    localStorage.setItem('usuarios', JSON.stringify(usuarios))
    if (localStorage.getItem('login') !== null) {
        localStorage.setItem('login', JSON.stringify(usuario))
    } else {
        sessionStorage.setItem('login', JSON.stringify(usuario))
    }
    alert('Matrícula feita! O curso aparece na sua área do aluno.')
})

campoBusca.addEventListener('input', mostrarCursos)
selectOrdem.addEventListener('change', mostrarCursos)
filtros.forEach(function (input) {
    input.addEventListener('change', mostrarCursos)
})

mostrarCursos()
