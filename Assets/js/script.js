document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    const closeMenu = () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    };
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }

  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Give the gallery client-ready preview links, even when JavaScript runs from a subfolder.
  const projectPreviews = {
    asostech: 'https://asostechy.vercel.app/',
    'form-field': 'projects/form-field.html',
    northline: 'projects/northline.html'
  };
  document.querySelectorAll('.project-tile').forEach(tile => {
    if (tile.classList.contains('project-aso')) tile.href = projectPreviews.asostech;
    if (tile.classList.contains('project-form')) tile.href = projectPreviews['form-field'];
  });
  document.querySelectorAll('.concept[id]').forEach(concept => {
    const target = projectPreviews[concept.id];
    const info = concept.querySelector('.concept-info');
    if (!target || !info || info.querySelector('.project-view-link')) return;
    const link = document.createElement('a');
    link.className = 'project-view-link';
    link.href = target;
    link.textContent = concept.id === 'asostech' ? 'Visit ASOSTECH website ↗' : 'Open the client preview ↗';
    if (target.startsWith('https://')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    info.append(link);
  });

  const form = document.querySelector('#contact-form');
  if (!form) return;
  const error = form.querySelector('.form-error');
  form.addEventListener('submit', event => {
    event.preventDefault();
    error.textContent = '';
    if (!form.reportValidity()) {
      error.textContent = 'Please complete the required fields and check the email address.';
      return;
    }
    const data = new FormData(form);
    const email = String(data.get('email') || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      error.textContent = 'Please enter a valid email address.';
      form.elements.email.focus();
      return;
    }
    const fields = [
      ['Name', data.get('name')],
      ['Email', email],
      ['Business', data.get('business') || 'Not provided'],
      ['Service', data.get('service')],
      ['Budget', data.get('budget') || 'Not provided'],
      ['Project details', data.get('description')]
    ];
    const body = fields.map(([label, value]) => `${label}:\n${String(value).trim()}`).join('\n\n');
    const subject = `Website project enquiry — ${String(data.get('name')).trim()}`;
    window.location.href = `mailto:shogstech@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
