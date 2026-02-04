document.addEventListener("DOMContentLoaded", function () {

    emailjs.init("8wf-Kcn1L1aAH9VhX");

    const form = document.getElementById("formOrcamento");
    const status = document.getElementById("status");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        status.innerHTML = "Enviando...";
        status.style.color = "blue";

        const dados = {
            nome: document.getElementById("nome").value,
            email: document.getElementById("email").value,
            telefone: document.getElementById("telefone").value,
            mensagem: document.getElementById("mensagem").value
        };

        emailjs.send("service_5jluqlz","template_a88yba9", dados)
            .then(() => {
                status.innerHTML = "Solicitação enviada com sucesso!";
                status.style.color = "green";

                form.reset();

                setTimeout(() => {
                    status.innerHTML = "";
                }, 4000);
            })
            .catch((erro) => {
                console.log("Erro:", erro);

                status.innerHTML = "Erro ao enviar. Tente novamente.";
                status.style.color = "red";
            });
    });

});
