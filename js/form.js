
//class contato

class contato {
    constructor(nome, sobrenome, email, cpf, telefone, contato, aceitouTermos, aceitouNewsLetter) {
        this.nome = nome
        this.sobrenome = sobrenome
        this.email = email
        this.cpf = cpf
        this.telefone = telefone
        this.contato = contato
        this.aceitouTermos = aceitouTermos
        this.aceitouNewsLetter = aceitouNewsLetter
    }
}

function validarEnvio() {
    const termosCheckbox = document.getElementById('termosCheckbox')
    const enviarBtn = document.getElementById('enviarBtn')
    enviarBtn.disabled = !termosCheckbox.checked
}

function Post(form) {

    const termosCheckbox = document.getElementById('termosCheckbox')
    const newsLetterCheckbox = document.getElementById('newslettersCheckbox')

    if (!termosCheckbox.checked) {
        alert("Por favor, aceite os termos e condições para enviar o formulário.")
        return;
    }

    let data = new contato(form.elements.namedItem("nome").value,
        form.elements.namedItem("sobrenome").value,
        form.elements.namedItem("email").value,
        form.elements.namedItem("cpf").value,
        form.elements.namedItem("telefone").value,
        form.elements.namedItem("contato").value, termosCheckbox.checked,
        newsLetterCheckbox.checked)
    console.table(data)
    Enviar()

    termosCheckbox.checked = false
    newsLetterCheckbox.checked = false
    validarEnvio()

}

function Enviar() {

    var nome = document.getElementById("nomeid");

    if (nome.value != "") {
        alert('Obrigado sr(a) ' + nome.value + ' os seus dados foram encaminhados com sucesso');
    }

}

document.addEventListener('DOMContentLoaded', function() {
    validarEnvio()
})