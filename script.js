/* faixa do topo */
const aviso = document.querySelector(".aviso");
const fecharAviso = document.querySelector(".fechar-aviso");

if (fecharAviso) {
    fecharAviso.addEventListener("click", () => {
        aviso.remove();
    });
}

/* salva o nome e vai pra tela do usuario */
const entrar = (usuario) => {
    localStorage.setItem("nomeUsuario", usuario);
    window.location.href = "usuario.html";
};

/* login */
const formLogin = document.querySelector(".form-login");

if (formLogin) {
    const erro = document.querySelector(".erro");

    formLogin.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const usuario = document.querySelector("#usuario").value.trim();
        const senha = document.querySelector("#senha").value;

        if (usuario === "" || senha === "") {
            erro.textContent = "Preencha o usuário e a senha.";
            return;
        }

        if (senha.length < 4) {
            erro.textContent = "A senha precisa ter pelo menos 4 caracteres.";
            return;
        }

        entrar(usuario);
    });
}

/* registro */
const formRegister = document.querySelector(".form-register");

if (formRegister) {
    const erro = document.querySelector(".erro");

    formRegister.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const usuario = document.querySelector("#usuario").value.trim();
        const email = document.querySelector("#email").value.trim();
        const senha = document.querySelector("#senha").value;
        const confirmar = document.querySelector("#confirmar").value;

        if (usuario === "" || email === "" || senha === "") {
            erro.textContent = "Preencha todos os campos.";
            return;
        }

        if (!email.includes("@")) {
            erro.textContent = "Digite um e-mail válido.";
            return;
        }

        if (senha.length < 4) {
            erro.textContent = "A senha precisa ter pelo menos 4 caracteres.";
            return;
        }

        if (senha !== confirmar) {
            erro.textContent = "As senhas não são iguais.";
            return;
        }

        entrar(usuario);
    });
}

/* pagina do usuario */
const nomesUsuario = document.querySelectorAll(".nome-usuario");

if (nomesUsuario.length > 0) {
    const nomeSalvo = localStorage.getItem("nomeUsuario");

    if (nomeSalvo === null) {
        window.location.href = "login.html";
    } else {
        nomesUsuario.forEach((nome) => {
            nome.textContent = nomeSalvo.toUpperCase();
        });
    }

    document.querySelector(".sair").addEventListener("click", () => {
        localStorage.removeItem("nomeUsuario");
    });
}
