// Interactivity script - Mobile-friendly: actions happen on user tap (Haa)
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const music = document.getElementById('bgMusic');
const hint = document.getElementById('hint');

// Ensure modal is hidden initially
modal.classList.remove('show');

// YES behavior: show modal, play music, fireworks + heart burst
yesBtn.addEventListener('click', (e) => {
  // play music on user gesture (mobile friendly)
  music.currentTime = 0;
  music.play().catch(()=>{});
  // show modal after a tiny delay for dramatic effect
  setTimeout(()=> modal.classList.add('show'), 300);
  fireworkBurst();
  heartBurst();
  // special glow text after yes
  const sig = document.querySelector('.signature');
  if(sig) sig.textContent = '— Radha Bhakt ❤️  (This day will be special)';
});

// Close modal handler
if (closeModal) {
  closeModal.addEventListener('click', () => modal.classList.remove('show'));
}

// NO behavior: runaway and change hint text
let avoidCount = 0;
noBtn.addEventListener('mouseover', () => {
  avoidCount++;
  hint.innerHTML = '"Naa toh option hi nahi hai yaha 😎<br>Chalo fir se socho!"';
  noBtn.style.position = 'absolute';
  noBtn.style.left = Math.random() * 75 + '%';
  noBtn.style.top = Math.random() * 75 + '%';
  if (avoidCount > 5) {
    noBtn.innerText = 'Pakdi jaogi 😏';
  }
});
noBtn.addEventListener('click', () => {
  alert('Naa mat bol Radha ne kabhi Krishna ko nahi chhoda 😏❤️');
});

// Firework burst function
function fireworkBurst() {
  for (let i = 0; i < 30; i++) {
    const dot = document.createElement('div');
    dot.className = 'firework';
    dot.style.left = (window.innerWidth/2 + (Math.random()*300-150)) + 'px';
    dot.style.top = (window.innerHeight/2 + (Math.random()*300-150)) + 'px';
    dot.style.background = `hsl(${Math.random()*360}, 90%, 60%)`;
    dot.style.setProperty('--x', (Math.random()*400-200)+'px');
    dot.style.setProperty('--y', (Math.random()*400-200)+'px');
    document.body.appendChild(dot);
    requestAnimationFrame(()=> {
      dot.style.transform = `translate(${dot.style.getPropertyValue('--x')}, ${dot.style.getPropertyValue('--y')}) scale(0.2)`;
      dot.style.opacity = '0';
    });
    setTimeout(()=> dot.remove(), 900);
  }
}

// Heart burst
function heartBurst() {
  for (let i=0;i<20;i++){
    const h = document.createElement('div');
    h.className = 'firework';
    h.innerText = '💖';
    h.style.fontSize = (14 + Math.random()*26) + 'px';
    h.style.left = (window.innerWidth/2 + (Math.random()*240-120)) + 'px';
    h.style.top = (window.innerHeight/2 + (Math.random()*240-120)) + 'px';
    document.body.appendChild(h);
    requestAnimationFrame(()=> {
      h.style.transform = `translate(${(Math.random()*400-200)+'px'}, ${(Math.random()*400-200)+'px'}) scale(0.2)`;
      h.style.opacity = '0';
    });
    setTimeout(()=> h.remove(), 1100);
  }
}
