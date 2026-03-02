// login.js — Coursify-FUTO

(function () {
  const VALID_USER = 'nonso';
  const VALID_PASS = 'nonso';

  // Toast
  function showToast(msg, type = 'info', duration = 3500) {
    const container = document.getElementById('toast-container');
    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span class="toast-msg">${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('hide');
      toast.addEventListener('animationend', () => toast.remove());
    }, duration);
  }

  // Toggle password visibility
  const toggleBtn = document.getElementById('toggle-pass');
  const passwordInput = document.getElementById('password');
  toggleBtn.addEventListener('click', () => {
    const isPass = passwordInput.type === 'password';
    passwordInput.type = isPass ? 'text' : 'password';
    toggleBtn.innerHTML = isPass ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
  });

  // Login
  document.getElementById('login-btn').addEventListener('click', handleLogin);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleLogin();
  });

  function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    const userInput  = document.getElementById('username');
    const passInput  = document.getElementById('password');

    // Clear previous errors
    userInput.classList.remove('error');
    passInput.classList.remove('error');

    if (!username) {
      userInput.classList.add('error');
      showToast('Please enter your username.', 'error');
      return;
    }
    if (!password) {
      passInput.classList.add('error');
      showToast('Please enter your password.', 'error');
      return;
    }

    if (username === VALID_USER && password === VALID_PASS) {
      sessionStorage.setItem('cf_user', username);
      showToast('Login successful! Redirecting...', 'success', 1800);
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1800);
    } else {
      userInput.classList.add('error');
      passInput.classList.add('error');
      showToast('Invalid username or password. Please try again.', 'error');
      passInput.value = '';
    }
  }

  // Redirect if already logged in
  if (sessionStorage.getItem('cf_user')) {
    window.location.href = 'dashboard.html';
  }
})();
