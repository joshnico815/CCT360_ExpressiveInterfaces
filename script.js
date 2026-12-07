// Stage 1: Scene navigation/transitions
const scenes = document.querySelectorAll('.scene');
const sceneCount = document.getElementById('sceneCount');
let currentScene = 0;

function showScene(next) {
  if (next < 0 || next >= scenes.length || next === currentScene) return;
  const oldScene = scenes[currentScene];
  oldScene.classList.add('leaving');
  setTimeout(() => { oldScene.classList.remove('active', 'leaving'); scenes[next].classList.add('active'); }, 350);
  currentScene = next;
  sceneCount.textContent = String(next + 1).padStart(2, '0') + ' / 05';
}

document.getElementById('enterButton').addEventListener('click', () => showScene(1));


// Stage 2: The drifting flower follows the pointer; STAY fades as it moves away
const butterfly = document.getElementById('butterfly');
const distanceScene = document.getElementById('distance');
const vanishingWord = document.getElementById('vanishingWord');

distanceScene.addEventListener('pointermove', event => {
  if (currentScene !== 1) return;
  const rect = distanceScene.getBoundingClientRect();
  const x = event.clientX - rect.left, y = event.clientY - rect.top;
  butterfly.style.left = Math.min(Math.max(x + 22, 25), rect.width - 65) + 'px';
  butterfly.style.top = Math.min(Math.max(y - 18, 80), rect.height - 80) + 'px';
  vanishingWord.style.opacity = Math.max(.04, 1 - Math.abs(x - rect.width / 2) / (rect.width * .65));
  vanishingWord.style.transform = `translateX(${(x - rect.width / 2) * .04}px)`;
});

butterfly.addEventListener('click', () => {
  butterfly.textContent = butterfly.textContent === '✿' ? '✧' : '✿';
  butterfly.animate([{transform:'scale(1)'},{transform:'scale(1.5) rotate(25deg)'},{transform:'scale(1)'}], {duration:350});
});


// Stage 3: Each memory card reveals a different piece of text
const memoryMessage = document.getElementById('memoryMessage');
const memoryCards = document.querySelectorAll('.memory');

memoryCards.forEach(card => card.addEventListener('click', () => {
  memoryCards.forEach(item => item.classList.remove('selected'));
  card.classList.add('selected');
  memoryMessage.textContent = card.dataset.message;
  memoryMessage.animate([{opacity:0, transform:'translate(-50%, 10px)'},{opacity:1, transform:'translate(-50%, 0)'}], {duration:450});
}));


// Stage 4: Dragging or tapping a word releases it from the scene.
const driftItems = document.querySelectorAll('.drift-item');
const lettingNote = document.getElementById('lettingNote');
let releasedCount = 0;

function releaseItem(item) {
  if (item.classList.contains('released')) return;
  item.classList.add('released'); item.style.opacity = '0'; item.style.pointerEvents = 'none';
  item.style.transform = 'translateY(-90px) scale(.6) rotate(18deg)';
  releasedCount++; lettingNote.textContent = releasedCount + ' / 4 released';
}

driftItems.forEach(item => {
  let startX = 0, startY = 0, moved = false;
  item.addEventListener('pointerdown', event => { startX = event.clientX; startY = event.clientY; moved = false; item.setPointerCapture(event.pointerId); });
  item.addEventListener('pointermove', event => {
    if (!item.hasPointerCapture(event.pointerId)) return;
    const dx = event.clientX - startX, dy = event.clientY - startY;
    if (Math.abs(dx) + Math.abs(dy) > 8) moved = true;
    item.style.translate = `${dx}px ${dy}px`;
  });
  item.addEventListener('pointerup', () => { item.style.translate = ''; releaseItem(item); });
  item.addEventListener('pointercancel', () => { item.style.translate = ''; });
});

document.querySelectorAll('[data-next]').forEach(button => button.addEventListener('click', () => {
  showScene(Array.from(scenes).findIndex(scene => scene.id === button.dataset.next));
}));

// Stage 5: Floating light particles
const particleField = document.getElementById('particles');

for (let i = 0; i < 24; i++) {
  const particle = document.createElement('span'); 
  particle.className = 'particle';
  particle.style.left = Math.random() * 100 + '%'; particle.style.top = (45 + Math.random() * 60) + '%';
  particle.style.animationDelay = Math.random() * 7 + 's'; particle.style.animationDuration = 5 + Math.random() * 6 + 's';
  particleField.appendChild(particle);
}

document.getElementById('replayButton').addEventListener('click', () => {
  driftItems.forEach(item => { item.classList.remove('released'); item.style.opacity = '1'; item.style.pointerEvents = 'auto'; item.style.transform = ''; item.style.translate = ''; });
  releasedCount = 0; lettingNote.textContent = '0 / 4 released';
  memoryCards.forEach(item => item.classList.remove('selected'));
  memoryMessage.innerHTML = 'Choose a fragment<br>to uncover its memory.';
  showScene(0);
});

// Background music controls
const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

// Start music when entering the webpage
document.getElementById("enterButton").addEventListener("click", () => {
  backgroundMusic.play()
    .then(() => {
      musicPlaying = true;
      musicToggle.textContent = "MUSIC: ON";
    })
    .catch(() => {
      musicToggle.textContent = "MUSIC: OFF";
    });
});

// Allow users to turn music on and off
musicToggle.addEventListener("click", () => {
  if (musicPlaying) {
    backgroundMusic.pause();
    musicPlaying = false;
    musicToggle.textContent = "MUSIC: OFF";
  } else {
    backgroundMusic.play();
    musicPlaying = true;
    musicToggle.textContent = "MUSIC: ON";
  }
});




