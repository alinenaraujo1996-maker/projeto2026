const fades = document.querySelectorAll('.section-reveal');
const reveal = () => {
  const trigger = window.innerHeight * 0.88;
  fades.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) el.classList.add('visible');
  });
};
window.addEventListener('scroll', reveal);
window.addEventListener('load', () => {
  reveal();
  const cardList = document.querySelectorAll('.service-card');
  cardList.forEach((card, i) => {
    card.style.transitionDelay = `${i * 70}ms`;
    card.classList.add('visible');
  });
});
