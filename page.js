{
  const hero = document.querySelector('.hero');
  const next = document.getElementById('next');
  const order = ['work', 'log', 'rest'];
  const names = { work: 'セット終了', log: '記録', rest: '休憩終了' };

  const show = step => {
    hero.dataset.step = step;
    next.setAttribute('aria-label', names[step]);
    for (const img of document.querySelectorAll('#demo img')) {
      const on = img.dataset.for === step;
      img.classList.toggle('on', on);
      img.setAttribute('aria-hidden', String(!on));
    }
    for (const b of document.querySelectorAll('[data-go]')) {
      if (b.dataset.go === step) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    }
  };
  next.addEventListener('click', () => show(order[(order.indexOf(hero.dataset.step) + 1) % order.length]));
  for (const b of document.querySelectorAll('[data-go]')) b.addEventListener('click', () => show(b.dataset.go));
  show('work');

  const film = document.getElementById('film');
  const toggle = document.getElementById('toggle');
  const label = () => { toggle.textContent = film.paused ? '動画を再生' : '動画を止める'; };
  let stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const play = () => film.play().catch(label);
  film.addEventListener('play', label);
  film.addEventListener('pause', label);
  toggle.addEventListener('click', () => {
    stopped = !film.paused;
    if (film.paused) play(); else film.pause();
  });
  const seen = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) film.pause();
    else if (!stopped) play();
  }, { threshold: .35 });
  seen.observe(film);
}
