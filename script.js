// ========== SURPRISE HEARTS EFFECT ==========
const CHAT_MESSAGES = [
  'I love you. (English)',
  'Mahal kita. (Filipino)',
  'Te amo. (Spanish)',
  'Je t\'aime. (French)',
  'Ti amo. (Italian)',
  'Ich liebe dich. (German)',
  'Eu te amo. (Portuguese)',
  'Ik hou van jou. (Dutch)',
  'Jag alskar dig. (Swedish)',
  'Kocham cie. (Polish)',
  'Seni seviyorum. (Turkish)',
  'Ya lyublyu tebya. (Russian)',
  'Wo ai ni. (Chinese)',
  'Aishiteru. (Japanese)',
  'Saranghae. (Korean)',
  'Main tumse pyaar karta hoon. (Hindi)',
  'Ua ou alofa ia te oe. (Samoan)',
  'Aku cinta padamu. (Indonesian)',
  'Ana behibbak. (Arabic)',
  'Se agapo. (Greek)',
  'Ani ohev otakh. (Hebrew)',
  'Ngo oiy ney. (Cantonese)',
  'Ngo ai ney. (Mandarin translit)',
  'Anh yeu em. (Vietnamese)',
  'Chan rak khun. (Thai)',
  'Kimi o ai shiteru. (Japanese formal)',
  'Salanghaeyo. (Korean formal)',
  'Mai tumse pyaar karta hoon. (Urdu translit)',
  'Tumi amar bhalobasha. (Bengali)',
  'Hu nihen ai ni. (Chinese alt translit)',
  'Phom rak khun. (Thai male)',
  'Chan rak ter. (Thai female)',
  'Ninakupenda. (Swahili)',
  'Ndiyakuthanda. (Xhosa)',
  'Ngiyakuthanda. (Zulu)',
  'Ek is lief vir jou. (Afrikaans)',
  'Amo-te. (Galician)',
  'T\'estim. (Catalan)',
  'Te iubesc. (Romanian)',
  'Obicham te. (Bulgarian)',
  'Volim te. (Croatian)',
  'Volim te. (Serbian)',
  'Ljubim te. (Slovak)',
  'Ljubim ta. (Macedonian)',
  'Volim ta. (Bosnian)',
  'Lubim te. (Czech)',
  'Miluji te. (Czech alt)',
  'Es tevi milu. (Latvian)',
  'As tave myliu. (Lithuanian)',
  'Ma armastan sind. (Estonian)',
  'Min rakastan sinua. (Finnish)',
  'Eg elskar deg. (Norwegian Nynorsk)',
  'Jeg elsker deg. (Norwegian Bokmal)',
  'Eg elski teg. (Icelandic translit)',
  'Rwy\'n dy garu di. (Welsh)',
  'Tha gaol agam ort. (Irish)',
  'Ta me i\' gra leat. (Irish alt)',
  'Is brea liom thu. (Irish phrase)',
  'Aloha wau ia oe. (Hawaiian)',
  'Ke aupito taku aroha ia koe. (Maori translit)',
  'Au domoni iko. (Fijian translit)',
  'Au na lomani iko. (Fijian)',
  'Mok muke lui. (Khmer translit)',
  'Knhom sralanh anak. (Khmer)',
  'Min ga lar par. (Burmese translit)',
  'Chit pa de. (Burmese)',
  'Saya cinta kamu. (Malay)',
  'Aku tresna kowe. (Javanese)',
  'Kuring bogoh ka maneh. (Sundanese)',
  'Gihigugma tika. (Cebuano)',
  'Palangga taka. (Hiligaynon)',
  'Inaru kaayo tika. (Bisaya alt)',
  'Sinta kita. (Tagalog alt)',
  'Iniibig kita. (Tagalog formal)',
  'Mahal na mahal kita. (Filipino alt)',
  'Mina rakastan sinua. (Finnish alt)',
  'Mi amas vin. (Esperanto)',
  'Te dua. (Albanian)',
  'Unë te dua. (Albanian alt translit)',
  'Nia taloha e koe. (Tongan translit)',
  'Arohanui ahau ki a koe. (Maori)',
  'Nenu ninnu premisthunnanu. (Telugu)',
  'Njan ninne snehikkunnu. (Malayalam)',
  'Nan unnai kadhalikkiren. (Tamil)',
  'Naanu ninna preetisuttene. (Kannada)',
  'Hu tane prem karu chu. (Gujarati translit)',
  'Moin tumak bhal pau. (Assamese translit)',
  'Mu tumaku bhal pae. (Odia translit)',
  'Ena ninnod premamundu. (Marathi translit)',
  'Main tenu pyar karda haan. (Punjabi translit)',
  'Ami tomake bhalobashi. (Bengali alt)',
  'Mina zan ta. (Persian translit)',
  'Ezhe tebe khosham miad. (Dari translit)',
  'Manas aloo atay. (Kazakh translit)',
  'Men seni suiemin. (Kazakh)',
  'Men seni suyom. (Uzbek translit)',
  'Seni sevaman. (Azerbaijani translit)',
  'Ez te hez dikim. (Kurdish translit)',
  'Ngawe m na gi. (Igbo translit)',
  'Mo nifẹ rẹ. (Yoruba translit)',
  'Ina son ki. (Hausa translit)',
  'Ndinokuda. (Shona)',
  'Ndinokuda zvikuru. (Shona alt)',
  'Ke a go rata. (Tswana)',
  'Kea go rata. (Sotho translit)',
  'Mina a bohal. (Somali translit)',
  'Waan ku jeclahay. (Somali)',
  'Habibti, bahibbik. (Levantine Arabic translit)',
  'Ana bahibbak ktir. (Arabic alt translit)',
  'Te quiero mucho. (Spanish alt)',
  'I love you forever. (English alt)',
  'Belated happy 3rd monthsary, asawa ko. I\'ll be better for you. I\'m always here for you, please stay with me. 💕',
  'Forgive me lovelove ko, mahal kita talaga. 🥺♡'
];

