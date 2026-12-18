// ==========================================
// 左側互動地圖 ＋ 右側 DAY 01–07 每日行程表雙向連動
// ==========================================
let currentSpotIndex = 0;
let activeItineraryDay = 1;

const pinsLayer = document.getElementById('map-pins-layer');
const vehicleGroup = document.getElementById('vehicle-group');
const campervanSprite = document.getElementById('campervan-sprite');
const ferrySprite = document.getElementById('ferry-sprite');
const vehicleStatusText = document.getElementById('vehicle-status-text');
const liveGpsReadout = document.getElementById('live-gps-readout');

const itineraryTabsContainer = document.getElementById('itinerary-tabs');
const itineraryContentContainer = document.getElementById('itinerary-content');

// ------------------------------------------
// 1. 渲染左側地圖 SVG 地標（當天所屬地標全亮，其餘微淡化）
// ------------------------------------------
function renderMapPins() {
  pinsLayer.innerHTML = '';

  mapSpots.forEach((spot, index) => {
    const isSelected = index === currentSpotIndex;
    const spotDayNum = spot.day === 'prep' ? 1 : Number(spot.day);
    const isCurrentDay = spotDayNum === activeItineraryDay;

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', `translate(${spot.x}, ${spot.y})`);
    g.setAttribute('class', `cursor-pointer transition-opacity duration-300 ${isCurrentDay ? 'opacity-100' : 'opacity-35 hover:opacity-90'}`);
    g.addEventListener('click', () => selectSpot(index, false, true));

    if (isSelected) {
      const pulseCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      pulseCircle.setAttribute('r', '21');
      pulseCircle.setAttribute('fill', spot.isIsland ? '#2563EB' : '#E05A3A');
      pulseCircle.setAttribute('class', 'pin-pulse-ring');
      g.appendChild(pulseCircle);
    }

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('r', isSelected ? '15' : '12');
    circle.setAttribute('fill', isSelected ? (spot.isIsland ? '#2563EB' : '#E05A3A') : '#FFFFFF');
    circle.setAttribute('stroke', isSelected ? '#FFFFFF' : (spot.isIsland ? '#2563EB' : '#141413'));
    circle.setAttribute('stroke-width', isSelected ? '2.8' : '1.8');
    circle.setAttribute('filter', 'url(#cleanShadow)');
    g.appendChild(circle);

    const numText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    numText.setAttribute('y', '3.8');
    numText.setAttribute('text-anchor', 'middle');
    numText.setAttribute('font-family', 'JetBrains Mono, monospace');
    numText.setAttribute('font-weight', '700');
    numText.setAttribute('font-size', isSelected ? '11.5' : '10');
    numText.setAttribute('fill', isSelected ? '#FFFFFF' : '#141413');
    numText.textContent = String(spot.id).padStart(2, '0');
    g.appendChild(numText);

    if (spot.image) {
      const photoDot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      photoDot.setAttribute('cx', '10');
      photoDot.setAttribute('cy', '-10');
      photoDot.setAttribute('r', '4');
      photoDot.setAttribute('fill', '#2E6F40');
      photoDot.setAttribute('stroke', '#FFFFFF');
      photoDot.setAttribute('stroke-width', '1.4');
      g.appendChild(photoDot);
    }

    const labelShort = spot.title.split('：')[0].split('&')[0].trim();
    const labelWidth = labelShort.length * 10.5 + 16;
    const placeLeft = spot.x > 360 || spot.id === 11;
    const offsetX = placeLeft ? -(labelWidth + 15) : 15;

    const labelBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    labelBg.setAttribute('x', offsetX);
    labelBg.setAttribute('y', '-10.5');
    labelBg.setAttribute('width', labelWidth);
    labelBg.setAttribute('height', '21');
    labelBg.setAttribute('rx', '10.5');
    labelBg.setAttribute('fill', isSelected ? '#141413' : 'rgba(255,255,255,0.94)');
    labelBg.setAttribute('stroke', isSelected ? '#141413' : '#E6E3DC');
    labelBg.setAttribute('stroke-width', '1.2');
    g.appendChild(labelBg);

    const labelText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    labelText.setAttribute('x', offsetX + labelWidth / 2);
    labelText.setAttribute('y', '3.5');
    labelText.setAttribute('text-anchor', 'middle');
    labelText.setAttribute('font-family', 'Zen Maru Gothic, sans-serif');
    labelText.setAttribute('font-weight', '700');
    labelText.setAttribute('font-size', '10');
    labelText.setAttribute('fill', isSelected ? '#FFFFFF' : '#141413');
    labelText.textContent = labelShort;
    g.appendChild(labelText);

    pinsLayer.appendChild(g);
  });
}

