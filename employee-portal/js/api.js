const API_URL = 'http://localhost:5500/api/v1';

async function apiCall(endpoint, method = 'GET', body = null) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json'
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    const data = await response.json();
    return data;
  } catch (err) {
    console.error('API Error:', err);
    return { success: false, error: 'Network problem' };
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

function checkAuth(role) {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  if (!token || !userStr) {
    window.location.href = 'login.html';
    return null;
  }
  const user = JSON.parse(userStr);
  if (user.role !== role) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}

function renderSidebar(activeMenu) {
  return `
    <div class="sidebar">
      <div class="sidebar-logo">
        <img src="assets/logo.svg" alt="TaskFlow">
      </div>
      <nav>
        <a href="dashboard.html" class="nav-link ${activeMenu === 'dashboard' ? 'active' : ''}">Dashboard</a>
        <a href="my-tasks.html" class="nav-link ${activeMenu === 'tasks' ? 'active' : ''}">My Tasks</a>
        <a href="my-profile.html" class="nav-link ${activeMenu === 'profile' ? 'active' : ''}">My Profile</a>
      </nav>
    </div>
  `;
}

function renderTopbar(user) {
  return `
    <div class="topbar">
      <div class="time" id="liveTime"></div>
      <div class="user-profile">
        <span>${user.name}</span>
        <button class="btn-logout" onclick="logout()">Logout</button>
      </div>
    </div>
  `;
}

function initLayout(activeMenu) {
  const user = checkAuth('employee');
  if (!user) return;
  document.getElementById('sidebar-container').innerHTML = renderSidebar(activeMenu);
  document.getElementById('topbar-container').innerHTML = renderTopbar(user);

  setInterval(() => {
    const el = document.getElementById('liveTime');
    if (el) el.innerText = new Date().toLocaleString();
  }, 1000);
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast`;
  if(type !== 'success') {
    toast.style.background = '#ef4444'; 
    toast.style.color = '#fff';
  }
  toast.innerText = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