const IS_PHONE_MODE = window.matchMedia('(max-width: 768px)').matches;
const MUSIC_START_SECONDS = 3 * 60 + 40; // 3:40

function initBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  const toggle = document.getElementById('music-toggle');
  if (!audio || !toggle) return;

  audio.volume = 0.25;
  audio.loop = false;

  const getSafeStart = () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      return Math.min(MUSIC_START_SECONDS, Math.max(0, audio.duration - 1));
    }
    return MUSIC_START_SECONDS;
  };

  const moveToStart = () => {
    const safeStart = getSafeStart();
    if (!Number.isFinite(audio.currentTime) || audio.currentTime < safeStart - 0.5) {
      audio.currentTime = safeStart;
    }
  };

  const syncButton = () => {
    if (audio.paused) {
      toggle.textContent = 'Play Music ♫';
      toggle.classList.remove('is-playing');
    } else {
      toggle.textContent = 'Pause Music ♫';
      toggle.classList.add('is-playing');
    }
  };

  const tryStartMusic = async () => {
    moveToStart();
    try {
      await audio.play();
      return true;
    } catch (_) {
      syncButton();
      return false;
    }
  };

  const interactionEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];

  const stopInteractionUnlock = () => {
    interactionEvents.forEach((eventName) => {
      window.removeEventListener(eventName, onFirstInteraction, true);
    });
  };

  async function onFirstInteraction() {
    if (!audio.paused) {
      stopInteractionUnlock();
      return;
    }

    const started = await tryStartMusic();
    if (started) {
      stopInteractionUnlock();
    }
  }

  const startInteractionUnlock = () => {
    interactionEvents.forEach((eventName) => {
      window.addEventListener(eventName, onFirstInteraction, { capture: true });
    });
  };

  audio.addEventListener('loadedmetadata', moveToStart);
  audio.addEventListener('play', syncButton);
  audio.addEventListener('pause', syncButton);

  // Keep looping from the requested timestamp instead of the file start.
  audio.addEventListener('ended', async () => {
    audio.currentTime = getSafeStart();
    try {
      await audio.play();
    } catch (_) {
      syncButton();
    }
  });

  toggle.addEventListener('click', async () => {
    if (audio.paused) {
      await tryStartMusic();
    } else {
      audio.pause();
    }
  });

  // Autoplay on open; if blocked, start on first user interaction.
  setTimeout(async () => {
    const started = await tryStartMusic();
    if (!started) {
      startInteractionUnlock();
    }
  }, 200);

  syncButton();
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

function getSideClusterX() {
  const page = document.querySelector('.page');
  const viewportMax = Math.max(24, window.innerWidth - 24);
  if (!page) {
    return Math.floor(Math.random() * viewportMax);
  }

  const rect = page.getBoundingClientRect();
  const leftAnchor = clamp(rect.left - 28 + Math.random() * 36, 8, window.innerWidth - 28);
  const rightAnchor = clamp(rect.right - 8 + Math.random() * 36, 8, window.innerWidth - 28);
  return Math.random() > 0.5 ? leftAnchor : rightAnchor;
}

