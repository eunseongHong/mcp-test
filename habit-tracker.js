// Modal functionality
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const closeSignupModal = document.getElementById('closeSignupModal');

// Open login modal
loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close login modal
closeLoginModal.addEventListener('click', () => {
    loginModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Open signup modal
signupBtn.addEventListener('click', () => {
    signupModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close signup modal
closeSignupModal.addEventListener('click', () => {
    signupModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close modal when clicking overlay
loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

signupModal.addEventListener('click', (e) => {
    if (e.target === signupModal) {
        signupModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Form submissions
const loginForm = loginModal.querySelector('.auth-form');
const signupForm = signupModal.querySelector('.auth-form');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('로그인 기능이 실행됩니다.');
    loginModal.classList.remove('active');
    document.body.style.overflow = '';
    // 여기에 실제 로그인 로직을 추가할 수 있습니다
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('회원 가입 기능이 실행됩니다.');
    signupModal.classList.remove('active');
    document.body.style.overflow = '';
    // 여기에 실제 회원 가입 로직을 추가할 수 있습니다
});

// Add Habit Modal
const addHabitBtn = document.getElementById('addHabitBtn');
const addHabitModal = document.getElementById('addHabitModal');
const closeAddHabitModal = document.getElementById('closeAddHabitModal');
const addHabitForm = document.getElementById('addHabitForm');
const habitsGrid = document.getElementById('habitsGrid');

// Open add habit modal
addHabitBtn.addEventListener('click', () => {
    addHabitModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close add habit modal
closeAddHabitModal.addEventListener('click', () => {
    addHabitModal.classList.remove('active');
    document.body.style.overflow = '';
});

addHabitModal.addEventListener('click', (e) => {
    if (e.target === addHabitModal) {
        addHabitModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Add new habit
addHabitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const habitName = document.getElementById('habitName').value;
    const habitGoal = parseInt(document.getElementById('habitGoal').value);

    // Create new habit card
    const habitCard = document.createElement('div');
    habitCard.className = 'habit-card';
    habitCard.innerHTML = `
        <div class="habit-header">
            <h3 class="habit-name">${habitName}</h3>
            <button class="btn-edit">수정</button>
        </div>
        <div class="habit-progress">
            <div class="progress-bar">
                <div class="progress-fill" style="width: 0%"></div>
            </div>
            <span class="progress-text">0일 / ${habitGoal}일</span>
        </div>
        <div class="habit-streak">
            <span class="streak-icon">🔥</span>
            <span class="streak-text">연속 0일</span>
        </div>
    `;

    habitsGrid.appendChild(habitCard);
    
    // Reset form and close modal
    addHabitForm.reset();
    addHabitModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const activeModals = document.querySelectorAll('.modal-overlay.active');
        activeModals.forEach(modal => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
});

// Smooth scroll for navigation links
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






