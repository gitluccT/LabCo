const password = document.getElementById('password')
const confirmaPassword = document.getElementById('confirma-password')

function cadastrarUsuario() {
    const nome = document.getElementById('nome')
    const email = document.getElementById('email')
    

    if (password.value == confirmaPassword.value) {

        //Cadastrar no localStorage
        //Verifica se a lista existe no local storage

        let lista = window.localStorage.getItem('usuarios')

        if (lista == undefined) {
            //nao existe a lista, ent cria e add o usuario
            lista = []

            //add o usuario na lista
            let usuario = {
                'nome': nome.value,
                'email': email.value,
                'password': password.value
            }

            lista.push(usuario) 

            window.localStorage.setItem('usuarios', JSON.stringify(lista))
            alert('Usuario encontrado')
            
        }else{
            //adicionar novos usuarios
            //primeiro buscar a lista no LS
            let listaE = window.localStorage.getItem('usuarios')
            listaE = JSON.parse(listaE)

            let usuarioAdd = {
                'nome': nome.value,
                'email': email.value,
                'password': password.value
                
            }
            
            //add na lista
            listaE.push(usuarioAdd)
            //salvar no LS
            window.localStorage.setItem('usuarios', JSON.stringify(listaE))
            alert('usuario cadastrado')
            
            //limpar os dados do formulario
            nome.value = ''
            email.value = ''
            password.value = ''
            confirmaPassword.value = ''
            
        }

    }else {
        alert('Senha Invalida')
        password.value = ''
        confirmaPassword.value = ''
    }

    

}

function toggleSenha(){
    const exibirSenha = document.getElementById('exibir-senha')
    if (exibirSenha.checked == true){
        password.type = 'text'
        confirmaPassword.type = 'text'
        //mostrar senhas
    }else{

        password.type = 'password'
        confirmaPassword.type = 'password'
        //esconder as senhas
    }

}