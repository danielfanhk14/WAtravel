// ==========================================
// 0.5 Hero 標題處高清晰動態背景輪播與手動圓點控制
// ==========================================
const heroSlides = document.querySelectorAll('.hero-slide');
const heroCaption = document.getElementById('hero-slide-caption');
const heroDotsContainer = document.getElementById('hero-slide-dots');
const heroSlideNames = [
  'VIEW: 羅特尼斯島碧海白沙與木棧道',
  'VIEW: 伯斯天鵝河與城市天際線',
  'VIEW: 卡爾巴里海岸自然橋',
  'VIEW: 卡爾巴里天空步道峽谷',
  'VIEW: 塞萬提斯夕陽營地與桉樹',
  'VIEW: 夢幻粉紅湖 Hutt Lagoon',
  'VIEW: 尖峰石陣 Pinnacles'
];
let currentHeroIndex = 0;
let heroTimer = null;

function goToHeroSlide(index) {
  if (!heroSlides.length) return;
  heroSlides[currentHeroIndex].classList.remove('active');
  currentHeroIndex = index;
  heroSlides[currentHeroIndex].classList.add('active');
  if (heroCaption) {
    heroCaption.textContent = heroSlideNames[currentHeroIndex] || 'VIEW: WESTERN AUSTRALIA';
  }
  if (heroDotsContainer) {
    heroDotsContainer.querySelectorAll('button').forEach((dot, i) => {
      dot.className = i === currentHeroIndex
        ? 'w-3 h-1.5 rounded-full bg-coral transition-all cursor-pointer'
        : 'w-1.5 h-1.5 rounded-full bg-white/45 hover:bg-white/80 transition-all cursor-pointer';
    });
  }
}

if (heroSlides.length > 0 && heroDotsContainer) {
  heroDotsContainer.innerHTML = Array.from(heroSlides).map((_, i) => `
    <button type="button" aria-label="切換第 ${i + 1} 張背景照片" class="${
      i === 0 ? 'w-3 h-1.5 rounded-full bg-coral' : 'w-1.5 h-1.5 rounded-full bg-white/45 hover:bg-white/80'
    } transition-all cursor-pointer"></button>
  `).join('');

  heroDotsContainer.querySelectorAll('button').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      goToHeroSlide(idx);
      clearInterval(heroTimer);
      heroTimer = setInterval(() => {
        goToHeroSlide((currentHeroIndex + 1) % heroSlides.length);
      }, 6000);
    });
  });

  heroTimer = setInterval(() => {
    goToHeroSlide((currentHeroIndex + 1) % heroSlides.length);
  }, 6000);
}
