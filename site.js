// Pequenas interações do site. Tudo desliga se a pessoa pediu menos movimento.
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Palavra que troca no título: devendo → vence logo → em dia.
  const troca = document.querySelector('[data-troca]');
  if (troca) {
    const estados = JSON.parse(troca.dataset.troca);
    let i = 0;
    const mostrar = () => {
      const [texto, cor] = estados[i % estados.length];
      troca.textContent = texto;
      troca.style.color = cor;
      i += 1;
    };
    mostrar();
    if (!calmo) setInterval(mostrar, 2200);
  }

  if (calmo) {
    document.querySelectorAll('.surge').forEach((el) => el.classList.add('visivel'));
    return;
  }

  // Aparecer ao rolar.
  const obs = new IntersectionObserver(
    (itens) => itens.forEach((it) => it.isIntersecting && (it.target.classList.add('visivel'), obs.unobserve(it.target))),
    { threshold: 0.15 },
  );
  document.querySelectorAll('.surge').forEach((el) => obs.observe(el));

  // Celular que inclina seguindo o mouse.
  const celular = document.querySelector('.celular');
  const palco = document.querySelector('.palco');
  if (celular && palco && matchMedia('(pointer: fine)').matches) {
    palco.addEventListener('pointermove', (e) => {
      const r = palco.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      celular.style.transform = `rotate(4deg) rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
    });
    palco.addEventListener('pointerleave', () => (celular.style.transform = 'rotate(4deg)'));
  }

  // Cursor que cresce em links.
  const cursor = document.querySelector('.cursor');
  if (cursor && matchMedia('(pointer: fine)').matches) {
    addEventListener('pointermove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('pointerenter', () => cursor.classList.add('grande'));
      el.addEventListener('pointerleave', () => cursor.classList.remove('grande'));
    });
  }
})();
