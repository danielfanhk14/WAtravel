// ==========================================
// 西澳電子明信片生成器 (依賴 photos.js 中的 travelPhotos)
// ==========================================
(function initPostcardMaker() {
  const canvas = document.getElementById('postcard-canvas');
  if (!canvas || typeof travelPhotos === 'undefined') return;

  const ctx = canvas.getContext('2d');
  const photoSelect = document.getElementById('pc-photo-select');
  const messageInput = document.getElementById('pc-message');
  const senderInput = document.getElementById('pc-sender');
  const charCount = document.getElementById('pc-char-count');
  const downloadBtn = document.getElementById('pc-download-btn');
  const styleBtns = document.querySelectorAll('.pc-style-btn');
  const paperBtns = document.querySelectorAll('.pc-paper-btn');

  let state = {
    photoIdx: 0,
    style: 'editorial', // 'editorial' | 'polaroid'
    paper: 'warm',      // 'warm' | 'dark'
    message: messageInput.value,
    sender: senderInput.value
  };

  // 初始化照片選單
  photoSelect.innerHTML = travelPhotos.map((p, idx) =>
    `<option value="${idx}">N°${String(idx + 1).padStart(2, '0')} · ${p.title}</option>`
  ).join('');

  // 初始化字數顯示
  charCount.textContent = `${state.message.length} / 45`;

  function renderPostcard() {
    const photo = travelPhotos[state.photoIdx];

    // 優先從上方寫真集已經載入完成的 <img> 取得圖片，速度最快且不會被本機安全機制阻擋
    const existingImg = document.querySelector(`#gallery-grid article[data-idx="${state.photoIdx}"] img`);
    if (existingImg && existingImg.complete && existingImg.naturalWidth > 0) {
      drawCanvas(existingImg, photo);
      return;
    }

    // 若尚未載入完成，則建立新的 Image 物件載入（不加 crossOrigin 屬性）
    const img = new Image();
    img.src = photo.src;

    img.onload = () => drawCanvas(img, photo);
    img.onerror = () => drawCanvas(null, photo);
  }

  function drawCanvas(img, photo) {
    const W = canvas.width;
    const H = canvas.height;
    const isDark = state.paper === 'dark';

    const colors = {
      bg: isDark ? '#181817' : '#F9F7F2',
      cardBorder: isDark ? '#32322F' : '#E5E0D5',
      ink: isDark ? '#F9F7F2' : '#1C1C1A',
      subInk: isDark ? '#A3A098' : '#5C5A54',
      coral: '#E06D53'
    };

    // 畫布底色
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, W, H);

    // 外框細線
    ctx.strokeStyle = colors.cardBorder;
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    if (state.style === 'editorial') {
      // 版型 A：手札雜誌風（左圖右文）
      const imgX = 56, imgY = 56, imgW = 660, imgH = H - 112;
      drawCoverImage(ctx, img, imgX, imgY, imgW, imgH);

      const rightX = 755;
      const rightW = W - rightX - 56;

      // 郵戳印章
      drawPostmark(ctx, W - 135, 125, colors.coral);

      // 日期標籤
      ctx.fillStyle = colors.coral;
      ctx.font = 'bold 16px "JetBrains Mono", monospace';
      ctx.fillText(photo.day, rightX, 110);

      // 景點標題
      ctx.fillStyle = colors.ink;
      ctx.font = 'bold 30px "Noto Serif TC", serif';
      const titleEndY = wrapText(ctx, photo.title, rightX, 160, rightW, 42);

      // 分隔線
      ctx.strokeStyle = colors.cardBorder;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rightX, titleEndY + 18);
      ctx.lineTo(W - 56, titleEndY + 18);
      ctx.stroke();

      // 旅途短語
      ctx.fillStyle = colors.ink;
      ctx.font = '500 22px "Zen Maru Gothic", sans-serif';
      wrapText(ctx, `「${state.message || 'Wish you were here.'}」`, rightX, titleEndY + 75, rightW, 36);

      // 底部署名與網站標誌
      ctx.fillStyle = colors.subInk;
      ctx.font = 'bold 15px "JetBrains Mono", monospace';
      ctx.fillText(`FROM: ${state.sender || 'DANIEL'}`, rightX, H - 105);

      ctx.fillStyle = colors.coral;
      ctx.font = 'bold 14px "JetBrains Mono", monospace';
      ctx.fillText('WESTERN AUSTRALIA · 7D6N ATLAS', rightX, H - 75);

    } else {
      // 版型 B：拍立得收藏風（上圖下文）
      const imgX = 64, imgY = 64, imgW = W - 128, imgH = 540;
      drawCoverImage(ctx, img, imgX, imgY, imgW, imgH);

      drawPostmark(ctx, W - 135, H - 120, colors.coral);

      ctx.fillStyle = colors.coral;
      ctx.font = 'bold 16px "JetBrains Mono", monospace';
      ctx.fillText(`${photo.day}  |  ${photo.title}`, 64, 655);

      ctx.fillStyle = colors.ink;
      ctx.font = 'bold 26px "Noto Serif TC", serif';
      ctx.fillText(state.message || 'Chasing the Winter Sun along the Indian Ocean.', 64, 705);

      ctx.fillStyle = colors.subInk;
      ctx.font = 'bold 15px "JetBrains Mono", monospace';
      ctx.fillText(`FROM: ${state.sender || 'DANIEL'}  —  WEST COAST 7D6N ATLAS`, 64, 760);
    }
  }

  function drawCoverImage(ctx, img, x, y, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    if (img && img.complete && img.naturalWidth > 0) {
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const drawX = x + (w - drawW) / 2;
      const drawY = y + (h - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    } else {
      ctx.fillStyle = '#2C2C2A';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#8A8882';
      ctx.font = '18px "JetBrains Mono", monospace';
      ctx.fillText('IMAGE PREVIEW', x + 30, y + 50);
    }
    ctx.restore();
  }

  function drawPostmark(ctx, cx, cy, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-14 * Math.PI / 180);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.arc(0, 0, 52, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PERTH · WA', 0, -14);
    ctx.font = 'bold 13px "JetBrains Mono", monospace';
    ctx.fillText('JUL 2026', 0, 5);
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText('INDIAN OCEAN', 0, 22);
    ctx.restore();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = text.split('');
    let line = '';
    let currY = y;

    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i];
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && i > 0) {
        ctx.fillText(line, x, currY);
        line = chars[i];
        currY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currY);
    return currY;
  }

  photoSelect.addEventListener('change', (e) => {
    state.photoIdx = Number(e.target.value);
    renderPostcard();
  });

  messageInput.addEventListener('input', (e) => {
    state.message = e.target.value;
    charCount.textContent = `${state.message.length} / 45`;
    renderPostcard();
  });

  senderInput.addEventListener('input', (e) => {
    state.sender = e.target.value;
    renderPostcard();
  });

  styleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      state.style = btn.dataset.style;
      styleBtns.forEach(b => {
        b.className = b.dataset.style === state.style
          ? 'pc-style-btn py-1.5 rounded-lg text-xs font-bold bg-ink text-white transition-colors cursor-pointer'
          : 'pc-style-btn py-1.5 rounded-lg text-xs font-bold text-inkSecondary hover:text-ink transition-colors cursor-pointer';
      });
      renderPostcard();
    });
  });

  paperBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      state.paper = btn.dataset.paper;
      paperBtns.forEach(b => {
        b.className = b.dataset.paper === state.paper
          ? 'pc-paper-btn py-1.5 rounded-lg text-xs font-bold bg-ink text-white transition-colors cursor-pointer'
          : 'pc-paper-btn py-1.5 rounded-lg text-xs font-bold text-inkSecondary hover:text-ink transition-colors cursor-pointer';
      });
      renderPostcard();
    });
  });

  downloadBtn.addEventListener('click', () => {
    try {
      const link = document.createElement('a');
      link.download = `WA-Postcard-N${String(state.photoIdx + 1).padStart(2, '0')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      alert('本機直接開啟檔案（file://）時，瀏覽器會限制下載畫布圖片。請透過 VS Code Live Server 或上傳至網站後即可正常下載！');
    }
  });

  document.fonts.ready.then(() => {
    renderPostcard();
  });
})();