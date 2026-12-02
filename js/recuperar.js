// Recuperar senha (simulação): confere no storage se existe uma conta com o e-mail digitado.

const formRecuperar = document.querySelector('.auth-form')
const campoEmail = document.getElementById('recuperar-email')

formRecuperar.addEventListener('submit', function (evento) {
    evento.preventDefault()
    let email = campoEmail.value.trim().toLowerCase()
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || []

    let existe = usuarios.some(function (u) {
        return u.email === email
    })

    if (!existe) {
        alert('Não encontramos uma conta com esse e-mail.')
        return
    }

    alert('Enviamos um link de recuperação para ' + email + '.')
    window.location.href = 'entrar.html'
})
