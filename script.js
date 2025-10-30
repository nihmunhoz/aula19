const elemento = document.getElementById('quadrado');
const som = document.getElementById('meuSom');

// Adiciona a classe que inicia a animação CSS
elemento.addEventListener('click', () => {
  elemento.classList.add('animar');
  som.play(); // Toca o áudio
});