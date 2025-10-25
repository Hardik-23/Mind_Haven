// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Tips Carousel
let currentTip = 0;
const tipCards = document.querySelectorAll('.tip-card');
const totalTips = tipCards.length;

function showTip(index) {
    tipCards.forEach(card => card.classList.remove('active'));
    tipCards[index].classList.add('active');
}

function changeTip(direction) {
    currentTip += direction;
    if (currentTip >= totalTips) {
        currentTip = 0;
    } else if (currentTip < 0) {
        currentTip = totalTips - 1;
    }
    showTip(currentTip);
}

// Auto-advance tips carousel
setInterval(() => {
    changeTip(1);
}, 5000);

// Breathing Exercise Tool
function startBreathingExercise() {
    const modal = createModal('Breathing Exercise', `
        <div class="breathing-exercise">
            <div class="breathing-circle" id="breathingCircle">
                <div class="breathing-text" id="breathingText">Click Start to Begin</div>
            </div>
            <div class="breathing-controls">
                <button id="startBreathing" class="btn btn-primary">Start</button>
                <button id="stopBreathing" class="btn btn-secondary" style="display: none;">Stop</button>
            </div>
            <div class="breathing-instructions">
                <p>Follow the circle's expansion and contraction. Breathe in as it grows, breathe out as it shrinks.</p>
            </div>
        </div>
    `);
    
    const breathingCircle = document.getElementById('breathingCircle');
    const breathingText = document.getElementById('breathingText');
    const startBtn = document.getElementById('startBreathing');
    const stopBtn = document.getElementById('stopBreathing');
    
    let isBreathing = false;
    let breathingInterval;
    
    startBtn.addEventListener('click', () => {
        isBreathing = true;
        startBtn.style.display = 'none';
        stopBtn.style.display = 'inline-flex';
        
        let phase = 'inhale';
        let count = 0;
        
        breathingInterval = setInterval(() => {
            if (phase === 'inhale') {
                breathingText.textContent = 'Breathe In';
                breathingCircle.style.transform = 'scale(1.2)';
                breathingCircle.style.backgroundColor = '#4A90E2';
                count++;
                if (count >= 4) {
                    phase = 'hold';
                    count = 0;
                }
            } else if (phase === 'hold') {
                breathingText.textContent = 'Hold';
                breathingCircle.style.backgroundColor = '#7ED321';
                count++;
                if (count >= 4) {
                    phase = 'exhale';
                    count = 0;
                }
            } else if (phase === 'exhale') {
                breathingText.textContent = 'Breathe Out';
                breathingCircle.style.transform = 'scale(1)';
                breathingCircle.style.backgroundColor = '#F5A623';
                count++;
                if (count >= 6) {
                    phase = 'inhale';
                    count = 0;
                }
            }
        }, 1000);
    });
    
    stopBtn.addEventListener('click', () => {
        isBreathing = false;
        clearInterval(breathingInterval);
        breathingCircle.style.transform = 'scale(1)';
        breathingCircle.style.backgroundColor = '#E9ECEF';
        breathingText.textContent = 'Exercise Complete';
        startBtn.style.display = 'inline-flex';
        stopBtn.style.display = 'none';
    });
}

// Mood Tracker Tool
function openMoodTracker() {
    const modal = createModal('Mood Tracker', `
        <div class="mood-tracker">
            <div class="mood-selector">
                <h3>How are you feeling today?</h3>
                <div class="mood-options">
                    <button class="mood-btn" data-mood="excellent">�� Excellent</button>
                    <button class="mood-btn" data-mood="good">😌 Good</button>
                    <button class="mood-btn" data-mood="okay">😐 Okay</button>
                    <button class="mood-btn" data-mood="poor">😔 Poor</button>
                    <button class="mood-btn" data-mood="terrible">😢 Terrible</button>
                </div>
            </div>
            <div class="mood-notes">
                <h4>Add a note (optional)</h4>
                <textarea id="moodNote" placeholder="What's contributing to your mood today?"></textarea>
            </div>
            <div class="mood-actions">
                <button id="saveMood" class="btn btn-primary">Save Mood</button>
                <button id="viewHistory" class="btn btn-secondary">View History</button>
            </div>
            <div id="moodHistory" class="mood-history" style="display: none;">
                <h4>Your Mood History</h4>
                <div id="moodEntries"></div>
            </div>
        </div>
    `);
    
    const moodButtons = document.querySelectorAll('.mood-btn');
    const saveBtn = document.getElementById('saveMood');
    const viewHistoryBtn = document.getElementById('viewHistory');
    const moodHistory = document.getElementById('moodHistory');
    const moodEntries = document.getElementById('moodEntries');
    
    let selectedMood = null;
    let moodData = JSON.parse(localStorage.getItem('moodData') || '[]');
    
    moodButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            moodButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedMood = btn.dataset.mood;
        });
    });
    
    saveBtn.addEventListener('click', () => {
        if (selectedMood) {
            const note = document.getElementById('moodNote').value;
            const entry = {
                date: new Date().toISOString(),
                mood: selectedMood,
                note: note
            };
            moodData.unshift(entry);
            localStorage.setItem('moodData', JSON.stringify(moodData));
            alert('Mood saved successfully!');
        } else {
            alert('Please select a mood first.');
        }
    });
    
    viewHistoryBtn.addEventListener('click', () => {
        moodHistory.style.display = moodHistory.style.display === 'none' ? 'block' : 'none';
        if (moodHistory.style.display === 'block') {
            displayMoodHistory();
        }
    });
    
    function displayMoodHistory() {
        moodEntries.innerHTML = moodData.slice(0, 10).map(entry => `
            <div class="mood-entry">
                <div class="mood-date">${new Date(entry.date).toLocaleDateString()}</div>
                <div class="mood-value">${entry.mood}</div>
                ${entry.note ? `<div class="mood-note">${entry.note}</div>` : ''}
            </div>
        `).join('');
    }
}

