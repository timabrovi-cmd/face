const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const themeBtn = document.getElementById('themeBtn');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (burger && nav) {
  burger.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

if (themeBtn) {
  const savedTheme = localStorage.getItem('face-theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  }

  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('face-theme', next);
    themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Пожалуйста, заполните все поля.';
      return;
    }

    formStatus.textContent = `Спасибо, ${name}! Сообщение отправлено (демо). Автор сайта: Султанов Амин Залимханович.`;
    contactForm.reset();
  });
}