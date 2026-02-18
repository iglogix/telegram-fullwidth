function addExpandButton(msg) {
  if (msg.dataset.tgExpand) return;
  msg.dataset.tgExpand = '1';

  const btn = document.createElement('button');
  btn.className = 'tg-expand-btn';
  btn.title = 'Expand message';
  btn.innerHTML = '&#8596;';

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    const expanded = msg.classList.toggle('tg-expanded');
    btn.innerHTML = expanded ? '&#8594;' : '&#8596;';
    btn.title = expanded ? 'Collapse' : 'Expand message';
  });

  (msg.querySelector('.message-content') || msg).appendChild(btn);
}

function processMessages() {
  document.querySelectorAll('.Message:not([data-tg-expand])').forEach(addExpandButton);
}

processMessages();
setTimeout(processMessages, 1000);

new MutationObserver(processMessages).observe(document.body, { childList: true, subtree: true });
