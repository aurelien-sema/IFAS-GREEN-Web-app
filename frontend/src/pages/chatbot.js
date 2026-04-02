import { renderLayout } from '../components/layout.js';

export function renderChatbot(container) {
  const content = `
    <div style="max-width: 900px; margin: 0 auto; width: 100%; height: calc(100vh - 60px); display: flex; flex-direction: column;">
      
      <!-- Chat Header -->
      <div style="padding: 24px 0; border-bottom: 1px solid var(--color-neutral-200); display: flex; align-items: center; justify-content: space-between;">
        <div style="display: flex; align-items: center; gap: 16px;">
          <div style="width: 48px; height: 48px; background: var(--grad-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-sm);">
            <i data-lucide="bot" style="color: white; width: 28px; height: 28px;"></i>
          </div>
          <div>
            <h2 style="margin: 0; font-size: 20px;">Green Bot</h2>
            <p style="margin: 0; font-size: 14px; color: var(--color-success); display: flex; align-items: center; gap: 4px;">
              <span style="width: 8px; height: 8px; background: var(--color-success); border-radius: 50%; display: inline-block;"></span> En ligne
            </p>
          </div>
        </div>
        <button class="btn btn-secondary" style="padding: 8px 16px;">
          <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i> Effacer
        </button>
      </div>

      <!-- Messages Area -->
      <div id="chat-messages" style="flex: 1; overflow-y: auto; padding: 24px 0; display: flex; flex-direction: column; gap: 24px;">
        
        <!-- Welcome Message -->
        <div style="display: flex; gap: 16px; align-items: flex-start;">
          <div style="width: 36px; height: 36px; background: var(--grad-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <i data-lucide="bot" style="color: white; width: 20px; height: 20px;"></i>
          </div>
          <div style="background: white; padding: 16px; border-radius: 0 16px 16px 16px; box-shadow: var(--shadow-sm); max-width: 80%;">
            <p style="margin-top: 0;">Bonjour Jean ! 🌱 Je suis <strong>Green Bot</strong>, votre assistant agricole.</p>
            <p>Comment puis-je vous aider aujourd'hui ? Vous pouvez me poser des questions sur les maladies de vos plantes, l'irrigation, ou me demander d'analyser une photo provenant du drone.</p>
            
            <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px;">
              <button class="badge suggestion-btn" style="background: var(--color-primary-light); color: var(--color-primary-dark); cursor: pointer; border: none; padding: 6px 12px;">Traitement bio Mildiou</button>
              <button class="badge suggestion-btn" style="background: var(--color-secondary-light); color: var(--color-secondary-dark); cursor: pointer; border: none; padding: 6px 12px;">Dernier rapport Parcelle Nord</button>
            </div>
          </div>
        </div>

      </div>

      <!-- Input Area -->
      <div style="padding: 24px 0; background: var(--color-neutral-50);">
        <form id="chat-form" style="display: flex; gap: 12px; position: relative;">
          
          <button type="button" id="chat-clip-btn" style="position: absolute; left: 16px; top: 12px; background: none; border: none; cursor: pointer; color: var(--color-neutral-500);">
            <i data-lucide="paperclip" style="width: 20px; height: 20px;"></i>
          </button>
          
          <input type="file" id="chat-file-input" accept="image/*" style="display:none;">
          <input type="text" id="chat-input" class="form-input" style="padding-left: 48px; padding-right: 48px; border-radius: 24px;" placeholder="Posez votre question ou envoyez une photo..." autocomplete="off">
          
          <button type="submit" style="position: absolute; right: 12px; top: 8px; width: 32px; height: 32px; background: var(--color-primary); color: white; border: none; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s;">
            <i data-lucide="send" style="width: 16px; height: 16px;"></i>
          </button>
        </form>
      </div>

    </div>
  `;

  container.innerHTML = renderLayout(content, '/chat');
  initChatInteractions();
}

