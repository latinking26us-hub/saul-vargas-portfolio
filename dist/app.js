'use strict';
(() => {
  let language = 'es';
  let activeFilter = 'all';
  const cards = [...document.querySelectorAll('[data-category]')];
  const labels = {es: {count: 'proyectos visibles', title: 'Saúl Vargas — IA aplicada, automatización y proyectos', description: 'Saúl Vargas: proyectos de IA aplicada, automatización y herramientas bilingües desarrolladas con Codex y Claude. Doral · Miami.'}, en: {count: 'projects shown', title: 'Saúl Vargas — Applied AI, automation & projects', description: 'Saúl Vargas: applied AI projects, automation and bilingual tools developed with Codex and Claude. Doral · Miami.'}};
  function countProjects() {
    document.querySelector('#filter-status').textContent = `${cards.filter(card => !card.hidden).length} ${labels[language].count}`;
  }
  function setLanguage(next) {
    language = next === 'en' ? 'en' : 'es';
    document.documentElement.lang = language;
    document.title = labels[language].title;
    document.querySelector('meta[name="description"]').content = labels[language].description;
    document.querySelectorAll('[data-lang-button]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.langButton === language)));
    document.querySelectorAll('option[data-es]').forEach(option => { option.textContent = option.dataset[language]; });
    document.querySelector('#contact-status').textContent = '';
    countProjects();
    window.dispatchEvent(new Event('portfolio:language'));
    try { localStorage.setItem('saul-portfolio-lang', language); } catch (_) { /* Storage is optional. */ }
  }
  document.querySelectorAll('[data-lang-button]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.langButton)));
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    cards.forEach(card => { card.hidden = activeFilter !== 'all' && card.dataset.category !== activeFilter; });
    document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    countProjects();
  }));
  const guideToggle = document.querySelector('#guide-toggle');
  const guidePanel = document.querySelector('#guide-panel');
  function closeGuide() { guidePanel.hidden = true; guideToggle.setAttribute('aria-expanded','false'); window.dispatchEvent(new Event('portfolio:guideclose')); }
  guideToggle.addEventListener('click', () => {
    if (!guidePanel.hidden) { closeGuide(); return; }
    guidePanel.hidden = false;
    guideToggle.setAttribute('aria-expanded', 'true');
  });
  document.querySelector('#guide-close').addEventListener('click', () => { closeGuide(); guideToggle.focus(); });
  guidePanel.querySelectorAll('a').forEach(link => link.addEventListener('click', closeGuide));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !guidePanel.hidden) { closeGuide(); guideToggle.focus(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.guide')) closeGuide(); });
  document.querySelector('#contact-form').addEventListener('submit', event => {
    event.preventDefault();
    const brief = document.querySelector('#brief');
    if (!brief.value.trim()) { brief.setCustomValidity(language === 'es' ? 'Cuéntame brevemente tu idea.' : 'Briefly describe your idea.'); brief.reportValidity(); return; }
    brief.setCustomValidity('');
    const topic = document.querySelector('#topic').selectedOptions[0].textContent;
    const subject = `${language === 'es' ? 'Consulta' : 'Inquiry'}: ${topic}`;
    const body = `${language === 'es' ? 'Hola Saúl,' : 'Hi Saúl,'}\n\n${brief.value.trim()}\n\n${language === 'es' ? 'Interés' : 'Interest'}: ${topic}`;
    window.location.href = `mailto:info@saulvargas.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.querySelector('#contact-status').textContent = language === 'es' ? 'Mensaje preparado. Si no se abre tu correo, escribe directamente a info@saulvargas.net. Aún no se ha enviado ningún mensaje.' : 'Message prepared. If your email app does not open, write directly to info@saulvargas.net. No message has been sent yet.';
  });
  document.querySelector('#brief').addEventListener('input', event => event.target.setCustomValidity(''));
  let initial = 'es';
  try { initial = localStorage.getItem('saul-portfolio-lang') || (navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'); } catch (_) { /* Keep Spanish fallback. */ }
  setLanguage(initial);
})();