// ------------------------------------------
// 2. 移動地圖小車車並連動右側天數
// ------------------------------------------
function selectSpot(index, instant = false, syncTimeline = false) {
  const prevSpot = mapSpots[currentSpotIndex];
  currentSpotIndex = index;
  const targetSpot = mapSpots[index];

  if (targetSpot.isIsland) {
    campervanSprite.classList.add('hidden');
    ferrySprite.classList.remove('hidden');
  } else {
    ferrySprite.classList.add('hidden');
    campervanSprite.classList.remove('hidden');
  }

  const activeSprite = targetSpot.isIsland ? ferrySprite : campervanSprite;
  if (!instant) {
    activeSprite.classList.remove('vehicle-idle');
    activeSprite.classList.add('vehicle-driving');
  }

  const movingLeft = targetSpot.x < prevSpot.x;
  const flipScale = movingLeft ? -1 : 1;
  activeSprite.setAttribute('transform', `translate(${movingLeft ? 26 : -26}, -24) scale(${flipScale}, 1)`);

  vehicleGroup.setAttribute('transform', `translate(${targetSpot.x}, ${targetSpot.y - 16})`);
  vehicleStatusText.textContent = `${targetSpot.isIsland ? 'FERRY TO' : 'VEHICLE AT'}: ${targetSpot.title}`;
  if (liveGpsReadout) liveGpsReadout.textContent = targetSpot.gps;

  if (!instant) {
    setTimeout(() => {
      activeSprite.classList.remove('vehicle-driving');
      activeSprite.classList.add('vehicle-idle');
    }, 1100);
  }

  if (syncTimeline) {
    const targetDayNum = targetSpot.day === 'prep' ? 1 : Number(targetSpot.day);
    activeItineraryDay = targetDayNum;
  }

  renderMapPins();
  renderItinerary();
}