function initChatInteractions() {
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const messagesArea = document.getElementById('chat-messages');

  const addMessage = (text, isUser = false) => {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = `display: flex; gap: 16px; align-items: flex-start; ${isUser ? 'flex-direction: row-reverse;' : ''}`;

    const avatar = isUser ? 
      `<div style="width: 36px; height: 36px; background: var(--color-neutral-200); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;"><i data-lucide="user" style="color: var(--color-neutral-700); width: 20px; height: 20px;"></i></div>` :
      `<div style="width: 36px; height: 36px; background: var(--grad-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;"><i data-lucide="bot" style="color: white; width: 20px; height: 20px;"></i></div>`;

    const bubbleStyle = isUser ?
      `background: var(--color-primary); color: white; border-radius: 16px 0 16px 16px;` :
      `background: white; border-radius: 0 16px 16px 16px; color: var(--color-neutral-900); box-shadow: var(--shadow-sm);`;

    wrapper.innerHTML = `
      ${avatar}
      <div style="${bubbleStyle} padding: 16px; max-width: 80%;">
        <p style="margin: 0;">${text.replace(/\n/g, '<br>')}</p>
      </div>
    `;

    messagesArea.appendChild(wrapper);
    if (window.lucide) window.lucide.createIcons();
    messagesArea.scrollTop = messagesArea.scrollHeight;
  };

    // Image Upload Handling
    let currentImageB64 = null;
    const clipBtn = document.getElementById('chat-clip-btn');
    const fileInput = document.getElementById('chat-file-input');

    clipBtn.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          currentImageB64 = ev.target.result;
          clipBtn.style.color = 'var(--color-success)'; // Indicate success
        };
        reader.readAsDataURL(file);
      }
    });

  const processBotResponse = async (userMessage) => {
    try {
      // 1- Créer une conversation temporaire si besoin (on hardcode l'ID conv pour la démo)
      // Normalement on gèrerait "currentConvId"
      const convId = 1;
      const res = await api.sendChatMessage(convId, userMessage, currentImageB64);
      addMessage(res.bot_message.contenu, false);
    } catch(err) {
      addMessage("Erreur réseau: " + err.message, false);
    } finally {
      // Nettoyage après l'envoi
      currentImageB64 = null;
      clipBtn.style.color = 'var(--color-neutral-500)';
      fileInput.value = '';
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text && !currentImageB64) return;

    // Display image thumbnail if present
    let displayHtml = text;
    if(currentImageB64) {
      displayHtml = `<img src="${currentImageB64}" style="max-width:100%; max-height:150px; border-radius:8px; display:block; margin-bottom:8px;">` + displayHtml;
    }

    addMessage(displayHtml, true);
    input.value = '';
    
    // Show typing indicator
    const typingId = 'typing-' + Date.now();
    const typingWrapper = document.createElement('div');
    typingWrapper.id = typingId;
    typingWrapper.style.cssText = 'display: flex; gap: 16px; align-items: flex-start;';
    typingWrapper.innerHTML = `
      <div style="width: 36px; height: 36px; background: var(--grad-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;"><i data-lucide="bot" style="color: white; width: 20px; height: 20px;"></i></div>
      <div style="background: white; padding: 12px 16px; border-radius: 0 16px 16px 16px; box-shadow: var(--shadow-sm); display: flex; gap: 4px; align-items: center;">
        <span style="font-size: 24px; color: var(--color-neutral-400); animation: pulse 1s infinite alternate;">.</span>
        <span style="font-size: 24px; color: var(--color-neutral-400); animation: pulse 1s infinite alternate 0.2s;">.</span>
        <span style="font-size: 24px; color: var(--color-neutral-400); animation: pulse 1s infinite alternate 0.4s;">.</span>
      </div>
    `;
    messagesArea.appendChild(typingWrapper);
    messagesArea.scrollTop = messagesArea.scrollHeight;

    // Process and respond
    processBotResponse(text).then(() => {
      const el = document.getElementById(typingId);
      if (el) el.remove();
    });
  });

  // Suggestion buttons
  document.querySelectorAll('.suggestion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = btn.textContent;
      form.dispatchEvent(new Event('submit'));
    });
  });
}
