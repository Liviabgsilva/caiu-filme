
document.addEventListener('DOMContentLoaded', () => {
  fetch('URL_DA_SUA_API')
    .then(response => response.json())
    .then(data => {
      const cards = document.querySelectorAll('.card');
      data.forEach((filme, i) => {
        if (cards[i]) {
          cards[i].querySelector('img').src = filme.imagem;
          cards[i].querySelector('h2').textContent = filme.titulo;
          cards[i].querySelector('p').textContent = filme.descricao;
        }
      });
    });
});

console.log("Naruto");
