(() => {
  const QUICK_PROMPTS = [
    '新手入门：第一局怎么快速上手？',
    '干员分工：突击、医疗、侦察怎么选？',
    '枪械配件：中近距离怎么配装更稳？',
    '撤离技巧：如何提高撤离率和收益？',
  ];

  const toggleBtn = document.getElementById('chat-toggle');
  const chatWindow = document.getElementById('chat-window');
  const closeBtn = document.getElementById('chat-close');
  const expandBtn = document.getElementById('chat-expand');
  const resetBtn = document.getElementById('chat-reset');
  const messagesEl = document.getElementById('chat-messages');
  const formEl = document.getElementById('chat-form');
  const inputEl = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');

  if (!toggleBtn || !chatWindow || !messagesEl || !formEl || !inputEl || !sendBtn) return;

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function createAvatar() {
    const avatar = document.createElement('div');
    avatar.className = 'chat-avatar';
    avatar.innerHTML = '<img src="assets/mark.svg" alt="" width="20" height="20">';
    return avatar;
  }

  function renderWelcome() {
    messagesEl.innerHTML = '';
    const row = document.createElement('div');
    row.className = 'chat-msg chat-msg-assistant';

    const wrap = document.createElement('div');
    wrap.className = 'chat-bubble-wrap';

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble chat-markdown';
    bubble.innerHTML = `
      <p><strong>欢迎使用三角洲战术小助手。</strong></p>
      <p>点击下方问题，即可查看预设的离线攻略。</p>
    `;

    const quickGrid = document.createElement('div');
    quickGrid.className = 'chat-quick-actions';
    for (const prompt of QUICK_PROMPTS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-quick-btn';
      btn.textContent = prompt;
      btn.addEventListener('click', () => sendMessage(prompt));
      quickGrid.appendChild(btn);
    }
    bubble.appendChild(quickGrid);

    wrap.appendChild(bubble);
    row.append(createAvatar(), wrap);
    messagesEl.appendChild(row);
  }

  function appendUserMessage(text) {
    const row = document.createElement('div');
    row.className = 'chat-msg chat-msg-user';

    const wrap = document.createElement('div');
    wrap.className = 'chat-bubble-wrap';

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = text;

    wrap.appendChild(bubble);
    row.appendChild(wrap);
    messagesEl.appendChild(row);
    scrollToBottom();
  }

  const quickReplies = [
    '先熟悉一张地图和撤离点。第一局带基础装备，跟队友一起行动，搜到基本物资就规划撤离路线。',
    '突击负责推进，医疗跟队提供救援和补给，侦察提前确认敌情并提醒队友绕开危险路线。',
    '中近距离优先使用能降低后坐力、方便快速开镜的配件。先在靶场试射，再按常用距离调整。',
    '进局先确认撤离条件，留够赶路时间。优先走有掩体的路线，接近撤离点前先观察周边。',
  ];

  function updateSendButtonDisabled() {
    sendBtn.disabled = !inputEl.value.trim();
  }

  function autoResizeInput() {
    inputEl.style.height = 'auto';
    inputEl.style.height = Math.min(inputEl.scrollHeight, 120) + 'px';
  }

  function sendMessage(rawText) {
    const query = rawText.trim();
    if (!query) return;

    inputEl.value = '';
    autoResizeInput();
    updateSendButtonDisabled();
    appendUserMessage(query);

    const row = document.createElement('div');
    row.className = 'chat-msg chat-msg-assistant';
    const wrap = document.createElement('div');
    wrap.className = 'chat-bubble-wrap';
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = quickReplies[QUICK_PROMPTS.indexOf(query)]
      ?? '离线演示仅提供四条预设攻略。点击右上角的重置按钮可重新选择问题。';
    wrap.appendChild(bubble);
    row.append(createAvatar(), wrap);
    messagesEl.appendChild(row);
    scrollToBottom();
  }

  function setOpen(open) {
    chatWindow.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? '关闭三角洲游戏小助手' : '打开三角洲游戏小助手');
    if (open) {
      scrollToBottom();
      requestAnimationFrame(() => inputEl.focus());
    }
  }

  toggleBtn.addEventListener('click', () => setOpen(chatWindow.hidden));
  closeBtn.addEventListener('click', () => setOpen(false));

  expandBtn.addEventListener('click', () => {
    const expanded = chatWindow.classList.toggle('is-expanded');
    expandBtn.setAttribute('aria-pressed', String(expanded));
  });

  resetBtn.addEventListener('click', () => {
    inputEl.value = '';
    autoResizeInput();
    updateSendButtonDisabled();
    renderWelcome();
    inputEl.focus();
  });

  formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    sendMessage(inputEl.value);
  });

  inputEl.addEventListener('input', () => {
    autoResizeInput();
    updateSendButtonDisabled();
  });

  inputEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      sendMessage(inputEl.value);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !chatWindow.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  renderWelcome();
  updateSendButtonDisabled();
})();
