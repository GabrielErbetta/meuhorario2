// Sem JavaScript, cada miniatura continua sendo um link para a imagem.
const links = [...document.querySelectorAll('.gallery a')];
const lightbox = document.querySelector('#lightbox');
const imagem = lightbox.querySelector('img');
const legenda = lightbox.querySelector('.controls p');
let atual = 0;

function mostrar(indice) {
  atual = (indice + links.length) % links.length;
  const texto = links[atual].textContent;

  imagem.src = links[atual].href;
  imagem.alt = texto;
  legenda.textContent = `${texto} (${atual + 1}/${links.length})`;
  imagem.parentElement.scrollTop = 0;
}

imagem.addEventListener('load', () => {
  imagem.classList.toggle('tall', imagem.naturalHeight > imagem.naturalWidth);
});

links.forEach((link, indice) => {
  link.addEventListener('click', (evento) => {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    mostrar(indice);
    lightbox.showModal();
  });
});

lightbox.addEventListener('click', (evento) => {
  const botao = evento.target.closest('button');
  if (botao?.dataset.step) mostrar(atual + Number(botao.dataset.step));
  else if (botao || evento.target === lightbox) lightbox.close();
});

lightbox.addEventListener('keydown', (evento) => {
  if (evento.key === 'ArrowLeft') mostrar(atual - 1);
  if (evento.key === 'ArrowRight') mostrar(atual + 1);
});
