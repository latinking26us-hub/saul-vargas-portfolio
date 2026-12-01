'use strict';
(() => {
  const panel = document.querySelector('#guide-panel');
  const go = document.querySelector('#duel-start');
  const result = document.querySelector('#duel-result');
  const racers = {codex: document.querySelector('[data-racer="codex"]'), claude: document.querySelector('[data-racer="claude"]')};
  const replies = {codex: document.querySelector('#codex-reply'), claude: document.querySelector('#claude-reply')};
  const choices = [...document.querySelectorAll('[data-challenge]')];
  let challenge = 'web';
  let timers = [];
  let running = false;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const copy = {
    es: {
      ready: ['Tengo los dedos en el teclado. 😎','Yo ya estoy pensando en el plan. ☕'],
      thinking: ['¡Voy, voy!','Un momentito…'],
      start: '¡A ver quién gana!', again: 'Revancha', busy: 'Preparando la respuesta…',
      waiting: 'Saúl pone la idea. Ellos ponen el entusiasmo.',
      first: name => `¡${name} se adelantó!`,
      end: name => `¡${name} llegó primero! Pero Saúl gana con los dos. 🤝`,
      answers: {
        web: ['¡Estructura lista! Hasta el botón hace clic. 😎','Yo traje los textos. ¡Ese degradado se queda! ✨'],
        automation: ['¡La tarea repetitiva ya tiene un plan! ⚙️','Y yo anoté qué revisar antes de activarla. 🧐'],
        idea: ['¡Hagamos un prototipo y lo probamos! 🛠️','Y que resuelva algo de verdad. Equipo, ¿sí? 🤝']
      }
    },
    en: {
      ready: ['Fingers on the keyboard. 😎','Already thinking about the plan. ☕'],
      thinking: ['On it, on it!','Just a moment…'],
      start: 'Let’s see who wins!', again: 'Rematch', busy: 'Preparing a reply…',
      waiting: 'Saúl brings the idea. They bring the enthusiasm.',
      first: name => `${name} got there first!`,
      end: name => `${name} finished first! But Saúl wins with both. 🤝`,
      answers: {
        web: ['Structure ready! Even the button clicks. 😎','I brought the copy. That gradient stays! ✨'],
        automation: ['That repetitive task has a plan now! ⚙️','And I listed what to check before switching it on. 🧐'],
        idea: ['Let’s build a prototype and try it! 🛠️','And solve something real. Team effort, right? 🤝']
      }
    }
  };
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'es';
  function cancel() { timers.forEach(clearTimeout); timers = []; running = false; }
  function reset() {
    cancel();
    const text = copy[lang()];
    for (const [index, name] of ['codex','claude'].entries()) {
      racers[name].classList.remove('thinking','winner');
      replies[name].textContent = text.ready[index];
    }
    go.disabled = false;
    go.textContent = text.start;
    result.textContent = text.waiting;
    choices.forEach(button => {button.disabled = false; button.setAttribute('aria-pressed', String(button.dataset.challenge === challenge));});
  }
  choices.forEach(button => button.addEventListener('click', () => {
    if (running) return;
    challenge = button.dataset.challenge;
    reset();
  }));
  go.addEventListener('click', () => {
    if (running || panel.hidden) return;
    reset();
    running = true;
    go.disabled = true;
    choices.forEach(button => { button.disabled = true; });
    const text = copy[lang()];
    const winner = Math.random() < .5 ? 'codex' : 'claude';
    const loser = winner === 'codex' ? 'claude' : 'codex';
    const name = winner === 'codex' ? 'Codex' : 'Claude';
    go.textContent = text.busy;
    result.textContent = '';
    ['codex','claude'].forEach((racer,index) => {
      racers[racer].classList.add('thinking');
      replies[racer].textContent = text.thinking[index];
    });
    function answer(racer) {
      racers[racer].classList.remove('thinking');
      replies[racer].textContent = text.answers[challenge][racer === 'codex' ? 0 : 1];
    }
    function first() {
      answer(winner);
      racers[winner].classList.add('winner');
      result.textContent = text.first(name);
    }
    function finish() {
      answer(loser);
      result.textContent = text.end(name);
      running = false;
      go.disabled = false;
      go.textContent = text.again;
      choices.forEach(button => {button.disabled = false;});
      timers = [];
    }
    if (motion.matches) { first(); finish(); }
    else { timers = [setTimeout(first,1100),setTimeout(finish,2200)]; }
  });
  window.addEventListener('portfolio:language',reset);
  window.addEventListener('portfolio:guideclose',reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
  window.addEventListener('pagehide',cancel);
  reset();
})();
