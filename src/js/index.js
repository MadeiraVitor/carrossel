const sliders = document.querySelectorAll('.slider')
const botaoVoltar = document.querySelector('.botao-anterior')
const botaoAvancar = document.querySelector('.botao-proximo')

let indiceAtual = 0
const totalDeSliders = sliders.length

function atualizarBotoes(){
    if(indiceAtual === 0){
        botaoVoltar.classList.add('opacidade')
    }else {
        botaoVoltar.classList.remove('opacidade')
    }

    if(indiceAtual === totalDeSliders - 1){
        botaoAvancar.classList.add('opacidade')
    }else {
        botaoAvancar.classList.remove('opacidade')
    }
}

function atualizarSliders() {
    sliders.forEach((slider, indice) => {
        slider.classList.toggle('ativo', indice === indiceAtual)
    })

    atualizarBotoes()
}

botaoAvancar.addEventListener('click', () => {
    if(indiceAtual < totalDeSliders - 1) {
        indiceAtual++
        atualizarSliders()
    }
})

botaoVoltar.addEventListener('click', () => {
    if(indiceAtual > 0) {
        indiceAtual--
        atualizarSliders()
    }
})

atualizarSliders()