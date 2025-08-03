document.addEventListener('DOMContentLoaded', () => {
  // Inicialização do Swiper 3D
  const swiper = new Swiper('.swiper', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    loop: true,
    slidesPerView: 'auto',
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 250,
      modifier: 2,
      slideShadows: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  });

  // Filtro de produtos por categoria
  const botoesFiltro = document.querySelectorAll('.filtro-btn');
  const cardsProdutos = document.querySelectorAll('.card');

  botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
      // Remove a classe 'ativo' de todos os botões
      botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
      // Adiciona 'ativo' no botão clicado
      botao.classList.add('ativo');

      const filtro = botao.getAttribute('data-filtro');

      cardsProdutos.forEach(card => {
        if (filtro === 'todos') {
          card.classList.remove('escondido');
        } else {
          if (card.classList.contains(filtro)) {
            card.classList.remove('escondido');
          } else {
            card.classList.add('escondido');
          }
        }
      });
    });
  });

  // Slide automático para os radios (se estiver usando aquele carrossel com radio buttons)
  const radios = document.querySelectorAll('.slides input[type="radio"]');
  let current = 0;

  function slideAuto() {
    if (radios.length === 0) return;
    radios[current].checked = false;
    current = (current + 1) % radios.length;
    radios[current].checked = true;
  }

  setInterval(slideAuto, 4000); // troca a cada 4 segundos
});

// Redireciona para a página do produto com base no ID
function verProduto(id) {
  window.location.href = `produtos.html?id=${id}`;
}
