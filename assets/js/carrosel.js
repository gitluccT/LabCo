let imagens = [
    '../imagens/carrosel-laranja.png', // índice 0
    '../imagens/carrosel-limao.png',  // índice 1
    '../imagens/carrosel-uva.png',    // índice 2
];

let indiceAtualListaImagens = 0;
let totalImagens = imagens.length;
let autoPlayTimer; // Variável para guardar o nosso timer

// --- 1. FUNÇÃO DE EXIBIR A IMAGEM ---
// (Esta função continua igual)
function exibirImagem() {
    let slideImagem = document.getElementsByClassName('img-slide')[0];
    slideImagem.src = imagens[indiceAtualListaImagens];
}

// --- 2. FUNÇÃO PARA AVANÇAR ---
// (Esta função continua igual)
function avancarImagem() {
    indiceAtualListaImagens += 1;
    if (indiceAtualListaImagens >= totalImagens) {
        indiceAtualListaImagens = 0; // Volta para o início
    }
    exibirImagem();
}

// --- 3. FUNÇÃO PARA RETROCEDER ---
// (Esta função continua igual)
function retrocederImagem() {
    indiceAtualListaImagens -= 1;
    if (indiceAtualListaImagens < 0) {
        indiceAtualListaImagens = totalImagens - 1; // Vai para o fim
    }
    exibirImagem();
}

// ===============================================
// --- NOVAS FUNÇÕES PARA O AUTOPLAY ---
// ===============================================

// Esta é a nova função que o botão "próximo" no HTML vai chamar
function cliqueAvancar() {
    avancarImagem(); // Chama a função de avançar
    resetAutoPlay(); // E reinicia o timer
}

// Esta é a nova função que o botão "anterior" no HTML vai chamar
function cliqueRetroceder() {
    retrocederImagem(); // Chama a função de retroceder
    resetAutoPlay(); // E reinicia o timer
}

// Função que inicia e reinicia o timer
function resetAutoPlay() {
    // Para qualquer timer que já exista
    clearInterval(autoPlayTimer); 
    
    // Inicia um novo timer que chama a função 'avancarImagem'
    autoPlayTimer = setInterval(() => {
        avancarImagem();
    }, 3000); // Mude aqui o tempo (3000ms = 3 segundos)
}

// --- INICIALIZAÇÃO DO CARROSSEL ---
// Assim que a página carregar:
exibirImagem(); // Mostra a primeira imagem
resetAutoPlay(); // Inicia o autoplay pela primeira vez