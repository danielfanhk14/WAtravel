// ==========================================
// 採購 Check-list 與旅人實測攻略（依賴 data/checklist.js）
// ==========================================
let checkedIds = new Set();
try {
  const saved = localStorage.getItem('wa_7d6n_wandria_checklist');
  if (saved) checkedIds = new Set(JSON.parse(saved));
} catch (e) {}

let activeShopCategory = 'all';
const checklistGrid = document.getElementById('checklist-items-grid');

function saveChecklist() {
  try {
    localStorage.setItem('wa_7d6n_wandria_checklist', JSON.stringify([...checkedIds]));
  } catch (e) {}
}

function updateProgress() {
  const total = checklistData.length;
  const done = checkedIds.size;
  const pct = Math.round((done / total) * 100);
  document.getElementById('checklist-progress-text').textContent = `已加入願望清單：${done} / ${total} 項 (${pct}%)`;
  document.getElementById('checklist-progress-bar').style.width = `${pct}%`;
}

function renderChecklist() {
  const filtered = checklistData.filter(item => {
    if (activeShopCategory === 'all') return true;
    if (activeShopCategory === 'must') return item.mustBuy === true;
    return item.cat === activeShopCategory;
  });

  checklistGrid.innerHTML = filtered.map(item => {
    const isChecked = checkedIds.has(item.id);
    const isMust = item.mustBuy === true;

    return `
      <label class="flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all select-none ${
        isChecked 
          ? 'bg-coralSoft/30 border-coral/60 shadow-2xs' 
          : 'bg-canvas border-hairline hover:border-coral/50 hover:bg-surface'
      }">
        <input type="checkbox" data-id="${item.id}" ${isChecked ? 'checked' : ''} class="mt-1 w-4 h-4 rounded accent-coral cursor-pointer shrink-0" />
        <div class="flex-1 min-w-0">
          <!-- 實測推薦標籤 & 購買通路 -->
          <div class="flex flex-wrap items-center gap-1.5 mb-1.5">
            ${item.tag ? `
              <span class="px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                isMust ? 'bg-coral text-white' : 'bg-surface border border-hairline text-inkSecondary'
              }">
                ${item.tag}
              </span>
            ` : ''}
            ${item.store ? `
              <span class="px-2 py-0.5 rounded bg-surface border border-hairline font-mono text-[10px] text-inkMuted">
                📍 ${item.store}
              </span>
            ` : ''}
          </div>

          <!-- 商品名稱 -->
          <span class="font-bold text-sm block transition-all ${isChecked ? 'text-coral' : 'text-ink'}">
            ${item.name}
          </span>

          <!-- 旅人實測心得 -->
          <span class="text-xs text-inkSecondary mt-1 block leading-relaxed">
            ${item.note}
          </span>
        </div>
      </label>
    `;
  }).join('');

  checklistGrid.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const id = e.target.dataset.id;
      if (e.target.checked) {
        checkedIds.add(id);
      } else {
        checkedIds.delete(id);
      }
      saveChecklist();
      updateProgress();
      renderChecklist();
    });
  });

  updateProgress();
}

// 分類頁籤切換
document.querySelectorAll('.shop-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.shop-tab-btn').forEach(b => {
      b.classList.remove('active', 'bg-ink', 'text-white', 'font-bold');
      b.classList.add('bg-surfaceMuted', 'text-inkSecondary', 'font-medium');
    });
    btn.classList.add('active', 'bg-ink', 'text-white', 'font-bold');
    btn.classList.remove('bg-surfaceMuted', 'text-inkSecondary', 'font-medium');

    activeShopCategory = btn.dataset.cat;
    renderChecklist();
  });
});

// 清空願望清單（加入防誤觸確認）
document.getElementById('reset-checklist-btn').addEventListener('click', () => {
  if (checkedIds.size === 0) return;
  if (confirm('確定要清空目前勾選的願望清單嗎？')) {
    checkedIds.clear();
    saveChecklist();
    renderChecklist();
  }
});

// 新增：一鍵複製清單給旅伴（支援剪貼簿 API 與備援複製）
const copyBtn = document.getElementById('copy-checklist-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const selectedItems = checkedIds.size > 0
      ? checklistData.filter(i => checkedIds.has(i.id))
      : checklistData.filter(i => i.mustBuy);

    const headerTitle = checkedIds.size > 0
      ? `🦘 我的西澳自助採購願望清單（共 ${selectedItems.length} 項）`
      : `🦘 西澳自助遊「旅人私心必買」精選清單（共 ${selectedItems.length} 項）`;

    const textLines = [
      headerTitle,
      '——————————————',
      ...selectedItems.map((item, idx) =>
        `${idx + 1}. ${item.name}${item.store ? `\n   📍 通路：${item.store}` : ''}\n   💡 心得：${item.note}`
      ),
      '——————————————',
      '整理自：西澳 7 天 6 夜冬季自助遊手札'
    ].join('\n');

    try {
      await navigator.clipboard.writeText(textLines);
      const originalHTML = copyBtn.innerHTML;
      copyBtn.innerHTML = '<span>已複製到剪貼簿 ✓</span>';
      copyBtn.classList.replace('bg-coral', 'bg-ink');
      setTimeout(() => {
        copyBtn.innerHTML = originalHTML;
        copyBtn.classList.replace('bg-ink', 'bg-coral');
      }, 2200);
    } catch (err) {
      alert('無法自動存取剪貼簿，請確認瀏覽器權限或手動複製。');
    }
  });
}

renderChecklist();