const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContainer = document.getElementById('questionContainer');
const celebrationContainer = document.getElementById('celebrationContainer');

// Track if we should move the No button
let shouldMove = true;
let hasMovedBefore = false;

// Function to move the No button away from cursor
function moveNoButton(e) {
    if (!shouldMove) return;
    
    const noRect = noBtn.getBoundingClientRect();
    const noCenterX = noRect.left + noRect.width / 2;
    const noCenterY = noRect.top + noRect.height / 2;
    
    const cursorX = e.clientX;
    const cursorY = e.clientY;
    
    // Calculate distance between cursor and button
    const deltaX = noCenterX - cursorX;
    const deltaY = noCenterY - cursorY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    // If cursor is close to the button, move it away
    if (distance < 150) {
        // Make button absolutely positioned on first move
        if (!hasMovedBefore) {
            noBtn.style.position = 'absolute';
            hasMovedBefore = true;
        }
        
        // Calculate new position
        const angle = Math.atan2(deltaY, deltaX);
        const moveDistance = 150;
        
        let newX = noCenterX + Math.cos(angle) * moveDistance;
        let newY = noCenterY + Math.sin(angle) * moveDistance;
        
        // Keep button within viewport bounds
        const maxX = window.innerWidth - noRect.width;
        const maxY = window.innerHeight - noRect.height;
        
        newX = Math.max(0, Math.min(newX - noRect.width / 2, maxX));
        newY = Math.max(0, Math.min(newY - noRect.height / 2, maxY));
        
        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';
    }
}

// Add mousemove listener to track cursor
document.addEventListener('mousemove', moveNoButton);

// Also move on touch for mobile devices
document.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    moveNoButton({
        clientX: touch.clientX,
        clientY: touch.clientY
    });
});

// When Yes is clicked, show celebration
yesBtn.addEventListener('click', () => {
    shouldMove = false;
    questionContainer.style.display = 'none';
    celebrationContainer.classList.remove('hidden');
    
    // Create confetti effect
    createConfetti();
});

// Also handle if someone manages to click No (shouldn't happen, but just in case)
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    noBtn.style.position = 'absolute';
    // Just move it far away
    noBtn.style.left = Math.random() * (window.innerWidth - 200) + 'px';
    noBtn.style.top = Math.random() * (window.innerHeight - 100) + 'px';
});

// Function to create confetti
function createConfetti() {
    const colors = ['#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.animationDelay = (Math.random() * 0.5) + 's';
            
            celebrationContainer.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 30);
    }
}
