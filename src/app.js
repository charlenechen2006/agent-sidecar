const input = document.querySelector('[data-input]');
const sendButton = document.querySelector('[data-send]');
const composer = document.querySelector('[data-composer]');
const conversation = document.querySelector('[data-conversation]');
const pauseButton = document.querySelector('[data-pause]');
const status = document.querySelector('[data-status]');

document.querySelectorAll('[data-draft]').forEach((button) => {
  button.addEventListener('click', () => {
    input.value = button.dataset.draft;
    input.dispatchEvent(new Event('input'));
    input.focus();
  });
});

input.addEventListener('input', () => {
  sendButton.disabled = !input.value.trim();
});

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    composer.requestSubmit();
  }
});

composer.addEventListener('submit', async (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;

  appendMessage(message, 'user');
  input.value = '';
  input.dispatchEvent(new Event('input'));
  await sendInstruction(message);
});

pauseButton.addEventListener('click', () => {
  const isPaused = status.textContent === '已暂停';
  status.textContent = isPaused ? '执行中' : '已暂停';
  pauseButton.textContent = isPaused ? 'Ⅱ 暂停 Computer Use' : '▶ 继续 Computer Use';
});

function appendMessage(text, role) {
  const bubble = document.createElement('div');
  bubble.className = `message message--${role}`;
  bubble.textContent = text;
  conversation.appendChild(bubble);
  conversation.scrollTop = conversation.scrollHeight;
}

async function sendInstruction(message) {
  if (window.openai?.sendFollowUpMessage) {
    await window.openai.sendFollowUpMessage({
      prompt: `请将这条指点应用到当前 Computer Use 操作：${message}`,
      title: '发送途中指点',
    });
    return;
  }

  window.setTimeout(() => {
    appendMessage('收到，我会把这条指点应用到接下来的操作。', 'agent');
  }, 350);
}
