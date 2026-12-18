// ==========================================
// 每日行程時間軸（依賴 data/itinerary.js、data/photos.js、lightbox.js）
// ==========================================
let activeItineraryDay = 1;
const itineraryTabsContainer = document.getElementById('itinerary-tabs');
const itineraryContentContainer = document.getElementById('itinerary-content');

function renderItinerary() {
  itineraryTabsContainer.innerHTML = '';
  itineraryData.forEach(item => {
    const isActive = item.day === activeItineraryDay;
    const btn = document.createElement('button');
    btn.className = `shrink-0 px-4 py-2 rounded-full font-mono text-xs font-semibold transition-all ${
      isActive 
        ? 'bg-ink text-white shadow-editorial' 
        : 'bg-surfaceMuted text-inkSecondary hover:text-ink border border-hairline'
    }`;
    btn.textContent = item.code;
    btn.addEventListener('click', () => {
      activeItineraryDay = item.day;
      renderItinerary();
    });
    itineraryTabsContainer.appendChild(btn);
  });

  const currentDayObj = itineraryData.find(d => d.day === activeItineraryDay);
  itineraryContentContainer.innerHTML = `
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-hairline">
      <div>
        <span class="inline-block font-mono text-[11px] font-bold text-coral uppercase tracking-widest mb-1.5">
          ${currentDayObj.code} · SCHEDULE
        </span>
        <h3 class="font-editorial-display text-xl sm:text-2xl font-bold text-ink tracking-wide leading-snug">${currentDayObj.title}</h3>
        <p class="text-sm text-inkSecondary mt-1.5 leading-relaxed">${currentDayObj.subtitle}</p>
      </div>
      <div class="bg-surface border border-hairline rounded-xl px-4 py-3 text-xs shrink-0">
        <span class="font-mono text-[10px] font-bold text-sage uppercase block">ACCOMMODATION</span>
        <span class="text-ink font-bold mt-0.5 block">${currentDayObj.accommodation}</span>
      </div>
    </div>

    <div class="mt-8 space-y-5 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-hairlineStrong">
      ${currentDayObj.events.map((ev, i) => `
        <div class="relative pl-10">
          <div class="absolute left-0 top-1 w-8 h-8 rounded-full bg-surface border border-hairlineStrong text-ink font-mono font-bold text-xs flex items-center justify-center">
            0${i + 1}
          </div>
          <div class="bg-surface border border-hairline rounded-2xl p-4 sm:p-5 hover:border-coral/40 transition-colors">
            <span class="font-mono text-xs font-semibold text-coral">
              ${ev.time}
            </span>
            <h4 class="font-bold text-base text-ink mt-1 tracking-wide">${ev.title}</h4>
            <p class="text-xs sm:text-sm text-inkSecondary mt-1.5 leading-relaxed">${ev.desc}</p>
            ${ev.photos ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                ${ev.photos.map(p => `
                  <div data-photo-src="${p.src}" class="timeline-photo-card relative rounded-xl overflow-hidden border border-hairline bg-surfaceMuted aspect-[16/10] group cursor-zoom-in">
                    <img src="${p.src}" alt="${p.caption}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-3 py-2 flex items-center justify-between">
                      <span class="text-white text-xs font-medium">${p.caption}</span>
                      <span class="text-white/80 font-mono text-[10px]">⤢</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `).join('')}
    </div>
  `;

  itineraryContentContainer.querySelectorAll('.timeline-photo-card').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.photoSrc;
      const idx = travelPhotos.findIndex(p => p.src === src);
      openLightbox(idx !== -1 ? idx : 0);
    });
  });
}

renderItinerary();
