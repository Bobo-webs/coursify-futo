// dashboard.js — Coursify-FUTO (shared for all dashboard pages)

// ── AUTH GUARD ──
(function () {
  if (!sessionStorage.getItem('cf_user')) {
    window.location.href = 'login.html';
  }
})();

// ── TOAST ──
function showToast(msg, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span class="toast-msg">${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hide');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, duration);
}

// ── SIGN OUT ──
function signOut() {
  sessionStorage.removeItem('cf_user');
  showToast('You have been signed out. Goodbye!', 'info', 1500);
  setTimeout(() => window.location.href = 'login.html', 1500);
}

// ── ACTIVE NAV ──
function setActiveNav() {
  const page = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item').forEach(item => {
    const href = item.getAttribute('href');
    if (href && page.includes(href.split('.')[0])) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

// ── COURSE DATA ──
const COURSES = {
  100: {
    harmattan: [
      { code: 'CSC101', name: 'Introduction to Computer Science', units: 3 },
      { code: 'CSC103', name: 'Logic and Problem Solving', units: 2 },
      { code: 'CSC105', name: 'Computer Appreciation & Software Tools', units: 2 },
      { code: 'CSC107', name: 'Elementary Mathematics for Computing', units: 4 },
      { code: 'CSC109', name: 'Introduction to Programming', units: 3 },
      { code: 'CSC111', name: 'History and Philosophy of Science', units: 1 },
      { code: 'CSC113', name: 'Use of English I', units: 2 },
      { code: 'CSC115', name: 'Basic Science Laboratory', units: 1 },
      { code: 'CSC117', name: 'Study Skills and Techniques', units: 1 },
      { code: 'CSC119', name: 'Communication in Science', units: 2 },
      { code: 'CSC121', name: 'Introduction to Statistics', units: 2 },
      { code: 'CSC123', name: 'Technical Drawing & Descriptive Geometry', units: 1 },
    ],
    rain: [
      { code: 'CSC102', name: 'Introduction to Algorithms', units: 3 },
      { code: 'CSC104', name: 'Computer Hardware Fundamentals', units: 2 },
      { code: 'CSC106', name: 'Discrete Mathematics I', units: 3 },
      { code: 'CSC108', name: 'Use of English II', units: 2 },
      { code: 'CSC110', name: 'Introduction to Web Technologies', units: 2 },
      { code: 'CSC112', name: 'Calculus I', units: 3 },
      { code: 'CSC114', name: 'Introduction to Databases', units: 2 },
      { code: 'CSC116', name: 'Social & Professional Issues in Computing', units: 1 },
      { code: 'CSC118', name: 'Entrepreneurship I', units: 1 },
      { code: 'CSC120', name: 'Programming Practice (Lab)', units: 2 },
      { code: 'CSC122', name: 'Fundamentals of Electronics', units: 2 },
      { code: 'CSC124', name: 'Numerical Methods I', units: 1 },
    ]
  },
  200: {
    harmattan: [
      { code: 'CSC201', name: 'Data Structures and Algorithms', units: 3 },
      { code: 'CSC203', name: 'Object-Oriented Programming', units: 4 },
      { code: 'CSC205', name: 'Computer Organization & Architecture', units: 3 },
      { code: 'CSC207', name: 'Operating Systems I', units: 2 },
      { code: 'CSC209', name: 'Calculus II', units: 2 },
      { code: 'CSC211', name: 'Discrete Mathematics II', units: 3 },
      { code: 'CSC213', name: 'Database Management Systems', units: 2 },
      { code: 'CSC215', name: 'Web Programming I', units: 2 },
      { code: 'CSC217', name: 'Technical Report Writing', units: 1 },
      { code: 'CSC219', name: 'Linear Algebra & Matrices', units: 2 },
      { code: 'CSC221', name: 'IT Ethics & Cyberlaw', units: 1 },
      { code: 'CSC223', name: 'Introduction to Digital Systems', units: 1 },
    ],
    rain: [
      { code: 'CSC202', name: 'Systems Programming', units: 3 },
      { code: 'CSC204', name: 'Computer Graphics Fundamentals', units: 2 },
      { code: 'CSC206', name: 'Statistical Methods for Computing', units: 3 },
      { code: 'CSC208', name: 'Operating Systems II', units: 2 },
      { code: 'CSC210', name: 'Software Engineering I', units: 3 },
      { code: 'CSC212', name: 'Web Programming II', units: 2 },
      { code: 'CSC214', name: 'Principles of Programming Languages', units: 2 },
      { code: 'CSC216', name: 'Digital Logic Design', units: 2 },
      { code: 'CSC218', name: 'Entrepreneurship II', units: 1 },
      { code: 'CSC220', name: 'Introduction to Networking', units: 2 },
      { code: 'CSC222', name: 'Human-Computer Interaction', units: 1 },
      { code: 'CSC224', name: 'Compiler Theory Introduction', units: 1 },
    ]
  },
  300: {
    harmattan: [
      { code: 'CSC301', name: 'Design and Analysis of Algorithms', units: 3 },
      { code: 'CSC303', name: 'Theory of Computation', units: 3 },
      { code: 'CSC305', name: 'Software Engineering II', units: 2 },
      { code: 'CSC307', name: 'Computer Networks I', units: 3 },
      { code: 'CSC309', name: 'Artificial Intelligence I', units: 2 },
      { code: 'CSC311', name: 'Database Systems Design', units: 2 },
      { code: 'CSC313', name: 'Mobile Application Development', units: 2 },
      { code: 'CSC315', name: 'Research Methods in Computing', units: 2 },
      { code: 'CSC317', name: 'Programming Paradigms', units: 3 },
      { code: 'CSC319', name: 'Computer Networks Lab', units: 1 },
      { code: 'CSC321', name: 'Technical Communication', units: 1 },
      { code: 'CSC323', name: 'Introduction to Cybersecurity', units: 2 },
    ],
    rain: [
      { code: 'CSC302', name: 'Compiler Design & Construction', units: 3 },
      { code: 'CSC304', name: 'Computer Networks II', units: 2 },
      { code: 'CSC306', name: 'Distributed Systems', units: 3 },
      { code: 'CSC308', name: 'Artificial Intelligence II', units: 2 },
      { code: 'CSC310', name: 'Advanced Database Systems', units: 3 },
      { code: 'CSC312', name: 'Numerical Analysis', units: 2 },
      { code: 'CSC314', name: 'Software Project Management', units: 2 },
      { code: 'CSC316', name: 'Human-Computer Interaction II', units: 2 },
      { code: 'CSC318', name: 'Information Systems Security', units: 2 },
      { code: 'CSC320', name: 'Industrial Training Prep', units: 1 },
      { code: 'CSC322', name: 'Cloud Computing Fundamentals', units: 2 },
      { code: 'CSC324', name: 'E-Commerce Systems', units: 1 },
    ]
  },
  400: {
    harmattan: [
      { code: 'CSC401', name: 'Machine Learning Fundamentals', units: 3 },
      { code: 'CSC403', name: 'Advanced Software Engineering', units: 2 },
      { code: 'CSC405', name: 'Cryptography and Network Security', units: 3 },
      { code: 'CSC407', name: 'Parallel and Distributed Computing', units: 3 },
      { code: 'CSC409', name: 'Computer Vision', units: 2 },
      { code: 'CSC411', name: 'Big Data Technologies', units: 2 },
      { code: 'CSC413', name: 'Final Year Project I', units: 3 },
      { code: 'CSC415', name: 'IoT Systems Design', units: 2 },
      { code: 'CSC417', name: 'Blockchain Technology', units: 2 },
      { code: 'CSC419', name: 'Advanced Web Development', units: 2 },
      { code: 'CSC421', name: 'Data Visualization', units: 1 },
      { code: 'CSC423', name: 'Seminar in Computer Science', units: 1 },
    ],
    rain: [
      { code: 'CSC402', name: 'Natural Language Processing', units: 3 },
      { code: 'CSC404', name: 'Deep Learning & Neural Networks', units: 3 },
      { code: 'CSC406', name: 'Wireless and Mobile Networks', units: 2 },
      { code: 'CSC408', name: 'Embedded Systems Programming', units: 2 },
      { code: 'CSC410', name: 'Cloud Architecture & DevOps', units: 3 },
      { code: 'CSC412', name: 'Final Year Project II', units: 3 },
      { code: 'CSC414', name: 'Software Testing & Quality Assurance', units: 2 },
      { code: 'CSC416', name: 'Advanced Algorithms & Complexity', units: 2 },
      { code: 'CSC418', name: 'Augmented & Virtual Reality', units: 2 },
      { code: 'CSC420', name: 'IT Project Management', units: 2 },
      { code: 'CSC422', name: 'Digital Forensics', units: 1 },
      { code: 'CSC424', name: 'Professional Practice', units: 1 },
    ]
  },
  500: {
    harmattan: [
      { code: 'CSC501', name: 'Advanced Machine Learning', units: 3 },
      { code: 'CSC503', name: 'Thesis Research I', units: 3 },
      { code: 'CSC505', name: 'High Performance Computing', units: 3 },
      { code: 'CSC507', name: 'Advanced Computer Networks', units: 2 },
      { code: 'CSC509', name: 'Quantum Computing Principles', units: 2 },
      { code: 'CSC511', name: 'Advanced Cybersecurity', units: 3 },
      { code: 'CSC513', name: 'Computational Intelligence', units: 2 },
      { code: 'CSC515', name: 'Research Seminar I', units: 1 },
      { code: 'CSC517', name: 'Advanced Cloud Systems', units: 2 },
      { code: 'CSC519', name: 'Technology Innovation & Entrepreneurship', units: 2 },
      { code: 'CSC521', name: 'Ethics in AI & Emerging Technologies', units: 1 },
      { code: 'CSC523', name: 'Special Topics in Computer Science I', units: 2 },
    ],
    rain: [
      { code: 'CSC502', name: 'Thesis Research II', units: 3 },
      { code: 'CSC504', name: 'Advanced Software Architecture', units: 3 },
      { code: 'CSC506', name: 'Autonomous Systems & Robotics', units: 3 },
      { code: 'CSC508', name: 'Data Engineering & Pipelines', units: 2 },
      { code: 'CSC510', name: 'Advanced Databases & NoSQL', units: 2 },
      { code: 'CSC512', name: 'Bioinformatics Computing', units: 2 },
      { code: 'CSC514', name: 'Research Seminar II', units: 1 },
      { code: 'CSC516', name: 'Software Defined Networking', units: 2 },
      { code: 'CSC518', name: 'Fintech & Digital Finance Systems', units: 2 },
      { code: 'CSC520', name: 'Advanced AI Applications', units: 3 },
      { code: 'CSC522', name: 'Capstone Project Presentation', units: 2 },
      { code: 'CSC524', name: 'Special Topics in Computer Science II', units: 1 },
    ]
  }
};

const MAX_UNITS = 24;

// ── COURSE REGISTRATION PAGE INIT ──
function initCoursePage(level) {
  setActiveNav();
  buildSessionOptions();

  const sessionSelect = document.getElementById('academic-session');
  const semesterSelect = document.getElementById('semester');
  const loadBtn = document.getElementById('load-courses-btn');
  const selectionForm = document.getElementById('selection-form');
  const courseScreen = document.getElementById('course-screen');

  loadBtn.addEventListener('click', () => {
    const session = sessionSelect.value;
    const semester = semesterSelect.value;
    if (!session) { showToast('Please select an academic session.', 'warning'); return; }
    if (!semester) { showToast('Please select a semester.', 'warning'); return; }
    renderCourses(level, semester, session);
    selectionForm.style.display = 'none';
    courseScreen.classList.add('visible');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function buildSessionOptions() {
  const select = document.getElementById('academic-session');
  select.innerHTML = '<option value="">-- Select Session --</option>';
  for (let y = 2022; y <= 2049; y++) {
    const opt = document.createElement('option');
    opt.value = `${y}-${y + 1}`;
    opt.textContent = `${y}/${y + 1}`;
    select.appendChild(opt);
  }
}

function renderCourses(level, semester, session) {
  const semKey = semester.toLowerCase();
  const courses = COURSES[level]?.[semKey] || [];

  document.getElementById('meta-level').textContent = `${level} Level`;
  document.getElementById('meta-semester').textContent = semester + ' Semester';
  document.getElementById('meta-session').textContent = session;

  // Clear previous selections when loading new courses
  selectedCourses = {};
  updateUnitTracker();

  const grid = document.getElementById('course-grid');
  grid.innerHTML = '';

  courses.forEach(course => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.dataset.units = course.units;
    card.dataset.code = course.code;
    card.innerHTML = `
      <div class="course-checkbox" id="cb-${course.code}"></div>
      <div class="course-info">
        <div class="course-code">${course.code}</div>
        <div class="course-name">${course.name}</div>
      </div>
      <div class="course-unit-badge">
        ${course.units}
        <small>unit${course.units > 1 ? 's' : ''}</small>
      </div>
    `;
    card.addEventListener('click', () => toggleCourse(card, course));
    grid.appendChild(card);
  });
}

let selectedCourses = {};

function toggleCourse(card, course) {
  const isSelected = card.classList.contains('selected');

  if (!isSelected) {
    const currentUnits = Object.values(selectedCourses).reduce((s, c) => s + c.units, 0);
    if (currentUnits + course.units > MAX_UNITS) {
      showToast(`Maximum units exceeded! You can only register up to ${MAX_UNITS} units.`, 'error', 4000);
      return;
    }
    card.classList.add('selected');
    selectedCourses[course.code] = course;
  } else {
    card.classList.remove('selected');
    delete selectedCourses[course.code];
  }

  updateUnitTracker();
}

function updateUnitTracker() {
  const total = Object.values(selectedCourses).reduce((s, c) => s + c.units, 0);
  const count = Object.keys(selectedCourses).length;
  const unitEl = document.getElementById('unit-value');
  const barEl = document.getElementById('unit-bar');
  const countEl = document.getElementById('course-count');
  const summEl = document.getElementById('reg-summary');

  if (unitEl) {
    unitEl.textContent = total;
    const pct = Math.min((total / MAX_UNITS) * 100, 100);
    barEl.style.width = pct + '%';
    barEl.className = 'unit-bar' + (total > MAX_UNITS ? ' over' : '');
  }
  if (countEl) countEl.textContent = count;
  if (summEl) summEl.innerHTML = `<strong>${count}</strong> course${count !== 1 ? 's' : ''} selected &mdash; <strong>${total}</strong> unit${total !== 1 ? 's' : ''}`;
}

function goBackToForm() {
  selectedCourses = {};
  document.getElementById('selection-form').style.display = 'block';
  document.getElementById('course-screen').classList.remove('visible');
  document.querySelectorAll('.course-card').forEach(c => c.classList.remove('selected'));
  updateUnitTracker();
}

function registerCourses() {
  const count = Object.keys(selectedCourses).length;
  const total = Object.values(selectedCourses).reduce((s, c) => s + c.units, 0);
  if (count === 0) {
    showToast('Please select at least one course before registering.', 'warning');
    return;
  }
  showToast(`🎉 Registration successful! ${count} course${count > 1 ? 's' : ''} (${total} units) registered.`, 'success', 5000);
  setTimeout(() => {
    selectedCourses = {};
    goBackToForm();
  }, 2500);
}


// ── MOBILE SIDEBAR TOGGLE ──
function initMobileNav() {
  const hamburger = document.getElementById('hamburger-btn');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (!hamburger || !sidebar || !overlay) return;

  hamburger.addEventListener('click', () => {
    const isOpen = sidebar.classList.contains('open');
    if (isOpen) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  overlay.addEventListener('click', closeSidebar);

  // Close sidebar on nav item click (mobile)
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeSidebar();
    });
  });

  // Close on resize back to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeSidebar();
  });

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }
}

initMobileNav();


// ── CURRENT DATE ──
const dateEl = document.getElementById('current-date');
if (dateEl) {
  const now = new Date();
  dateEl.textContent = now.toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric' });
}

// ── SESSION DISPLAY (dashboard home only) ──
const sessionEl = document.getElementById('session-display');
if (sessionEl) {
  const yr = new Date().getFullYear();
  sessionEl.textContent = `${yr}/${yr + 1}`;
}