// ==========================================
// 全螢幕照片燈箱、連點愛心與社群分享（地圖頁／行程頁／寫真頁共用）
// ==========================================
const lightbox = document.getElementById('photo-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxMeta = document.getElementById('lightbox-meta');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');
const lightboxLikeBtn = document.getElementById('lightbox-like-btn');
const lightboxLikeIcon = document.getElementById('lightbox-like-icon');
const lightboxLikeText = document.getElementById('lightbox-like-text');
const lightboxFbBtn = document.getElementById('lightbox-fb-btn');
const lightboxIgBtn = document.getElementById('lightbox-ig-btn');

let currentLightboxIndex = 0;

// 儲存每張照片的累計愛心數量
const PHOTO_LIKE_COUNTS_KEY = 'wa_7d6n_photo_like_counts';
let photoLikeCounts = {};
try {
  const saved = localStorage.getItem(PHOTO_LIKE_COUNTS_KEY);
  if (saved) photoLikeCounts = JSON.parse(saved);
} catch (e) {}

function getPhotoLikeCount(src) {
  return photoLikeCounts[src] || 0;
}

function addPhotoLike(src) {
  photoLikeCounts[src] = getPhotoLikeCount(src) + 1;
  try {
    localStorage.setItem(PHOTO_LIKE_COUNTS_KEY, JSON.stringify(photoLikeCounts));
  } catch (e) {}

  updateLightboxLikeUI();
  if (typeof renderGallery === 'function') {
    renderGallery();
  }
}

// 顯示浮動提示訊息
function showShareToast(msg) {
  const toast = document.getElementById('share-toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window._shareToastTimer);
  window._shareToastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

// 分享至 Facebook 或 Instagram
function sharePhoto(platform, index) {
  const item = travelPhotos[index];
  if (!item) return;

  const pageUrl = window.location.href.split('#')[0];
  const shareText = `【西澳 7 天 6 夜冬季自助遊手札】${item.title} — ${item.desc} ${pageUrl}`;

  if (platform === 'facebook') {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}&quote=${encodeURIComponent(`【西澳自助遊手札】${item.title}：${item.desc}`)}`;
    window.open(fbUrl, '_blank', 'noopener,noreferrer,width=600,height=520');
  } else if (platform === 'instagram') {
    // IG 網頁不支援直接帶文字分享，先複製圖說與網址並開啟 Instagram
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showShareToast('已複製照片圖說與連結，開啟 Instagram 即可貼上分享！');
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
  }
}

function updateLightboxLikeUI() {
  if (!lightboxLikeBtn || typeof travelPhotos === 'undefined') return;
  const item = travelPhotos[currentLightboxIndex];
  if (!item) return;

  const count = getPhotoLikeCount(item.src);
  if (count > 0) {
    lightboxLikeBtn.className = 'inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-coral border border-coral text-white text-xs font-mono font-bold shadow-lg transition-all cursor-pointer active:scale-90 select-none';
    lightboxLikeIcon.textContent = '♥';
    lightboxLikeText.textContent = count;
  } else {
    lightboxLikeBtn.className = 'inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-mono font-bold transition-all cursor-pointer active:scale-90 select-none';
    lightboxLikeIcon.textContent = '♡';
    lightboxLikeText.textContent = '0';
  }
}

function openLightbox(index) {
  currentLightboxIndex = index;
  const item = travelPhotos[currentLightboxIndex];
  lightboxImg.src = item.src;
  lightboxMeta.textContent = `${item.day} · (${currentLightboxIndex + 1} / ${travelPhotos.length})`;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.desc;
  updateLightboxLikeUI();
  lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  document.body.style.overflow = '';
}

if (lightboxLikeBtn) {
  lightboxLikeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = travelPhotos[currentLightboxIndex];
    if (item) addPhotoLike(item.src);
  });
}

if (lightboxFbBtn) {
  lightboxFbBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sharePhoto('facebook', currentLightboxIndex);
  });
}

if (lightboxIgBtn) {
  lightboxIgBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sharePhoto('instagram', currentLightboxIndex);
  });
}

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.getElementById('lightbox-prev').addEventListener('click', (e) => {
  e.stopPropagation();
  openLightbox((currentLightboxIndex - 1 + travelPhotos.length) % travelPhotos.length);
});
document.getElementById('lightbox-next').addEventListener('click', (e) => {
  e.stopPropagation();
  openLightbox((currentLightboxIndex + 1) % travelPhotos.length);
});
document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') openLightbox((currentLightboxIndex - 1 + travelPhotos.length) % travelPhotos.length);
  if (e.key === 'ArrowRight') openLightbox((currentLightboxIndex + 1) % travelPhotos.length);
});