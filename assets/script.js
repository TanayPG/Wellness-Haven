// Wellness Haven - Interactive Features JavaScript

// Smooth scrolling for nav links
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, observerOptions);

// Observe sections
document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Mood Tracker
const moodButtons = document.querySelectorAll('.mood-btn');
let currentMood = localStorage.getItem('currentMood') || null;

moodButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove previous selection
    moodButtons.forEach(b => b.classList.remove('selected'));
    
    // Select current
    btn.classList.add('selected');
    
    // Save to localStorage
    currentMood = btn.dataset.mood;
    localStorage.setItem('currentMood', currentMood);
    localStorage.setItem('moodDate', new Date().toDateString());
    
    // Show message
    showMessage(`Thanks for sharing! You're feeling ${currentMood} today. 🌟`, 'mood');
  });
});

// Load saved mood
if (currentMood) {
  const savedBtn = document.querySelector(`[data-mood=\"${currentMood}\"]`);
  if (savedBtn) savedBtn.classList.add('selected');
}

// Breathing Exercise
let breathingInterval;
const breathingCircle = document.getElementById('breathing-circle');
const breathingText = document.getElementById('breathing-text');
const startBreathingBtn = document.getElementById('start-breathing');

function breathingExercise() {
  let phase = 0; // 0: breathe in, 1: hold, 2: breathe out
  let time = 0;
  
  breathingInterval = setInterval(() => {
    time++;
    
    if (phase === 0 && time <= 4) { // Breathe in 4s
      breathingText.textContent = 'Breathe In...';
    } else if (phase === 0 && time > 4) {
      phase = 1;
      time = 0;
      breathingText.textContent = 'Hold...';
    } else if (phase === 1 && time <= 4) { // Hold 4s
      // continue hold
    } else if (phase === 1 && time > 4) {
      phase = 2;
      time = 0;
      breathingText.textContent = 'Breathe Out...';
    } else if (phase === 2 && time <= 4) { // Breathe out 4s
      // continue out
    } else {
      // Reset cycle
      phase = 0;
      time = 0;
    }
  }, 1000);
}

startBreathingBtn?.addEventListener('click', () => {
  if (breathingInterval) {
    clearInterval(breathingInterval);
    breathingText.textContent = 'Start Breathing';
    startBreathingBtn.textContent = 'Start 4-4-4 Breathing';
  } else {
    breathingExercise();
    breathingText.textContent = 'Breathe In...';
    startBreathingBtn.textContent = 'Stop';
  }
});

// Journal
const journalInput = document.getElementById('journal-input');
const journalSaveBtn = document.getElementById('journal-save');
const journalDisplay = document.getElementById('journal-display');

journalSaveBtn?.addEventListener('click', () => {
  const entry = journalInput.value.trim();
  if (entry) {
    const entries = JSON.parse(localStorage.getItem('journal') || '[]');
    entries.unshift({
      text: entry,
      date: new Date().toLocaleDateString()
    });
    localStorage.setItem('journal', JSON.stringify(entries.slice(0, 10))); // Keep last 10
    journalInput.value = '';
    showMessage('Your thoughts are saved safely. 💙', 'journal');
    loadJournal();
  }
});

function loadJournal() {
  const entries = JSON.parse(localStorage.getItem('journal') || '[]');
  if (journalDisplay && entries.length > 0) {
    journalDisplay.innerHTML = entries.map(entry => 
      `<div class="journal-entry">${entry.date}: ${entry.text}</div>`
    ).join('');
  }
}

// Load journal on start
loadJournal();

// Goals
const goalInput = document.getElementById('goal-input');
const goalAddBtn = document.getElementById('goal-add');
const goalsList = document.getElementById('goals-list');

goalAddBtn?.addEventListener('click', () => {
  const goal = goalInput.value.trim();
  if (goal) {
    const goals = JSON.parse(localStorage.getItem('goals') || '[]');
    goals.push({
      text: goal,
      added: new Date().toLocaleDateString(),
      completed: false
    });
    localStorage.setItem('goals', JSON.stringify(goals));
    goalInput.value = '';
    showMessage('Goal added! Keep going. 🌱', 'goals');
    loadGoals();
  }
});

function loadGoals() {
  const goals = JSON.parse(localStorage.getItem('goals') || '[]');
  if (goalsList) {
    goalsList.innerHTML = goals.map((goal, index) => `
      <li>
        <span>${goal.text} <small>(${goal.added})</small></span>
        <div>
          <button onclick="toggleGoal(${index})">${goal.completed ? '✓' : '○'}</button>
          <button onclick="deleteGoal(${index})">×</button>
        </div>
      </li>
    `).join('');
  }
}

// Goal functions
function toggleGoal(index) {
  const goals = JSON.parse(localStorage.getItem('goals') || '[]');
  goals[index].completed = !goals[index].completed;
  localStorage.setItem('goals', JSON.stringify(goals));
  loadGoals();
}

function deleteGoal(index) {
  const goals = JSON.parse(localStorage.getItem('goals') || '[]');
  goals.splice(index, 1);
  localStorage.setItem('goals', JSON.stringify(goals));
  loadGoals();
}

// Random Quotes
const quotes = [
  "The best way to find joy is to be present. 🌿",
  "Small steps every day lead to big changes. 💫",
  "You are stronger than your stress. Believe it. 🌟",
  "Breathe. This moment is yours. 🕊️",
  "Joy comes to those who seek it daily. ✨",
  "Your mental health matters. Take care. 💙",
  "Progress, not perfection. You're doing great. 🌱"
];

function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

// Show message function
function showMessage(text, context) {
  // Create toast
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #42A5F5, #1976D2);
    color: white;
    padding: 15px 25px;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    z-index: 10000;
    transform: translateX(400px);
    transition: transform 0.4s ease;
    max-width: 300px;
  `;
  toast.textContent = text;
  document.body.appendChild(toast);
  
  // Animate in
  requestAnimationFrame(() => toast.style.transform = 'translateX(0)');
  
  // Remove after 3s
  setTimeout(() => {
    toast.style.transform = 'translateX(400px)';
    setTimeout(() => document.body.removeChild(toast), 400);
  }, 3000);
}

// Update quote every 30s
setInterval(() => {
  const quoteEl = document.getElementById('daily-quote');
  if (quoteEl) quoteEl.textContent = getRandomQuote();
}, 30000);

// Load goals on start
loadGoals();
