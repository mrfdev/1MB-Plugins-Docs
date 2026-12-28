// Only use a complete example or a literal command. Templates remain selectable.
export function addCopyButton(code) {
  const command = code?.textContent.trim();
  if (!command?.startsWith('/') || /[<>[\]|{}\r\n]|\bexample\b/i.test(command)) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-command';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', 'Copy ' + command);
  button.setAttribute('aria-live', 'polite');
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(command);
      button.textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      selection?.selectAllChildren(code);
      button.textContent = 'Selected';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
  code.after(button);
}
