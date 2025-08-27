const contador = document.getElementById("contador")
const botao = document.getElementById("botao")
const botaoReset = document.getElementById("resetar")

let cliques = 0

botao.addEventListener("click", () => {
    cliques++
    contador.textContent = cliques
})

botaoReset.addEventListener("click", () => {
    cliques = 0
    contador.textContent = cliques
})