/**
 * Interactive Book Controller for 《活出意義來》 Book Club Edition
 */
(function () {
  const spreads = window.BOOK_SPREADS || [];
  const prompts = window.REFLECTION_PROMPTS || [];
  const recommendedBooks = window.RECOMMENDED_BOOKS || {};
  const audio = new window.ChamberMusicEngine();

  // State: 0 = Closed Hardcover Cover; 1..spreads.length = Open Spreads
  let currentIndex = 0;
  let textScale = 1.0;
  let promptIdx = 0;
  let touchStartX = null;

  // DOM Elements
  const coverView = document.getElementById('coverView');
  const openBookShell = document.getElementById('openBookShell');
  const bookSpread = document.getElementById('bookSpread');
  const leftBody = document.getElementById('leftPageBody');
  const rightBody = document.getElementById('rightPageBody');
  const leftHeader = document.getElementById('leftRunningHeader');
  const rightHeader = document.getElementById('rightRunningHeader');
  const leftPageNum = document.getElementById('leftPageNum');
  const rightPageNum = document.getElementById('rightPageNum');
  const rightFooterHint = document.getElementById('rightFooterHint');

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const chapterDots = document.getElementById('chapterDots');
  const pageStatus = document.getElementById('pageStatus');

  const openWithMusicBtn = document.getElementById('openWithMusicBtn');
  const openSilentBtn = document.getElementById('openSilentBtn');
  const hardcoverTrigger = document.getElementById('hardcoverTrigger');
  const brandHome = document.getElementById('brandHome');

  const musicDock = document.getElementById('musicDock');
  const musicPlayBtn = document.getElementById('musicPlayBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const trackSelect = document.getElementById('trackSelect');
  const volumeSlider = document.getElementById('volumeSlider');

  const tocToggleBtn = document.getElementById('tocToggleBtn');
  const silkRibbon = document.getElementById('silkRibbon');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const bookmarkDrawer = document.getElementById('bookmarkDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerList = document.getElementById('drawerList');

  const fontDownBtn = document.getElementById('fontDownBtn');
  const fontUpBtn = document.getElementById('fontUpBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const leftCornerHint = document.getElementById('leftCornerHint');
  const rightCornerHint = document.getElementById('rightCornerHint');
  const toastEl = document.getElementById('toast');

  // Book Note Modal elements
  const bookModalBackdrop = document.getElementById('bookModalBackdrop');
  const bookModalClose = document.getElementById('bookModalClose');
  const bookModalDoneBtn = document.getElementById('bookModalDoneBtn');
  const bookModalTitle = document.getElementById('bookModalTitle');
  const bookModalEn = document.getElementById('bookModalEn');
  const bookModalMeta = document.getElementById('bookModalMeta');
  const bookModalSummary = document.getElementById('bookModalSummary');
  const bookModalConnection = document.getElementById('bookModalConnection');
  const bookModalQuote = document.getElementById('bookModalQuote');
  const bookModalReaderNote = document.getElementById('bookModalReaderNote');
  const bookModalSwitcher = document.getElementById('bookModalSwitcher');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // Build bottom chapter dots & bookmark drawer items
  function buildNavigationUI() {
    chapterDots.innerHTML = '';
    drawerList.innerHTML = '';

    // Cover entry in drawer
    const coverLi = document.createElement('li');
    coverLi.className = 'drawer-item';
    coverLi.dataset.index = '0';
    coverLi.innerHTML = `
      <div class="d-kicker">COVER · 典藏封面</div>
      <div class="d-title">活出意義來 · 書封導言</div>
    `;
    coverLi.addEventListener('click', () => {
      goTo(0);
      closeDrawer();
    });
    drawerList.appendChild(coverLi);

    // Cover pill in bottom bar
    const coverDot = document.createElement('button');
    coverDot.className = 'chapter-dot';
    coverDot.dataset.index = '0';
    coverDot.textContent = '封面';
    coverDot.addEventListener('click', () => goTo(0));
    chapterDots.appendChild(coverDot);

    spreads.forEach((sp, idx) => {
      const targetIdx = idx + 1;

      const dot = document.createElement('button');
      dot.className = 'chapter-dot';
      dot.dataset.index = String(targetIdx);
      dot.textContent = sp.shortLabel;
      dot.addEventListener('click', () => goTo(targetIdx));
      chapterDots.appendChild(dot);

      const li = document.createElement('li');
      li.className = 'drawer-item';
      li.dataset.index = String(targetIdx);
      li.innerHTML = `
        <div class="d-kicker">P.${sp.leftPageNum}–${sp.rightPageNum} · ${sp.shortLabel}</div>
        <div class="d-title">${sp.chapterTitle}</div>
      `;
      li.addEventListener('click', () => {
        goTo(targetIdx);
        closeDrawer();
      });
      drawerList.appendChild(li);
    });
  }

  // Render current spread or cover
  function render(direction = 'next', playSound = true) {
    const totalPages = spreads.length * 2;
    if (currentIndex === 0) {
      coverView.classList.remove('hidden');
      openBookShell.classList.add('hidden');
      prevBtn.disabled = true;
      nextBtn.disabled = false;
      pageStatus.textContent = '';
      pageStatus.classList.add('hidden');
    } else {
      const sp = spreads[currentIndex - 1];
      coverView.classList.add('hidden');
      openBookShell.classList.remove('hidden');

      leftHeader.innerHTML = `<span>活出意義來 · 讀書會典藏版</span><span class="en-folio">Viktor E. Frankl</span>`;
      rightHeader.innerHTML = `<span>${sp.chapterTitle}</span><span class="en-folio">${sp.enHeader}</span>`;
      leftBody.innerHTML = sp.leftHTML;
      rightBody.innerHTML = sp.rightHTML;
      leftPageNum.textContent = sp.leftPageNum;
      rightPageNum.textContent = sp.rightPageNum;

      // Scroll page bodies back to top
      leftBody.scrollTop = 0;
      rightBody.scrollTop = 0;

      // Subtle turn animation
      bookSpread.classList.remove('turning-next', 'turning-prev');
      void bookSpread.offsetWidth; // trigger reflow
      bookSpread.classList.add(direction === 'prev' ? 'turning-prev' : 'turning-next');

      if (playSound) {
        audio.playPageTurn();
      }

      prevBtn.disabled = false;
      nextBtn.disabled = currentIndex >= spreads.length;
      if (rightFooterHint) {
        rightFooterHint.textContent = currentIndex >= spreads.length
          ? '全書終章・感謝共讀 ❦'
          : '點擊右下角或按右鍵翻頁 →';
      }
      pageStatus.textContent = `第 ${sp.leftPageNum}–${sp.rightPageNum} 頁 · 共 ${totalPages} 頁`;
      pageStatus.classList.remove('hidden');

      bindPageInteractions();
    }

    // Highlight active dot & drawer item
    let activeDotEl = null;
    document.querySelectorAll('.chapter-dot').forEach((el) => {
      const isActive = Number(el.dataset.index) === currentIndex;
      el.classList.toggle('active', isActive);
      if (isActive) activeDotEl = el;
    });
    document.querySelectorAll('.drawer-item').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.index) === currentIndex);
    });

    // Always start top chapter bar from left edge (封面) on cover, or keep active pill visible
    if (currentIndex === 0) {
      chapterDots.scrollLeft = 0;
      requestAnimationFrame(() => { chapterDots.scrollLeft = 0; });
    } else if (activeDotEl && activeDotEl.scrollIntoView) {
      activeDotEl.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
  }

  // Bind interactive controls inside dynamically rendered book pages
  function bindPageInteractions() {
    // 1. In-page Table of Contents jump links
    bookSpread.querySelectorAll('[data-goto]').forEach((item) => {
      item.addEventListener('click', () => {
        const dest = Number(item.dataset.goto);
        if (!Number.isNaN(dest)) goTo(dest);
      });
    });

    // 2. Interactive Tabs (Three Stages & Three Pathways)
    bookSpread.querySelectorAll('.tab-pills').forEach((group) => {
      const buttons = group.querySelectorAll('.tab-pill');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.tabTarget;
          buttons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');

          // Hide sibling panels
          const container = group.parentElement;
          container.querySelectorAll('.tab-panel').forEach((panel) => {
            panel.classList.toggle('active', panel.id === targetId);
          });
        });
      });
    });

    // 3. Reflection Prompt Oracle card
    const drawBtn = document.getElementById('drawPromptBtn');
    const oracleText = document.getElementById('oracleText');
    if (drawBtn && oracleText) {
      drawBtn.addEventListener('click', () => {
        promptIdx = (promptIdx + 1) % prompts.length;
        oracleText.style.opacity = '0';
        setTimeout(() => {
          oracleText.textContent = prompts[promptIdx];
          oracleText.style.opacity = '1';
        }, 180);
      });
      oracleText.style.transition = 'opacity 0.25s ease';
    }

    // 4. Back to cover button on final page
    const backBtn = document.getElementById('backToCoverBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => goTo(0));
    }

    // 5. Clickable Recommended Book Cards (Page 19)
    bookSpread.querySelectorAll('.book-card-clickable').forEach((card) => {
      const openCard = () => openBookModal(card.dataset.bookId);
      card.addEventListener('click', openCard);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCard();
        }
      });
    });
  }

  function openBookModal(bookId) {
    const book = recommendedBooks[bookId];
    if (!book || !bookModalBackdrop) return;

    bookModalTitle.textContent = book.title;
    bookModalEn.textContent = book.enTitle;
    bookModalMeta.textContent = `作者：${book.author}　｜　${book.year}`;
    bookModalSummary.textContent = book.summary;
    bookModalConnection.textContent = book.connection;
    bookModalQuote.textContent = book.quote;
    bookModalReaderNote.textContent = `✦ 共讀建議：${book.readerNote}`;

    // Build quick switcher pills for all 3 recommended books
    bookModalSwitcher.innerHTML = '';
    Object.values(recommendedBooks).forEach((item) => {
      const btn = document.createElement('button');
      btn.className = 'tab-pill' + (item.id === bookId ? ' active' : '');
      btn.textContent = item.title.replace(/[《》]/g, '');
      btn.addEventListener('click', () => openBookModal(item.id));
      bookModalSwitcher.appendChild(btn);
    });

    bookModalBackdrop.classList.add('open');
    bookModalBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeBookModal() {
    if (!bookModalBackdrop) return;
    bookModalBackdrop.classList.remove('open');
    bookModalBackdrop.setAttribute('aria-hidden', 'true');
  }

  function goTo(index) {
    const clamped = Math.max(0, Math.min(spreads.length, index));
    if (clamped === currentIndex) return;
    const dir = clamped > currentIndex ? 'next' : 'prev';
    currentIndex = clamped;
    render(dir, true);
  }

  function nextSpread() {
    if (currentIndex < spreads.length) {
      goTo(currentIndex + 1);
    }
  }

  function prevSpread() {
    if (currentIndex > 0) {
      goTo(currentIndex - 1);
    }
  }

  // Music UI Sync & Continuous 3-Track Auto-Cycling Callback
  audio.onTrackChange = (newIdx, track, isAuto) => {
    trackSelect.value = String(newIdx);
    if (isAuto) {
      showToast(`♪ 連續輪播下一樂章：${track.title}（${track.subtitle}）`);
    }
  };

  function syncMusicUI() {
    const playing = audio.isPlaying;
    musicDock.classList.toggle('playing', playing);
    playIcon.style.display = playing ? 'none' : 'block';
    pauseIcon.style.display = playing ? 'block' : 'none';
    musicPlayBtn.setAttribute('aria-label', playing ? '暫停配樂' : '播放配樂');
  }

  function toggleMusic() {
    audio.toggle();
    syncMusicUI();
    const tr = audio.tracks[audio.currentTrackIndex];
    if (audio.isPlaying) {
      showToast(`♪ 三首樂章連續播放中：${tr.title}（${tr.subtitle}）`);
    } else {
      showToast('配樂已暫停');
    }
  }

  // Drawer Controls
  function openDrawer() {
    drawerBackdrop.classList.add('open');
    bookmarkDrawer.classList.add('open');
  }
  function closeDrawer() {
    drawerBackdrop.classList.remove('open');
    bookmarkDrawer.classList.remove('open');
  }

  // Font Scale
  function updateFontScale(delta) {
    textScale = Math.max(0.86, Math.min(1.24, +(textScale + delta).toFixed(2)));
    document.documentElement.style.setProperty('--text-scale', String(textScale));
    showToast(`閱讀字級：${Math.round(textScale * 100)}%`);
  }

  // Fullscreen Presentation Mode
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      fullscreenBtn.classList.add('active');
    } else {
      document.exitFullscreen?.().catch(() => {});
      fullscreenBtn.classList.remove('active');
    }
  }

  // Event Listeners
  openWithMusicBtn.addEventListener('click', () => {
    if (!audio.isPlaying) {
      audio.play();
      syncMusicUI();
    }
    goTo(1);
    const tr = audio.tracks[audio.currentTrackIndex];
    showToast(`♪ 已開啟三首古典配樂連續輪播：${tr.title}`);
  });

  openSilentBtn.addEventListener('click', () => goTo(1));
  hardcoverTrigger.addEventListener('click', () => {
    if (!audio.isPlaying) {
      audio.play();
      syncMusicUI();
    }
    goTo(1);
    showToast('♪ 已翻開書頁並開啟三首古典配樂連續輪播');
  });
  brandHome.addEventListener('click', () => goTo(0));

  prevBtn.addEventListener('click', prevSpread);
  nextBtn.addEventListener('click', nextSpread);
  leftCornerHint.addEventListener('click', prevSpread);
  rightCornerHint.addEventListener('click', nextSpread);

  musicPlayBtn.addEventListener('click', toggleMusic);
  trackSelect.addEventListener('change', (e) => {
    const idx = Number(e.target.value);
    audio.selectTrack(idx);
    if (!audio.isPlaying) {
      audio.play();
      syncMusicUI();
    }
    const tr = audio.tracks[idx];
    showToast(`♪ 切換曲目：${tr.title}（${tr.subtitle}）`);
  });
  volumeSlider.addEventListener('input', (e) => {
    audio.setVolume(e.target.value);
  });

  tocToggleBtn.addEventListener('click', openDrawer);
  silkRibbon.addEventListener('click', openDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  drawerClose.addEventListener('click', closeDrawer);

  if (bookModalClose) bookModalClose.addEventListener('click', closeBookModal);
  if (bookModalDoneBtn) bookModalDoneBtn.addEventListener('click', closeBookModal);
  if (bookModalBackdrop) {
    bookModalBackdrop.addEventListener('click', (e) => {
      if (e.target === bookModalBackdrop) closeBookModal();
    });
  }

  fontDownBtn.addEventListener('click', () => updateFontScale(-0.08));
  fontUpBtn.addEventListener('click', () => updateFontScale(0.08));
  fullscreenBtn.addEventListener('click', toggleFullscreen);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
    if (e.key === 'Escape') {
      closeBookModal();
      closeDrawer();
      return;
    }
    if (bookModalBackdrop && bookModalBackdrop.classList.contains('open')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      nextSpread();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      prevSpread();
    } else if (e.key.toLowerCase() === 'm') {
      toggleMusic();
    }
  });

  // Touch swipe for mobile / tablet
  openBookShell.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  openBookShell.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 65) {
      if (dx < 0) nextSpread();
      else prevSpread();
    }
    touchStartX = null;
  }, { passive: true });

  // Initialize
  buildNavigationUI();
  syncMusicUI();
  render('next', false);
})();
