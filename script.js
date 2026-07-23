// ===============================
// ELEMENTOS DO FORMULÁRIO
// ===============================

const formulario = document.getElementById("formulario");

const cpf = document.getElementById("cpf");

const telefone = document.getElementById("telefone");

const idade = document.getElementById("idade");

const mensagem = document.getElementById("mensagem");


// ===============================
// CPF - APENAS NÚMEROS
// ===============================

cpf.addEventListener("input", function(){

    this.value = this.value
        .replace(/\D/g,"")
        .slice(0,11);

});


// ===============================
// TELEFONE - APENAS NÚMEROS
// ===============================

telefone.addEventListener("input", function(){

    this.value = this.value
        .replace(/\D/g,"")
        .slice(0,11);

});


// ===============================
// IDADE - APENAS NÚMEROS
// ===============================

idade.addEventListener("input", function(){

    if(this.value < 0){

        this.value = "";

    }


    if(this.value > 120){

        this.value = 120;

    }

});


// ===============================
// ENVIO DO FORMULÁRIO
// ===============================


formulario.addEventListener("submit", function(event){


    event.preventDefault();


    const nome = document.getElementById("nome").value;

    const cpfValor = cpf.value;


    // valida CPF

    if(cpfValor.length !== 11){

        mensagem.style.color = "red";

        mensagem.innerHTML =
        "❌ CPF deve possuir 11 números";


        return;

    }



    // valida telefone

    if(telefone.value.length !== 11){


        mensagem.style.color = "red";

        mensagem.innerHTML =
        "❌ Telefone deve possuir 11 números";


        return;

    }



    // mensagem de sucesso


    mensagem.style.color = "#16a34a";


    mensagem.innerHTML =
    `✅ Cadastro de <strong>${nome}</strong> realizado com sucesso!`;



    // limpa formulário depois de 2 segundos


    setTimeout(()=>{


        formulario.reset();


        mensagem.innerHTML="";


    },3000);


});