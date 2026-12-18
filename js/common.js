// ==========================================
// 共用：手機版導覽選單（所有頁面）
// ==========================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// ==========================================
// 共用：自動標示當前所在頁面狀態（Active Nav State）
// ==========================================
(function highlightCurrentNav() {
  // 取得目前網址的檔名（若為根目錄 '/' 則對應為 'index.html'）
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  // 1. 桌機版頂部導覽列
  document.querySelectorAll('header nav a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.remove('text-inkSecondary', 'font-medium');
      link.classList.add('bg-coralSoft', 'text-coral', 'font-bold', 'ring-1', 'ring-coral/25');
    }
  });

  // 2. 手機版下拉導覽選單
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.remove('text-ink', 'font-medium');
      link.classList.add('bg-coralSoft', 'text-coral', 'font-bold');
    }
  });
})();