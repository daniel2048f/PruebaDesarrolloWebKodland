const burger = document.querySelector('.header__burger');
const navigation = document.querySelector('.header__nav');
const navLinks = document.querySelectorAll('.header__link');
const buyButtons = document.querySelectorAll('[data-buy]');
const toast = document.querySelector('.toast');

const closeMenu = () => {
  burger.classList.remove('header__burger--active');
  navigation.classList.remove('header__nav--open');
  burger.setAttribute('aria-expanded', 'false');
  burger.setAttribute('aria-label', 'Открыть меню');
  document.body.style.overflow = '';
};

burger.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('header__nav--open');

  burger.classList.toggle('header__burger--active', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
  burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});

let toastTimer;

buyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const productName = button.dataset.buy;

    toast.textContent = `${productName}: добавлено в корзину`;
    toast.classList.add('toast--visible');

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('toast--visible');
    }, 2200);
  });
});
