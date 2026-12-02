const form = document.getElementById('login-form')
const campoEmail = document.getElementById('login-email')
const campoSenha = document.getElementById('login-senha')
const campoLembrar = document.getElementById('lembrar')
if(localStorage.getItem('login') !== null||  sessionStorage.getItem('login') !== null){
    window.location.href = "aluno.html"
}



form.addEventListener("submit", function (e){
    e.preventDefault()
    let email = campoEmail.value.trim().toLowerCase();
    let senha = campoSenha.value
    let usuarios = JSON.parse(localStorage.getItem('usuarios'))
    let user
    if(localStorage.getItem('usuarios')  !== null){
        usuarios.forEach( e => {
            if(e.email === email ){
                if (e.senha === senha) {
                    user = e
                    if(campoLembrar.checked){
                        localStorage.setItem('login', JSON.stringify(e))
                        sessionStorage.removeItem('login')  
                        localStorage.setItem('emailLembrado', email)
                    }else{
                        sessionStorage.setItem('login', JSON.stringify(e))
                        localStorage.removeItem('login')
                        localStorage.removeItem('emailLembrado')
                        
                    }
                    window.location.href = "aluno.html"
                    return
                }
                
            }
        });
        if(user === undefined){
            alert("Email ou senha incorreto")
            return
        }
    }else{
        alert("Email ou senha incorreto")
        return
    }
})

let emailLembrado = localStorage.getItem('emailLembrado')
if (emailLembrado) {
    campoEmail.value = emailLembrado
    campoLembrar.checked = true
}