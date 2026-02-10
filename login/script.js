


function usuario(){
    let nome = document.getElementById("name").value
    let email = document.getElementById("email").value
    let senha = document.getElementById("senha").value
    let msg = document.getElementById("msg")

    if(nome === "" || email === "" || senha === "" ){
        msg.innerText = "Por favor preencha todos os campos!!"
    }else{
        msg.innerText = "Login feito com sucesso!"
    }
}

function cadastroUser(){
    let usuario = document.getElementById("name").value
    let Email = document.getElementById("email").value
    let Senha = document.getElementById("senha").value
    let confirmarSenha = document.getElementById("confirmarSenha").value
    let txt = document.getElementById("txt")

        if(usuario !== "" && Email !== "" && Senha !== ""){
            txt.innerText = "Cadastro Realizado com Sucesso"
        }
        if(usuario === "" || Email === "" || Senha === "" || confirmarSenha === ""){
             txt.innerText = "Por favor preencha todos os campos!!" 
         }
        if(Senha !== confirmarSenha){
             txt.innerText = "digite a mesa Senha" 
        }else{
             txt.inner = "senha confirmada com sucesso"
        }
     
}