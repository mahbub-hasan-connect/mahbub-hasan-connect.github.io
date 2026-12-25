{
  const root = document.documentElement;
  const button = document.getElementById('mode');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => (root.dataset.mode || root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark';

  function paint() {
    const dark = isDark();
    root.classList.toggle('is-dark', dark);
    button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  button.addEventListener('click', () => {
    root.dataset.mode = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('mode', root.dataset.mode); } catch {}
    paint();
  });
  system.addEventListener('change', paint);
  const themeWatcher = new MutationObserver(paint);
  themeWatcher.observe(root, { attributeFilter: ['data-theme'] });
  paint();

  const scores = [
    ['Always guess “positive”', 0.195],
    ['Simple model (TF-IDF)', 0.618],
    ['BanglaBERT small', 0.652],
    ['BanglaBERT', 0.675],
  ];
  document.getElementById('bars').innerHTML = scores.map(([name, score]) =>
    `<div class="bar${score === 0.675 ? ' best' : ''}"><p><span>${name}</span><span>${score.toFixed(3)}</span></p><i style="width:${score * 100}%"></i></div>`
  ).join('');

  // Copy buttons in the Contact section.
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const box = document.createElement('textarea');
      box.value = text;
      box.className = 'hidden';
      document.body.append(box);
      box.select();
      const worked = document.execCommand('copy');
      box.remove();
      return worked;
    }
  }

  const status = document.getElementById('copied');
  document.querySelectorAll('.copy').forEach(b => b.addEventListener('click', async () => {
    const worked = await copyText(b.dataset.copy);
    b.focus();
    status.textContent = worked ? 'Copied' : 'Copying was blocked. Please select the text and copy it.';
    if (!worked) return;
    b.classList.add('done');
    setTimeout(() => { b.classList.remove('done'); status.textContent = ''; }, 2000);
  }));
}