function initPhotoParallax() {
  const frame = document.querySelector('.hero-photo-frame');
  if (!frame) return;

  const desktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!desktopPointer) return;

  frame.addEventListener('mousemove', (event) => {
    const rect = frame.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 8;
    const rotateX = (0.5 - y) * 8;
    frame.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
  });

  frame.addEventListener('mouseleave', () => {
    frame.style.transform = '';
  });
}

function spawnFloatingChat(customMessage) {
  const layer = document.getElementById('floating-chats');
  if (!layer) return;

  const bubble = document.createElement('div');
  const fromRight = Math.random() > 0.5;
  bubble.className = `chat-bubble ${fromRight ? 'is-right' : ''}`;

  const message = customMessage || CHAT_MESSAGES[Math.floor(Math.random() * CHAT_MESSAGES.length)];
  bubble.textContent = message;

  const safeTop = 110;
  const maxTop = Math.max(safeTop + 20, window.innerHeight - 140);
  const top = Math.floor(Math.random() * (maxTop - safeTop)) + safeTop;
  const edgePadding = 16;
  const sideOffset = Math.floor(Math.random() * 35) + edgePadding;
  const drift = (Math.random() > 0.5 ? 1 : -1) * (22 + Math.random() * 36);
  const life = 8 + Math.random() * 5;

  bubble.style.top = `${top}px`;
  if (fromRight) {
    bubble.style.right = `${sideOffset}px`;
  } else {
    bubble.style.left = `${sideOffset}px`;
  }
  bubble.style.setProperty('--drift-x', `${drift}px`);
  bubble.style.setProperty('--life', `${life}s`);

  layer.appendChild(bubble);
  setTimeout(() => bubble.remove(), life * 1000 + 400);
}

function startFloatingChats() {
  const initialDelay = IS_PHONE_MODE
    ? [500, 1300, 2200]
    : [260, 700, 1180, 1650, 2100];
  initialDelay.forEach((ms) => setTimeout(() => spawnFloatingChat(), ms));

  setInterval(() => {
    const waveSize = IS_PHONE_MODE
      ? 1 + Math.floor(Math.random() * 2) // 1 to 2 bubbles per wave on phone
      : 2 + Math.floor(Math.random() * 2); // 2 to 3 bubbles per wave
    for (let i = 0; i < waveSize; i++) {
      const step = IS_PHONE_MODE ? 520 : 360;
      setTimeout(() => spawnFloatingChat(), i * step);
    }

    const bonusChance = IS_PHONE_MODE ? 0.28 : 0.6;
    if (Math.random() < bonusChance) {
      setTimeout(() => spawnFloatingChat(), IS_PHONE_MODE ? 1550 : 1200);
    }
  }, IS_PHONE_MODE ? 4200 : 2800);
}

function createFlowerIcon(color, size) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" aria-hidden="true">
      <circle cx="12" cy="8" r="3"/>
      <circle cx="5" cy="12.5" r="3"/>
      <circle cx="19" cy="12.5" r="3"/>
      <circle cx="6" cy="20" r="3"/>
      <circle cx="18" cy="20" r="3"/>
      <circle cx="12" cy="14" r="2.2" fill="#E1F5FE"/>
    </svg>
  `;
}

function createHeartIcon(color, size) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" aria-hidden="true">
      <path d="M12 21C12 21 3 13.5 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.5-9 13-9 13z"/>
    </svg>
  `;
}

