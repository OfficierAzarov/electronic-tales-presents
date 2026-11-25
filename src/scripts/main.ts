// ---- Apparition des blocs au scroll (remplace react-reveal) ----
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('revealed'));
}

// ---- Lien actif dans la nav selon la section visible ----
const navLinks = new Map(
  [...document.querySelectorAll<HTMLAnchorElement>('[data-section-link]')].map((a) => [a.dataset.sectionLink!, a]),
);
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const link = navLinks.get(entry.target.id);
      if (link) link.classList.toggle('active', entry.isIntersecting);
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
navLinks.forEach((_, id) => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

// ---- Le changement de langue garde la section courante ----
document.querySelectorAll<HTMLAnchorElement>('[data-keep-hash]').forEach((a) => {
  a.addEventListener('click', () => {
    a.href = a.pathname + location.hash;
  });
});

// ---- Concept : survoler un principe allume les outils correspondants ----
const toolItems = document.querySelectorAll<HTMLLIElement>('.toolbox li');
document.querySelectorAll<HTMLLIElement>('.principles li').forEach((li) => {
  const lights = (li.dataset.lights ?? '').split(',').map(Number);
  const on = () => toolItems.forEach((tool, i) => tool.classList.toggle('on', lights.includes(i)));
  const off = () => toolItems.forEach((tool) => tool.classList.remove('on'));
  li.addEventListener('mouseenter', on);
  li.addEventListener('focus', on);
  li.addEventListener('mouseleave', off);
  li.addEventListener('blur', off);
});

// ---- Formulaire d'inscription (Mailchimp via /api/subscribe) ----
const form = document.querySelector<HTMLFormElement>('form.subscribe');
if (form) {
  const messages = JSON.parse(form.dataset.messages ?? '{}') as Record<string, string>;
  const notification = form.querySelector<HTMLParagraphElement>('.notification')!;
  const button = form.querySelector<HTMLButtonElement>('button')!;

  const show = (key: string) => {
    notification.textContent = messages[key] ?? messages.server_error;
    notification.className = `notification ${key === 'success' || key === 'already_member' ? 'success' : 'failure'}`;
    notification.hidden = false;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = new FormData(form).get('email');
    button.disabled = true;
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const { status } = (await res.json()) as { status: string };
      show(status);
      if (status === 'success' || status === 'already_member') form.querySelector('input')!.value = '';
    } catch {
      show('server_error');
    } finally {
      button.disabled = false;
    }
  });
}
