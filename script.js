
// Mostra uma mensagem no console
console.log("Portfólio carregado com sucesso!");

// Seleciona todos os links do menu
const links = document.querySelectorAll("nav a");

// Percorre os links
links.forEach(function(link) {

    // Detecta quando alguém clica
    link.addEventListener("click", function() {
        console.log("Navegação: " + link.textContent);
    });

});

