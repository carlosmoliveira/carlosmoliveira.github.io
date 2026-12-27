// "Email" copies the address instead of opening a mail app.
// Without clipboard access the link works as a normal mailto link.
const link = document.querySelector('.contact a[href^="mailto:"]');
const note = document.querySelector('.copied');
let timer;
if (link && note && navigator.clipboard) {
  link.title = 'Copy email address';
  link.addEventListener('click', async (event) => {
    if (event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(link.href.replace('mailto:', ''));
      note.textContent = 'Copied';
      clearTimeout(timer);
      timer = setTimeout(() => { note.textContent = ''; }, 2000);
    } catch {
      location.href = link.href;
    }
  });
}
