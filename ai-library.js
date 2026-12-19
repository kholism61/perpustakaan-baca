// ===== AI LIBRARY JS =====

// Sidebar nav active
document.querySelectorAll('.ails-item').forEach(item => {
  item.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelectorAll('.ails-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
    const mode = this.dataset.mode;
    updatePlaceholder(mode);
  });
});

function updatePlaceholder(mode) {
  const input = document.getElementById('ailChatInput');
  if (!input) return;
  const map = {
    tanya: 'Ajukan pertanyaan tentang buku apa pun...',
    ringkas: 'Masukkan judul atau teks buku untuk dirangkum...',
    terjemah: 'Masukkan teks yang ingin diterjemahkan...',
    jelaskan: 'Masukkan istilah atau konsep yang ingin dijelaskan...',
    flashcard: 'Masukkan topik atau bab untuk dibuat flashcard...',
    quiz: 'Masukkan topik atau bab untuk dibuat kuis...',
    catatan: 'Masukkan teks bacaan untuk dibuatkan catatan AI...',
  };
  input.placeholder = map[mode] || 'Ajukan pertanyaan tentang buku apa pun...';
  input.focus();
}

// Feature card click
document.querySelectorAll('.ail-feat-card').forEach(card => {
  card.addEventListener('click', function() {
    const mode = this.querySelector('strong').textContent.toLowerCase().replace(/\s+/g, '');
    const modeMap = {
      'ringkasbuku': 'ringkas',
      'terjemahkan': 'terjemah',
      'jelaskanistilah': 'jelaskan',
      'buatflashcard': 'flashcard',
      'buatquiz': 'quiz',
      'catatanai': 'catatan',
    };
    const key = modeMap[mode] || 'tanya';
    document.querySelectorAll('.ails-item').forEach(i => i.classList.remove('active'));
    document.querySelector(`[data-mode="${key}"]`)?.classList.add('active');
    updatePlaceholder(key);
  });
});

// Popular question click → fills input
document.querySelectorAll('.ail-q-item').forEach(btn => {
  btn.addEventListener('click', function() {
    const text = this.textContent.trim().replace(/→/g, '').trim();
    const input = document.getElementById('ailChatInput');
    if (input) {
      input.value = text;
      input.focus();
      // Animate send button
      const sendBtn = document.getElementById('ailSendBtn');
      sendBtn?.classList.add('pulse');
      setTimeout(() => sendBtn?.classList.remove('pulse'), 600);
    }
  });
});

// Send button / Enter key → simulate AI response
const chatInput = document.getElementById('ailChatInput');
const sendBtn = document.getElementById('ailSendBtn');

function handleSend() {
  const q = chatInput?.value.trim();
  if (!q) return;
  showThinking(q);
  chatInput.value = '';
}

sendBtn?.addEventListener('click', handleSend);
chatInput?.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
});

