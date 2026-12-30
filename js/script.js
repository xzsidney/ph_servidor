// =================================
// CARROSSEL DE BANNERS
// =================================

// 1. Selecionando os elementos HTML

const slidesContainer = document.querySelector ('.banners-slides');

const slides = document.querySelectorAll ('.slide');

const botaoAnterior = document.querySelector ('.seta-anterior');

const botaoSeguinte = document.querySelector ('.seta-seguinte');

const indicadores = document.querySelectorAll ('.indicador');


// 2. Criando uma para controlar o carrossel

let indiceAtual = 0;


// 3. Função para atualizar o carrossel

function atualizarCarrossel () {

    slidesContainer.style.transform = `translateX(-${indiceAtual * 100}%)`;

    // Atualizando os indicadores

    indicadores.forEach((indicador, indice) => {
        indicador.classList.toggle(`ativo`, indice === indiceAtual);
    }); 
}


// 4. Evento do botão seguinte

botaoSeguinte.addEventListener(`click`, () => {

    indiceAtual++;

    if (indiceAtual >= slides.length) {

        indiceAtual = 0;

    }

    atualizarCarrossel();

})




// 5. Evento do botão anterior

botaoAnterior.addEventListener(`click`, () => {

    indiceAtual--;

    if (indiceAtual < 0) {

        indiceAtual = slides.length - 1; 

    }

    atualizarCarrossel();

});


// 6. Evento dos Indicadores

indicadores.forEach((indicador, indice) => {

    indicador.addEventListener(`click`, () => {

        indiceAtual = indice;

        atualizarCarrossel();

    });

});

