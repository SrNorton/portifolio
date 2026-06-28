const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formMessage.textContent = 'Preencha todos os campos antes de enviar.';
      formMessage.style.color = '#dc2626';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = 'Informe um email válido.';
      formMessage.style.color = '#dc2626';
      return;
    }

    formMessage.textContent = 'Mensagem enviada com sucesso!';
    formMessage.style.color = '#16a34a';
    form.reset();
  });
}