// Meditation Tool
function startMeditation() {
    const modal = createModal('Mindfulness Meditation', `
        <div class="meditation-session">
            <div class="meditation-timer">
                <div class="timer-circle" id="timerCircle">
                    <div class="timer-text" id="timerText">5:00</div>
                </div>
            </div>
            <div class="meditation-controls">
                <button id="startMeditation" class="btn btn-primary">Start Meditation</button>
                <button id="pauseMeditation" class="btn btn-secondary" style="display: none;">Pause</button>
                <button id="stopMeditation" class="btn btn-secondary" style="display: none;">Stop</button>
            </div>
            <div class="meditation-instructions">
                <p>Find a comfortable position. Close your eyes and focus on your breathing. Let thoughts come and go without judgment.</p>
            </div>
            <div class="meditation-settings">
                <label>Duration (minutes):</label>
                <select id="meditationDuration">
                    <option value="5">5 minutes</option>
                    <option value="10">10 minutes</option>
                    <option value="15">15 minutes</option>
                    <option value="20">20 minutes</option>
                </select>
            </div>
        </div>
    `);
    
    const timerCircle = document.getElementById('timerCircle');
    const timerText = document.getElementById('timerText');
    const startBtn = document.getElementById('startMeditation');
    const pauseBtn = document.getElementById('pauseMeditation');
    const stopBtn = document.getElementById('stopMeditation');
    const durationSelect = document.getElementById('meditationDuration');
    
    let meditationInterval;
    let timeLeft = 5 * 60; // 5 minutes in seconds
    let isPaused = false;
    
    startBtn.addEventListener('click', () => {
        timeLeft = parseInt(durationSelect.value) * 60;
        startMeditationSession();
    });
    
    pauseBtn.addEventListener('click', () => {
        if (isPaused) {
            startMeditationSession();
        } else {
            clearInterval(meditationInterval);
            isPaused = true;
            pauseBtn.textContent = 'Resume';
        }
    });
    
    stopBtn.addEventListener('click', () => {
        clearInterval(meditationInterval);
        resetMeditation();
    });
    
    function startMeditationSession() {
        isPaused = false;
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'inline-flex';
        stopBtn.style.display = 'inline-flex';
        
        meditationInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimer();
            } else {
                clearInterval(meditationInterval);
                alert('Meditation session complete! Well done!');
                resetMeditation();
            }
        }, 1000);
    }
    
    function updateTimer() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerText.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        // Change color as time runs out
        if (timeLeft < 60) {
            timerCircle.style.borderColor = '#F5A623';
        } else if (timeLeft < 120) {
            timerCircle.style.borderColor = '#7ED321';
        }
    }
    
    function resetMeditation() {
        clearInterval(meditationInterval);
        timeLeft = parseInt(durationSelect.value) * 60;
        timerText.textContent = `${Math.floor(timeLeft / 60)}:00`;
        startBtn.style.display = 'inline-flex';
        pauseBtn.style.display = 'none';
        stopBtn.style.display = 'none';
        pauseBtn.textContent = 'Pause';
        timerCircle.style.borderColor = '#4A90E2';
    }
}

