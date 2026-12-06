// Lê o nome do animal enviado pelo link da página animais.html
const parametros = new URLSearchParams(window.location.search);
const animal = parametros.get("animal");
const campoAnimal = document.getElementById("animalEscolhido");
const avisoAnimal = document.getElementById("avisoAnimal");
const formulario = document.getElementById("formAdocao");

if (animal && animal.trim() !== "") {
    campoAnimal.value = animal.trim();
} else {
    campoAnimal.value = "Nenhum animal selecionado";
    avisoAnimal.textContent = "Volte à página de animais e escolha um para continuar.";
}

// Aplica a máscara do CPF enquanto a pessoa digita
const campoCpf = document.getElementById("cpf");
campoCpf.addEventListener("input", function () {
    let numeros = campoCpf.value.replace(/\D/g, "").slice(0, 11);
    numeros = numeros.replace(/(\d{3})(\d)/, "$1.$2");
    numeros = numeros.replace(/(\d{3})(\d)/, "$1.$2");
    numeros = numeros.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    campoCpf.value = numeros;
});

// Formata o telefone durante o preenchimento
const campoTelefone = document.getElementById("telefone");
campoTelefone.addEventListener("input", function () {
    let numeros = campoTelefone.value.replace(/\D/g, "").slice(0, 11);

    if (numeros.length > 10) {
        numeros = numeros.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    } else if (numeros.length > 6) {
        numeros = numeros.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else if (numeros.length > 2) {
        numeros = numeros.replace(/(\d{2})(\d+)/, "($1) $2");
    }

    campoTelefone.value = numeros;
});

// Confere apenas se o CPF foi digitado no formato esperado (11 números).
// Não verifica os dígitos verificadores nem consulta se o CPF existe.
function cpfValido(cpf) {
    const numeros = cpf.replace(/\D/g, "");
    return numeros.length === 11;
}

// Mostra uma mensagem abaixo do campo que precisa de correção
function mostrarErro(campo, mensagem) {
    const grupo = campo.closest(".campo-adocao");
    grupo.classList.add("campo-invalido");
    grupo.querySelector(".mensagem-campo").textContent = mensagem;
}

function limparErro(campo) {
    const grupo = campo.closest(".campo-adocao");
    grupo.classList.remove("campo-invalido");
    grupo.querySelector(".mensagem-campo").textContent = "";
}

// Limpa a mensagem de erro quando o usuário corrige o campo
formulario.querySelectorAll("input").forEach(function (campo) {
    campo.addEventListener("input", function () {
        limparErro(campo);
    });
    campo.addEventListener("change", function () {
        limparErro(campo);
    });
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let formularioValido = true;
    const nome = document.getElementById("nomeCompleto");
    const dataNascimento = document.getElementById("dataNascimento");
    const email = document.getElementById("email");

    // Verifica os campos obrigatórios
    [nome, campoCpf, dataNascimento, email, campoTelefone].forEach(function (campo) {
        limparErro(campo);
        if (campo.value.trim() === "") {
            mostrarErro(campo, "Este campo é obrigatório.");
            formularioValido = false;
        }
    });

    if (!animal || animal.trim() === "") {
        formularioValido = false;
        avisoAnimal.textContent = "Selecione um animal antes de preencher o formulário.";
    }

    if (nome.value.trim() !== "" && nome.value.trim().split(/\s+/).length < 2) {
        mostrarErro(nome, "Digite seu nome e sobrenome.");
        formularioValido = false;
    }

    if (campoCpf.value.trim() !== "" && !cpfValido(campoCpf.value)) {
        mostrarErro(campoCpf, "Digite os 11 números do CPF.");
        formularioValido = false;
    }

    if (email.value.trim() !== "" && !email.validity.valid) {
        mostrarErro(email, "Digite um e-mail válido.");
        formularioValido = false;
    }

    if (campoTelefone.value.trim() !== "" && campoTelefone.value.replace(/\D/g, "").length < 10) {
        mostrarErro(campoTelefone, "Digite um telefone válido com DDD.");
        formularioValido = false;
    }

    if (dataNascimento.value !== "") {
        const dataEscolhida = new Date(dataNascimento.value + "T00:00:00");
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        if (dataEscolhida > hoje) {
            mostrarErro(dataNascimento, "A data de nascimento não pode ser futura.");
            formularioValido = false;
        }
    }

    if (!formularioValido) {
        const primeiroErro = formulario.querySelector(".campo-invalido input");
        if (primeiroErro) primeiroErro.focus();
        return;
    }

    // Demonstração: não envia nem armazena os dados preenchidos
    alert("Solicitação preenchida com sucesso! Obrigado pelo interesse em adotar o(a) " + animal + ".");
    formulario.reset();
    campoAnimal.value = animal;
});
