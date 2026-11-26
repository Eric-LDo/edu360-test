const form = document.getElementById('form-cadastro')
const campoNome = document.getElementById('cadastro-nome')
const campoEmail = document.getElementById('cadastro-email')
const campoTelefone = document.getElementById('cadastro-telefone')
const campoSenha = document.getElementById('cadastro-senha')
const campoConfirmar = document.getElementById('cadastro-confirmar')
const campoTermo = document.querySelector('input[name="termos"]')

form.addEventListener("submit",function (evento){
    evento.preventDefault();
    let nome = campoNome.value.trim();
    let email = campoEmail.value.trim().toLowerCase();
    let telefone = campoTelefone.value.replace(/\D/g, '');
    let senha = campoSenha.value;
    let confirmar = campoConfirmar.value;

    let error = []

    if (nome.split(' ').length < 2) error.push('Digite seu nome completo.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error.push('E-mail inválido.');
    if (telefone.length < 10 || telefone.length > 11) error.push('telefone inválido')
    if (senha.length < 8) error.push('A senha precisa ter pelomenos 8 caracteres.')
    if (senha !== confirmar) error.push('As senhas não conferem.')
    if (!campoTermo.checked) error.push('Você precisa aceitar os termos.')
    if (error.length > 0){
        alert(error.join('\n'))
        return
    }
    let usuarios = JSON.parse(localStorage.getItem('usuarios'))||[]
    let jaExiste = usuarios.some(function(u){
        return u.email === email;
    })
    if (jaExiste){
        alert('Esse e-mail já está cadastrado.')
        return
    }
    usuarios.push({
        nome: nome,
        email: email,
        telefone: telefone,
        senha: senha,
        novidades: form.querySelector('input[name="novidades"]').checked,
        criadoEm: new Date().toISOString()
    });

    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    alert('Conta criada com sucesso!')
    window.location.href = "entrar.html"

    
    
})