// Self-Care Planner Tool
function openSelfCarePlanner() {
    const modal = createModal('Self-Care Planner', `
        <div class="self-care-planner">
            <div class="planner-header">
                <h3>Plan Your Self-Care Activities</h3>
                <p>Choose activities that help you feel refreshed and balanced.</p>
            </div>
            <div class="activity-categories">
                <div class="category">
                    <h4>Physical</h4>
                    <div class="activity-options">
                        <label><input type="checkbox" value="exercise"> Exercise</label>
                        <label><input type="checkbox" value="walk"> Take a walk</label>
                        <label><input type="checkbox" value="stretch"> Stretch</label>
                        <label><input type="checkbox" value="sleep"> Get enough sleep</label>
                    </div>
                </div>
                <div class="category">
                    <h4>Mental</h4>
                    <div class="activity-options">
                        <label><input type="checkbox" value="read"> Read a book</label>
                        <label><input type="checkbox" value="journal"> Journal</label>
                        <label><input type="checkbox" value="meditate"> Meditate</label>
                        <label><input type="checkbox" value="learn"> Learn something new</label>
                    </div>
                </div>
                <div class="category">
                    <h4>Emotional</h4>
                    <div class="activity-options">
                        <label><input type="checkbox" value="connect"> Connect with friends</label>
                        <label><input type="checkbox" value="gratitude"> Practice gratitude</label>
                        <label><input type="checkbox" value="hobby"> Do a hobby</label>
                        <label><input type="checkbox" value="music"> Listen to music</label>
                    </div>
                </div>
            </div>
            <div class="planner-actions">
                <button id="savePlan" class="btn btn-primary">Save Plan</button>
                <button id="viewPlan" class="btn btn-secondary">View Today's Plan</button>
            </div>
            <div id="todayPlan" class="today-plan" style="display: none;">
                <h4>Today's Self-Care Plan</h4>
                <div id="planItems"></div>
            </div>
        </div>
    `);
    
    const saveBtn = document.getElementById('savePlan');
    const viewBtn = document.getElementById('viewPlan');
    const todayPlan = document.getElementById('todayPlan');
    const planItems = document.getElementById('planItems');
    
    let selfCareData = JSON.parse(localStorage.getItem('selfCareData') || '{}');
    const today = new Date().toDateString();
    
    saveBtn.addEventListener('click', () => {
        const selectedActivities = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
            .map(input => input.value);
        
        selfCareData[today] = selectedActivities;
        localStorage.setItem('selfCareData', JSON.stringify(selfCareData));
        alert('Self-care plan saved!');
    });
    
    viewBtn.addEventListener('click', () => {
        todayPlan.style.display = todayPlan.style.display === 'none' ? 'block' : 'none';
        if (todayPlan.style.display === 'block') {
            displayTodayPlan();
        }
    });
    
    function displayTodayPlan() {
        const todayActivities = selfCareData[today] || [];
        if (todayActivities.length === 0) {
            planItems.innerHTML = '<p>No activities planned for today. Create a plan above!</p>';
        } else {
            planItems.innerHTML = todayActivities.map(activity => 
                `<div class="plan-item">✓ ${activity}</div>`
            ).join('');
        }
    }
}

// Modal Creation Helper
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    return modal;
}

// Add CSS for modals and tools
const style = document.createElement('style');
style.textContent = `
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    }
    
    .modal-content {
        background: white;
        border-radius: 1rem;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1.5rem;
        border-bottom: 1px solid #E9ECEF;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #6C757D;
    }
    
    .modal-body {
        padding: 1.5rem;
    }
    
    .breathing-circle {
        width: 200px;
        height: 200px;
        border-radius: 50%;
        background: #E9ECEF;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 2rem;
        transition: all 4s ease-in-out;
        border: 4px solid #4A90E2;
    }
    
    .breathing-text {
        font-size: 1.25rem;
        font-weight: 600;
        color: #2C3E50;
    }
    
    .breathing-controls {
        text-align: center;
        margin-bottom: 1rem;
    }
    
    .breathing-instructions {
        text-align: center;
        color: #6C757D;
    }
    
    .mood-options {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 1rem;
        margin: 1rem 0;
    }
    
    .mood-btn {
        padding: 1rem;
        border: 2px solid #E9ECEF;
        background: white;
        border-radius: 0.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .mood-btn:hover {
        border-color: #4A90E2;
    }
    
    .mood-btn.selected {
        border-color: #4A90E2;
        background: #F8F9FA;
    }
    
    .mood-notes textarea {
        width: 100%;
        padding: 0.75rem;
        border: 2px solid #E9ECEF;
        border-radius: 0.5rem;
        resize: vertical;
        font-family: inherit;
    }
    
    .mood-actions {
        display: flex;
        gap: 1rem;
        margin-top: 1rem;
    }
    
    .mood-entry {
        background: #F8F9FA;
        padding: 1rem;
        border-radius: 0.5rem;
        margin-bottom: 0.5rem;
    }
    
    .timer-circle {
        width: 200px;
        height: 200px;
        border-radius: 50%;
        border: 4px solid #4A90E2;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 2rem;
        transition: border-color 0.3s ease;
    }
    
    .timer-text {
        font-size: 2rem;
        font-weight: 700;
        color: #2C3E50;
    }
    
    .meditation-controls {
        text-align: center;
        margin-bottom: 1rem;
    }
    
    .meditation-instructions {
        text-align: center;
        color: #6C757D;
        margin-bottom: 1rem;
    }
    
    .meditation-settings {
        text-align: center;
    }
    
    .meditation-settings select {
        padding: 0.5rem;
        border: 2px solid #E9ECEF;
        border-radius: 0.5rem;
        margin-left: 0.5rem;
    }
    
    .activity-categories {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 1rem;
        margin: 1rem 0;
    }
    
    .category h4 {
        margin-bottom: 0.5rem;
        color: #2C3E50;
    }
    
    .activity-options {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .activity-options label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
    }
    
    .planner-actions {
        display: flex;
        gap: 1rem;
        margin-top: 1rem;
    }
    
    .plan-item {
        background: #F8F9FA;
        padding: 0.75rem;
        border-radius: 0.5rem;
        margin-bottom: 0.5rem;
    }
`;
document.head.appendChild(style);

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});