// ------------------------------------------
// 3. 渲染右側 DAY 01 – DAY 07 行程表
// ------------------------------------------
function renderItinerary() {
  if (!itineraryTabsContainer || !itineraryContentContainer || typeof itineraryData === 'undefined') return;

  // DAY 01 ~ DAY 07 分頁按鈕（手機版自動簡寫為 D 1 ~ D 7）
  itineraryTabsContainer.innerHTML = '';
  itineraryData.forEach(item => {
    const isActive = item.day === activeItineraryDay;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `shrink-0 px-3.5 py-2 rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
      isActive 
        ? 'bg-ink text-white shadow-editorial' 
        : 'bg-surfaceMuted text-inkSecondary hover:text-ink border border-hairline'
    }`;
    btn.innerHTML = `
      <span class="sm:hidden">D ${item.day}</span>
      <span class="hidden sm:inline">${item.code}</span>
    `;
    btn.addEventListener('click', () => {
      activeItineraryDay = item.day;
      // 切換天數時，小車自動開往該天第一站
      const firstSpotOfDay = mapSpots.findIndex(s =>
        item.day === 1 ? (s.day === 'prep' || s.day === '1') : Number(s.day) === item.day
      );
      if (firstSpotOfDay !== -1) {
        selectSpot(firstSpotOfDay, false, false);
      } else {
        renderMapPins();
        renderItinerary();
      }
    });
    itineraryTabsContainer.appendChild(btn);
  });

  const currentDayObj = itineraryData.find(d => d.day === activeItineraryDay);
  const activeSpot = mapSpots[currentSpotIndex];
  const daySpots = mapSpots.filter(s =>
    activeItineraryDay === 1 ? (s.day === 'prep' || s.day === '1') : Number(s.day) === activeItineraryDay
  );

  itineraryContentContainer.innerHTML = `
    <!-- 當日標題與住宿資訊 -->
    <div class="pb-5 border-b border-hairline">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <span class="font-mono text-[11px] font-bold text-coral uppercase tracking-widest">
          ${currentDayObj.code} · SCHEDULE
        </span>
        <span class="font-mono text-[11px] text-sage font-semibold bg-canvas border border-hairline px-2.5 py-0.5 rounded-md">
          🏨 ${currentDayObj.accommodation}
        </span>
      </div>
      <h3 class="font-editorial-display text-xl sm:text-2xl font-bold text-ink tracking-wide leading-snug">
        ${currentDayObj.title}
      </h3>
      <p class="text-xs sm:text-sm text-inkSecondary mt-1.5 leading-relaxed">
        ${currentDayObj.subtitle}
      </p>
    </div>

    <!-- 當前地圖選中站點的快速小撇步 & Google Maps 導航列 -->
    ${activeSpot ? `
      <div class="mt-5 bg-amberSoft/60 border border-[#F3E2B3] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="text-xs leading-relaxed">
          <div class="font-mono text-[10px] font-bold text-amberAccent uppercase tracking-wider">
            📍 地圖目前停靠：${activeSpot.title}
          </div>
          <p class="text-ink mt-1">${activeSpot.tip}</p>
        </div>
        <a href="${activeSpot.gmaps}" target="_blank" rel="noopener noreferrer"
           class="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-ink text-white font-bold text-xs hover:bg-coral transition-colors">
          <span>Google Maps</span>
          <span class="font-mono">↗</span>
        </a>
      </div>
    ` : ''}

    <!-- 當日逐時行程時間軸 -->
    <div class="mt-6 space-y-4 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-hairlineStrong">
      ${currentDayObj.events.map((ev, i) => {
        const matchedSpot = daySpots.find(sp => {
          const shortName = sp.title.split('：')[0].split('&')[0].trim();
          return ev.title.includes(shortName) || (ev.photos && sp.image && ev.photos.some(p => p.src === sp.image));
        });
        const matchedSpotIndex = matchedSpot ? mapSpots.findIndex(s => s.id === matchedSpot.id) : -1;
        const isHighlighted = matchedSpotIndex !== -1 && matchedSpotIndex === currentSpotIndex;

        return `
          <div class="relative pl-10">
            <div class="absolute left-0 top-1 w-8 h-8 rounded-full font-mono font-bold text-xs flex items-center justify-center border transition-colors ${
              isHighlighted
                ? 'bg-coral border-coral text-white'
                : 'bg-canvas border-hairlineStrong text-ink'
            }">
              0${i + 1}
            </div>
            <div class="rounded-2xl p-4 border transition-all ${
              isHighlighted
                ? 'bg-coralSoft/30 border-coral/50'
                : 'bg-canvas/70 border-hairline hover:border-coral/40'
            }">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-xs font-semibold text-coral">${ev.time}</span>
                ${matchedSpotIndex !== -1 ? `
                  <button type="button" data-spot-idx="${matchedSpotIndex}" class="locate-on-map-btn inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface border border-hairline hover:border-coral text-[11px] font-mono font-semibold text-ink hover:text-coral transition-colors cursor-pointer">
                    <span>🚗 開車到此站</span>
                  </button>
                ` : ''}
              </div>
              <h4 class="font-bold text-sm sm:text-base text-ink mt-1 tracking-wide">${ev.title}</h4>
              <p class="text-xs sm:text-sm text-inkSecondary mt-1 leading-relaxed">${ev.desc}</p>
              ${ev.photos ? `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3.5">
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
        `;
      }).join('')}
    </div>
  `;

  // 綁定行程實拍照片點擊開燈箱
  itineraryContentContainer.querySelectorAll('.timeline-photo-card').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.photoSrc;
      const idx = travelPhotos.findIndex(p => p.src === src);
      openLightbox(idx !== -1 ? idx : 0);
    });
  });

  // 綁定「🚗 開車到此站」按鈕
  itineraryContentContainer.querySelectorAll('.locate-on-map-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectSpot(Number(btn.dataset.spotIdx), false, false);
    });
  });
}

// 初始化畫面
selectSpot(0, true, false);