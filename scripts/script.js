function mostrarDadosForm(event) {
    event.preventDefault();

    let nome = document.getElementById("ipNome").value;
    let email = document.getElementById("ipEmail").value;
    let telefone = document.getElementById("ipTelefone").value;
    let dataContato = document.getElementById("ipData").value;

    let partes = dataContato.split("-");
    let data = new Date(partes[0], partes[1] - 1, partes[2]);
    let dataFormatada = data.toLocaleDateString("pt-BR");

    let assunto = document.getElementById("slAssunto");
    let assuntoSelecionado = assunto.options[assunto.selectedIndex].text;

    let preferencia = document.querySelector("input[name='preferencia']:checked").value;
    let mensagem = document.getElementById("taMensagem").value;
    let retorno = document.getElementById("cbRetorno").checked ? "Sim" : "Nao";

    document.getElementById("resposta").innerText = "Ola, " + nome + ", confira os dados informados:";
    document.getElementById("pNome").innerText = "Nome: " + nome;
    document.getElementById("pEmail").innerText = "Email: " + email;
    document.getElementById("pTelefone").innerText = "Telefone: " + telefone;
    document.getElementById("pData").innerText = "Data para contato: " + dataFormatada;
    document.getElementById("pAssunto").innerText = "Assunto: " + assuntoSelecionado;
    document.getElementById("pPreferencia").innerText = "Preferencia de contato: " + preferencia;
    document.getElementById("pMensagem").innerText = "Mensagem: " + mensagem;
    document.getElementById("pRetorno").innerText = "Deseja receber retorno: " + retorno;
}

document.getElementById("formulario").addEventListener("reset", function () {
    document.getElementById("resposta").innerText = "";
    document.getElementById("pNome").innerText = "";
    document.getElementById("pEmail").innerText = "";
    document.getElementById("pTelefone").innerText = "";
    document.getElementById("pData").innerText = "";
    document.getElementById("pAssunto").innerText = "";
    document.getElementById("pPreferencia").innerText = "";
    document.getElementById("pMensagem").innerText = "";
    document.getElementById("pRetorno").innerText = "";
});
