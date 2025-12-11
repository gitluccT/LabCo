function validarLogin() {
    const email = document.getElementById('email')
    const password = document.getElementById('password')

    //acessar lista do LS
    let lista = window.localStorage.getItem('usuarios')
    let logado = false

    //fazer o parse da lista
    lista = JSON.parse(lista)

    //verificar se o user esta na lista
    //e tbm se a senha confere
    for (let i = 0; i < lista.length;) {
        const usuario = lista[i]
        const emailLista = usuario.email
        const passwordLista = usuario.password

        if (emailLista == email.value) {
            //compara senhas
            if (passwordLista == password.value){
                alert('sucesso!')
                logado == true
                break
                
                
            }else{
                logado = false
            }


        }else{
            logado = false
        }

    }

    //mostra a msng de nn logado
    if(logado == false){
        alert('login invalido')
    }else {
        //vai para home de admin
        window.location.href = '../../pages/homeAdmin.html'
    }

}