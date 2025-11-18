function validateLogin(email, password) {
  if (!email || !password) {
    alert('Email dan password harus diisi!');
    return false;
  }
  
  if (email === userData.email && password === userData.password) {
    localStorage.setItem('sitta-user', JSON.stringify(userData));
    window.location.href = 'dashboard.html';
    return true;
  } else {
    alert('Email atau password salah!');
    return false;
  }
}

// Check if user logged in
function checkAuth() {
  const user = localStorage.getItem('sitta-user');
  if (!user && window.location.pathname !== '/index.html' && !window.location.pathname.includes('login')) {
    window.location.href = 'login.html';
  }
  return user ? JSON.parse(user) : null;
}

// Logout
function logout() {
  localStorage.removeItem('sitta-user');
  window.location.href = 'login.html';
}

// Get current user
function getCurrentUser() {
  const user = localStorage.getItem('sitta-user');
  return user ? JSON.parse(user) : null;
}

// Modal functions
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// Tambah stok baru (untuk halaman stok)
function addNewStok() {
  const title = document.getElementById('new-title').value.trim();
  const code = document.getElementById('new-code').value.trim();
  const quantity = parseInt(document.getElementById('new-quantity').value) || 0;
  const price = parseInt(document.getElementById('new-price').value) || 0;

  if (!title || !code || quantity <= 0 || price <= 0) {
    alert('Semua field harus diisi dengan benar!');
    return;
  }

  const newItem = {
    id: bahanAjarData.length + 1,
    title,
    code,
    author: 'Belum Ditentukan',
    quantity,
    price,
    type: 'Modul',
    status: 'Tersedia'
  };

  bahanAjarData.push(newItem);
  renderStokTable();
  closeModal('add-stok-modal');
  
  // Reset form
  document.getElementById('new-title').value = '';
  document.getElementById('new-code').value = '';
  document.getElementById('new-quantity').value = '';
  document.getElementById('new-price').value = '';

  alert('Bahan ajar berhasil ditambahkan!');
}

// Render stok table
function renderStokTable() {
  const tbody = document.querySelector('tbody');
  if (!tbody) return;

  tbody.innerHTML = '';

  bahanAjarData.forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.code}</td>
      <td>${item.title}</td>
      <td>${item.quantity}</td>
      <td>Rp ${item.price.toLocaleString('id-ID')}</td>
      <td><span class="status-badge ${item.quantity > 10 ? 'available' : 'limited'}">${item.quantity > 10 ? 'Tersedia' : 'Terbatas'}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

// Event listeners untuk form
document.addEventListener('DOMContentLoaded', function() {
  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      validateLogin(email, password);
    });
  }

  // Add stok form
  const addStokBtn = document.getElementById('add-stok-btn');
  if (addStokBtn) {
    addStokBtn.addEventListener('click', () => openModal('add-stok-modal'));
  }

  const confirmAddBtn = document.getElementById('confirm-add-btn');
  if (confirmAddBtn) {
    confirmAddBtn.addEventListener('click', addNewStok);
  }

  // Close modals
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', function() {
      const modal = this.closest('.modal');
      if (modal) {
        closeModal(modal.id);
      }
    });
  });

  // Close modal when clicking outside
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal(this.id);
      }
    });
  });

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
    updateThemeButton();
  }

  // Logout
  const logoutBtns = document.querySelectorAll('.logout-btn');
  logoutBtns.forEach(btn => {
    btn.addEventListener('click', logout);
  });

  // Tracking form
  const trackingForm = document.getElementById('tracking-form');
  if (trackingForm) {
    trackingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const doNumber = document.getElementById('do-number').value.trim();
      const order = findOrderByDO(doNumber);
      
      if (order) {
        displayTrackingResult(order);
      } else {
        alert('Nomor DO tidak ditemukan!');
        document.getElementById('tracking-result').innerHTML = '';
      }
    });
  }
});

function displayTrackingResult(order) {
  const resultDiv = document.getElementById('tracking-result');
  if (!resultDiv) return;

  const statusColor = {
    'Dikemas': '#fbbf24',
    'Dalam Proses': '#60a5fa',
    'Dikirim': '#34d399',
    'Diterima': '#a78bfa'
  };

  resultDiv.innerHTML = `
    <div class="tracking-card">
      <h3>${order.doNumber} - ${order.studentName}</h3>
      <div class="tracking-detail">
        <div class="detail-row">
          <span class="label">Status Pengiriman:</span>
          <span class="status-badge" style="background-color: ${statusColor[order.status]};">${order.status}</span>
        </div>
        <div class="progress-section">
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${order.progress}%"></div>
          </div>
          <span class="progress-text">${order.progress}%</span>
        </div>
        <div class="detail-row">
          <span class="label">Ekspedisi:</span>
          <span>${order.expedition}</span>
        </div>
        <div class="detail-row">
          <span class="label">Tanggal Pengiriman:</span>
          <span>${order.sendDate}</span>
        </div>
        <div class="detail-row">
          <span class="label">Jenis Paket:</span>
          <span>${order.packageType}</span>
        </div>
        <div class="detail-row">
          <span class="label">Status Pembayaran:</span>
          <span class="payment-badge">${order.payment}</span>
        </div>
      </div>
    </div>
  `;
}
