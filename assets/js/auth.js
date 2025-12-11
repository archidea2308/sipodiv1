function logout() {
  localStorage.removeItem('currentUser');
  alert('✅ Anda telah keluar.');
  window.location.href = 'login.html';
}