function createSnowflakeIcon(color, size) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5L4.2 17.5"/>
      <path d="M12 2l2 2M12 2l-2 2M12 22l2-2M12 22l-2-2"/>
      <path d="M4.2 6.5l2.7.2M4.2 6.5l1.4-2.2M19.8 6.5l-2.7.2M19.8 6.5l-1.4-2.2"/>
      <path d="M4.2 17.5l2.7-.2M4.2 17.5l1.4 2.2M19.8 17.5l-2.7-.2M19.8 17.5l-1.4 2.2"/>
    </svg>
  `;
}

function spawnFloatingOrnament() {
  const layer = document.getElementById('floating-ornaments');
  if (!layer) return;

  const ornament = document.createElement('div');
  ornament.className = 'floating-ornament';

  const types = ['flower', 'heart', 'snowflake'];
  const type = types[Math.floor(Math.random() * types.length)];
  const colorPalette = ['#4FC3F7', '#0288D1', '#81D4FA', '#29B6F6', '#B3E5FC'];
  const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
  const size = 14 + Math.floor(Math.random() * 16);

  if (type === 'flower') {
    ornament.innerHTML = createFlowerIcon(color, size + 6);
  } else if (type === 'snowflake') {
    ornament.innerHTML = createSnowflakeIcon(color, size + 4);
  } else {
    ornament.innerHTML = createHeartIcon(color, size + 2);
  }

  const left = getSideClusterX();
  const drift = (Math.random() > 0.5 ? 1 : -1) * (12 + Math.random() * 36);
  const life = IS_PHONE_MODE ? 6 + Math.random() * 4 : 7 + Math.random() * 5;

  ornament.style.left = `${left}px`;
  ornament.style.top = '-40px';
  ornament.style.setProperty('--orn-drift', `${drift}px`);
  ornament.style.setProperty('--orn-life', `${life}s`);

  layer.appendChild(ornament);
  setTimeout(() => ornament.remove(), life * 1000 + 400);
}

function startFloatingOrnaments() {
  const initialWave = IS_PHONE_MODE
    ? [260, 760, 1300, 1880]
    : [180, 430, 700, 980, 1260, 1510, 1770];
  initialWave.forEach((ms) => setTimeout(() => spawnFloatingOrnament(), ms));

  setInterval(() => {
    const waveSize = IS_PHONE_MODE
      ? 1 + Math.floor(Math.random() * 2)
      : 2 + Math.floor(Math.random() * 3); // 2 to 4 ornaments per wave
    for (let i = 0; i < waveSize; i++) {
      const step = IS_PHONE_MODE ? 380 : 220;
      setTimeout(() => spawnFloatingOrnament(), i * step);
    }
  }, IS_PHONE_MODE ? 2500 : 1600);
}

// Create random floating hearts as surprise elements
function createSurpriseHearts() {
  const container = document.getElementById('surprise-hearts');
  const heartColors = ['#4FC3F7', '#0288D1', '#81D4FA', '#29B6F6'];
  
  // Create 5-8 random hearts that appear at random intervals
  const heartCount = IS_PHONE_MODE
    ? 3 + Math.floor(Math.random() * 2)
    : (Math.random() > 0.5 ? 6 : 7);
  
  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'surprise-heart';
      
      // Random starting position at edges
      const startX = getSideClusterX();
      const startY = Math.random() * window.innerHeight;
      
      // Random end position (travel distance)
      const tx = (Math.random() - 0.5) * 200; // -100 to 100
      const ty = (Math.random() - 0.5) * 300 - 150; // upward bias
      
      heart.style.left = startX + 'px';
      heart.style.top = startY + 'px';
      heart.style.setProperty('--tx', tx + 'px');
      heart.style.setProperty('--ty', ty + 'px');
      
      const color = heartColors[Math.floor(Math.random() * heartColors.length)];
      const size = Math.random() > 0.5 ? 24 : 32;
      
      heart.innerHTML = `
        <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}">
          <path d="M12 21C12 21 3 13.5 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.5-9 13-9 13z"/>
        </svg>
      `;
      
      container.appendChild(heart);
      
      // Clean up after animation
      setTimeout(() => heart.remove(), 1800);
    }, i * (Math.random() * 800 + 300)); // Stagger appearances
  }
}

// Create hearts when page loads (as a sweet surprise)
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(createSurpriseHearts, 500);
  setTimeout(startFloatingChats, 900);
  setTimeout(startFloatingOrnaments, 520);
  initPhotoParallax();
  initBackgroundMusic();
});

// Also trigger surprise hearts at intervals while user is on the page
setInterval(() => {
  const heartChance = IS_PHONE_MODE ? 0.35 : 0.75;
  if (Math.random() < heartChance) {
    const numHearts = IS_PHONE_MODE
      ? 2 + Math.floor(Math.random() * 2) // 2-3 hearts on phone
      : Math.floor(Math.random() * 4) + 3; // 3-6 hearts
    for (let i = 0; i < numHearts; i++) {
      setTimeout(() => {
        const container = document.getElementById('surprise-hearts');
        const heart = document.createElement('div');
        heart.className = 'surprise-heart';
        
        const startX = getSideClusterX();
        const startY = -30;
        const tx = (Math.random() - 0.5) * 150;
        const ty = window.innerHeight + 100;
        
        heart.style.left = startX + 'px';
        heart.style.top = startY + 'px';
        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');
        
        const heartColors = ['#4FC3F7', '#0288D1', '#81D4FA', '#29B6F6'];
        const color = heartColors[Math.floor(Math.random() * heartColors.length)];
        const size = Math.random() > 0.5 ? 20 : 28;
        
        heart.innerHTML = `
          <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}">
            <path d="M12 21C12 21 3 13.5 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.5-9 13-9 13z"/>
          </svg>
        `;
        
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 1800);
      }, i * (IS_PHONE_MODE ? 180 : 110));
    }
  }
}, IS_PHONE_MODE ? 3200 : 1800);

// ========== MAIN BUTTON HANDLERS ==========
function handleForgive() {
  const btn = document.getElementById('btn-forgive');
  btn.textContent = '♡ Salamat, Wifey koooo! ♡';
  btn.disabled = true;

  // Enhanced header hearts animation
  const top = document.getElementById('hearts-top');
  top.innerHTML = Array(7).fill(0).map((_, i) =>
    `<span class="heart-float" style="animation-delay:${i*0.15}s">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="#0288D1">
        <path d="M12 21C12 21 3 13.5 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.5-9 13-9 13z"/>
      </svg>
    </span>`
  ).join('');

  // Confetti with more emojis
  const confetti = document.getElementById('confetti');
  confetti.textContent = '♡ ✨ ♡ ✨ ♡ ✨ ♡ ✨ ♡';
  setTimeout(() => confetti.classList.add('show'), 50);

  // Show contact section with message
  const sec = document.getElementById('contact-section');
  document.getElementById('contact-label').textContent = 'MAKIPAG-UGNAYAN KAY HAEZEL';
  document.getElementById('contact-msg').innerHTML = '♡ Salamat sa pagpapatawad lovelove ko, nandito lang po ako palagi for you. You can always contact message me po ♡';

  sec.classList.add('visible');
  setTimeout(() => sec.classList.add('show'), 50);

  // Burst of hearts from button
  createHeartBurst(btn);

  // Sweet supportive chat stream after forgiveness
  const sweetChats = [
    'Thank you, mahal. I love you so much.',
    'I promise, aalagaan at mamahalin kita lagi.',
    'Salamat sa chance, love ko. Hindi kita bibiguin.'
  ];
  sweetChats.forEach((msg, idx) => {
    setTimeout(() => spawnFloatingChat(msg), 300 + idx * 700);
  });
}

function handleTalk() {
  showGiftPage();
}

function showGiftPage() {
  const giftPage = document.getElementById('gift-page');
  const mainPage = document.querySelector('.page');
  
  if (giftPage && mainPage) {
    giftPage.classList.remove('hidden');
    mainPage.style.display = 'none';
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Heart burst effect
    const btn = document.getElementById('btn-forgive').nextElementSibling;
    if (btn) createHeartBurst(btn);
  }
}

function backToMain() {
  const giftPage = document.getElementById('gift-page');
  const mainPage = document.querySelector('.page');
  
  if (giftPage && mainPage) {
    giftPage.classList.add('hidden');
    mainPage.style.display = 'block';
    
    // Scroll to top
    window.scrollTo(0, 0);
  }
}

// ========== HEART BURST EFFECT ==========
function createHeartBurst(fromElement) {
  const rect = fromElement.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  const container = document.getElementById('surprise-hearts');
  const heartCount = 12; // Burst of 12 hearts
  const heartColors = ['#4FC3F7', '#0288D1', '#81D4FA', '#29B6F6', '#4FC3F7'];
  
  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement('div');
    heart.className = 'surprise-heart';
    
    // Radial burst pattern
    const angle = (i / heartCount) * Math.PI * 2;
    const distance = 150 + Math.random() * 100;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    
    heart.style.left = centerX + 'px';
    heart.style.top = centerY + 'px';
    heart.style.setProperty('--tx', tx + 'px');
    heart.style.setProperty('--ty', ty + 'px');
    
    const color = heartColors[i % heartColors.length];
    const size = 20 + Math.random() * 12;
    
    heart.innerHTML = `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}">
        <path d="M12 21C12 21 3 13.5 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.5-9 13-9 13z"/>
      </svg>
    `;
    
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 1800);
  }
}
