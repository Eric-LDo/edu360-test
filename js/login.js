const form = document.getElementById('login-form')
const campoEmail = document.getElementById('login-email')
const campoSenha = document.getElementById('login-senha')

form.addEventListener("submit", function (e){
    e.preventDefault()
    let email = campoEmail.value.trim().lowerCase();
    let senha = campoSenha.value.replace()
    let usuarios = localStorage.getItem(usuarios)
})