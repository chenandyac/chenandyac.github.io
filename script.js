const watcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      watcher.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('header > *, h2, article, .card, .about > *, section > .inner > p').forEach(el => {
  el.classList.add('reveal');
  watcher.observe(el);
});

const typed = document.getElementById('typed');
if (typed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const name = typed.textContent;
  let count = 0;
  typed.textContent = '';
  const type = () => {
    typed.textContent = name.slice(0, ++count);
    if (count < name.length) setTimeout(type, 140);
  };
  setTimeout(type, 700);
}
