// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const closeSignupModal = document.getElementById('closeSignupModal');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Modal Functions
function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Event Listeners
loginBtn.addEventListener('click', () => {
    openModal(loginModal);
});

signupBtn.addEventListener('click', () => {
    openModal(signupModal);
});

closeLoginModal.addEventListener('click', () => {
    closeModal(loginModal);
});

closeSignupModal.addEventListener('click', () => {
    closeModal(signupModal);
});

// Close modal when clicking outside
loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        closeModal(loginModal);
    }
});

signupModal.addEventListener('click', (e) => {
    if (e.target === signupModal) {
        closeModal(signupModal);
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (loginModal.classList.contains('active')) {
            closeModal(loginModal);
        }
        if (signupModal.classList.contains('active')) {
            closeModal(signupModal);
        }
    }
});

// Form Submissions
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // 여기에 실제 로그인 로직을 구현하세요
    console.log('로그인 시도:', { email, password });
    alert('로그인 기능은 백엔드와 연동이 필요합니다.');
    
    // 로그인 성공 시 모달 닫기
    // closeModal(loginModal);
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    // 여기에 실제 회원가입 로직을 구현하세요
    console.log('회원가입 시도:', { name, email, password });
    alert('회원가입 기능은 백엔드와 연동이 필요합니다.');
    
    // 회원가입 성공 시 모달 닫기
    // closeModal(signupModal);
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

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Cosmo 습관 형성 플랫폼이 로드되었습니다.');
});