function showThinking(question) {
  // Create a simple chat response modal/overlay
  const overlay = document.createElement('div');
  overlay.className = 'ail-response-overlay';
  overlay.innerHTML = `
    <div class="ail-response-box">
      <div class="ail-response-header">
        <div class="ail-response-logo">
          <i class="fas fa-robot"></i> AI Library
        </div>
        <button class="ail-response-close"><i class="fas fa-times"></i></button>
      </div>
      <div class="ail-response-question">
        <i class="fas fa-user-circle"></i>
        <p>${question}</p>
      </div>
      <div class="ail-response-answer">
        <div class="ail-thinking">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('.ail-response-close').addEventListener('click', () => overlay.remove());

  // Simulate typing response
  setTimeout(() => {
    const answerEl = overlay.querySelector('.ail-response-answer');
    const responses = [
      `Berdasarkan koleksi Vorynex Library, berikut adalah jawaban untuk pertanyaan Anda:<br/><br/>
      <strong>${question}</strong><br/><br/>
      📚 AI Library sedang menganalisis sumber terpercaya dari koleksi kami...<br/><br/>
      <em>Fitur AI penuh akan segera tersedia. Terima kasih telah mencoba Vorynex AI Library!</em>`,
    ];
    answerEl.innerHTML = `<div class="ail-response-text">${responses[0]}</div>`;
  }, 1800);
}

// Reko item click
document.querySelectorAll('.ail-reko-item').forEach(item => {
  item.addEventListener('click', function() {
    const title = this.querySelector('strong').textContent;
    const input = document.getElementById('ailChatInput');
    if (input) {
      input.value = `Rangkum buku "${title}" untuk saya`;
      input.focus();
    }
  });
});

// Recent item click
document.querySelectorAll('.ail-recent-item').forEach(item => {
  item.addEventListener('click', function() {
    const title = this.querySelector('strong').textContent;
    const input = document.getElementById('ailChatInput');
    if (input) {
      input.value = title;
      input.focus();
    }
  });
});

// Floating AI chat popup
const ailChatFab = document.getElementById('ailChatFab');
const ailChatPopover = document.getElementById('ailChatPopover');
const ailChatBackdrop = document.getElementById('ailChatBackdrop');
const ailChatClose = document.getElementById('ailChatClose');
const ailChatInput = document.getElementById('ailChatInput');
const closeAilChat = () => {
  if (!ailChatPopover || !ailChatBackdrop || !ailChatFab) return;
  ailChatPopover.hidden = true;
  ailChatBackdrop.hidden = true;
  ailChatFab.setAttribute('aria-expanded', 'false');
};
ailChatFab?.addEventListener('click', () => {
  if (!ailChatPopover || !ailChatBackdrop) return;
  const shouldOpen = ailChatPopover.hidden;
  ailChatPopover.hidden = !shouldOpen;
  ailChatBackdrop.hidden = !shouldOpen;
  ailChatFab.setAttribute('aria-expanded', String(shouldOpen));
  if (shouldOpen) ailChatInput?.focus();
});
ailChatClose?.addEventListener('click', closeAilChat);
ailChatBackdrop?.addEventListener('click', closeAilChat);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && ailChatPopover && !ailChatPopover.hidden) {
    closeAilChat();
    ailChatFab?.focus();
  }
});

// Dark mode
const darkBtn = document.querySelector('.nav-darkbtn');
let isDark = false;
darkBtn?.addEventListener('click', () => {
  isDark = !isDark;
  document.body.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '';
  document.querySelectorAll('img').forEach(img => img.style.filter = isDark ? 'invert(1) hue-rotate(180deg)' : '');
  darkBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// Animate brain rings on load
setTimeout(() => {
  document.querySelector('.ail-hero-brain')?.classList.add('loaded');
}, 300);

// Animate feat cards on load
document.querySelectorAll('.ail-feat-card, .ail-col-card').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s`;
  setTimeout(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, 200 + i * 60);
});

// Add response overlay CSS dynamically
const style = document.createElement('style');
style.textContent = `
.ail-response-overlay{
  position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:999;
  display:flex;align-items:center;justify-content:center;
  animation:fadeIn .2s ease;
}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.ail-response-box{
  background:#fff;border-radius:16px;padding:24px;
  max-width:580px;width:90%;max-height:80vh;overflow-y:auto;
  box-shadow:0 24px 80px rgba(0,0,0,.25);
}
.ail-response-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;}
.ail-response-logo{display:flex;align-items:center;gap:8px;font-size:.9rem;font-weight:700;color:#4F46E5;}
.ail-response-close{background:none;border:none;cursor:pointer;font-size:.9rem;color:#9CA3AF;width:28px;height:28px;border-radius:6px;display:flex;align-items:center;justify-content:center;}
.ail-response-close:hover{background:#F3F4F6;}
.ail-response-question{display:flex;gap:10px;background:#F9FAFB;border-radius:10px;padding:12px;margin-bottom:14px;}
.ail-response-question i{color:#4F46E5;font-size:1rem;flex-shrink:0;margin-top:2px;}
.ail-response-question p{font-size:.84rem;color:#374151;}
.ail-response-answer{min-height:60px;display:flex;align-items:center;}
.ail-thinking{display:flex;gap:5px;align-items:center;padding:8px;}
.ail-thinking span{width:8px;height:8px;border-radius:50%;background:#4F46E5;animation:thinking .8s ease-in-out infinite;}
.ail-thinking span:nth-child(2){animation-delay:.15s;}
.ail-thinking span:nth-child(3){animation-delay:.3s;}
@keyframes thinking{0%,100%{transform:translateY(0);opacity:.4;}50%{transform:translateY(-6px);opacity:1;}}
.ail-response-text{font-size:.84rem;color:#374151;line-height:1.7;}
.ail-chat-send.pulse{animation:sendPulse .4s ease;}
@keyframes sendPulse{0%{transform:scale(1);}50%{transform:scale(1.15);}100%{transform:scale(1);}}
`;
document.head.appendChild(style);
