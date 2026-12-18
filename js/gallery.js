// ==========================================
// 寫真集：渲染照片牆、連點愛心與 FB / IG 分享（依賴 lightbox.js）
// ==========================================
const galleryGrid = document.getElementById('gallery-grid');

function renderGallery() {
  galleryGrid.innerHTML = travelPhotos.map((photo, idx) => {
    const likeCount = getPhotoLikeCount(photo.src);
    const hasLikes = likeCount > 0;

    return `
      <article data-idx="${idx}" class="gallery-item bg-surface border border-hairline rounded-2xl overflow-hidden shadow-editorial hover:border-coral/50 transition-all cursor-zoom-in group flex flex-col">
        <div class="relative aspect-[4/3] bg-surfaceMuted overflow-hidden">
          <img src="${photo.src}" alt="${photo.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          
          <!-- 左上角編號 -->
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-ink/80 backdrop-blur-xs text-white font-mono text-[10px] font-semibold">
            N°${String(idx + 1).padStart(2, '0')}
          </span>

          <!-- 右上角連點愛心數量按鈕 -->
          <button
            type="button"
            data-src="${photo.src}"
            aria-label="點擊增加愛心"
            class="gallery-like-btn absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md border transition-all cursor-pointer active:scale-90 select-none ${
              hasLikes
                ? 'bg-coral text-white border-coral shadow-md'
                : 'bg-ink/65 text-white border-white/20 hover:bg-ink/90'
            }"
          >
            <svg class="w-3.5 h-3.5 ${hasLikes ? 'fill-current' : 'fill-none'}" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            <span class="font-mono text-[11px] font-bold">${likeCount}</span>
          </button>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="font-mono text-[11px] font-semibold text-coral">${photo.day}</div>
            <h3 class="font-bold text-base text-ink mt-1 tracking-wide group-hover:text-coral transition-colors">${photo.title}</h3>
            <p class="text-xs text-inkSecondary mt-1.5 leading-relaxed">${photo.desc}</p>
          </div>

          <!-- 底部：FB / IG 分享按鈕 + 點擊放大 -->
          <div class="mt-4 pt-3 border-t border-hairline flex items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <button
                type="button"
                data-platform="facebook"
                data-idx="${idx}"
                aria-label="分享至 Facebook"
                class="gallery-share-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-hairline bg-canvas hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] text-inkSecondary font-mono text-[10px] font-bold transition-colors cursor-pointer"
              >
                <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
                <span>FB</span>
              </button>

              <button
                type="button"
                data-platform="instagram"
                data-idx="${idx}"
                aria-label="分享至 Instagram"
                class="gallery-share-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-hairline bg-canvas hover:bg-[#E1306C] hover:text-white hover:border-[#E1306C] text-inkSecondary font-mono text-[10px] font-bold transition-colors cursor-pointer"
              >
                <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
                <span>IG</span>
              </button>
            </div>

            <span class="font-mono text-[11px] text-ink font-semibold">點擊放大 ⤢</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // 綁定愛心連點按鈕（阻止冒泡，不開燈箱）
  galleryGrid.querySelectorAll('.gallery-like-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addPhotoLike(btn.dataset.src);
    });
  });

  // 綁定 FB / IG 分享按鈕（阻止冒泡，不開燈箱）
  galleryGrid.querySelectorAll('.gallery-share-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      sharePhoto(btn.dataset.platform, Number(btn.dataset.idx));
    });
  });

  // 綁定卡片點擊開啟燈箱
  galleryGrid.querySelectorAll('.gallery-item').forEach(card => {
    card.addEventListener('click', () => {
      openLightbox(Number(card.dataset.idx));
    });
  });
}

renderGallery();