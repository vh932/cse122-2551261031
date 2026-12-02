(() => {
  'use strict';

  const STORAGE_KEY = 'van-phap-quy-tong-v1';
  const LESSONS = window.CSS_LESSONS;
  const REALMS = window.CULTIVATION_REALMS;

  const defaultState = () => ({
    activeTrack: 'selector',
    activeIndex: { selector: 0, property: 0 },
    completedIds: [],
    drafts: {},
    qiPoints: 0
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        activeIndex: {
          selector: parsed?.activeIndex?.selector ?? 0,
          property: parsed?.activeIndex?.property ?? 0
        },
        completedIds: Array.isArray(parsed?.completedIds) ? parsed.completedIds : [],
        drafts: parsed?.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {}
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  // DOM References
  const el = {
    tabs: document.querySelectorAll('.path-tab'),
    progressSelector: document.getElementById('progress-selector'),
    progressProperty: document.getElementById('progress-property'),
    hudRealmIcon: document.getElementById('hud-realm-icon'),
    hudRealmName: document.getElementById('hud-realm-name'),
    hudQiBar: document.getElementById('hud-qi-bar'),
    hudQiPoints: document.getElementById('hud-qi-points'),
    openRealmModal: document.getElementById('open-realm-modal'),
    closeRealmModal: document.getElementById('close-realm-modal'),
    realmModal: document.getElementById('realm-modal'),
    modalCurrentRealm: document.getElementById('modal-current-realm'),
    modalTotalQi: document.getElementById('modal-total-qi'),
    modalCompletedCount: document.getElementById('modal-completed-count'),
    realmLadder: document.getElementById('realm-ladder'),
    openTangKinhCac: document.getElementById('open-tang-kinh-cac'),
    closeTangKinhCac: document.getElementById('close-tang-kinh-cac'),
    tangKinhCacModal: document.getElementById('tang-kinh-cac-modal'),
    tangKinhCacGrid: document.getElementById('tang-kinh-cac-grid'),
    btnResetProgress: document.getElementById('btn-reset-progress'),

    trackCountBadge: document.getElementById('track-count-badge'),
    lessonList: document.getElementById('lesson-list'),
    lessonChapterTag: document.getElementById('lesson-chapter-tag'),
    lessonRewardTag: document.getElementById('lesson-reward-tag'),
    lessonStatusTag: document.getElementById('lesson-status-tag'),
    lessonTitle: document.getElementById('lesson-title'),
    lessonLore: document.getElementById('lesson-lore'),
    lessonObjectiveText: document.getElementById('lesson-objective-text'),
    hintDrawer: document.getElementById('hint-drawer'),
    lessonHintText: document.getElementById('lesson-hint-text'),
    domStructureView: document.getElementById('dom-structure-view'),
    sandboxLegend: document.getElementById('sandbox-legend'),
    sandboxHost: document.getElementById('sandbox-host'),

    editorContextHint: document.getElementById('editor-context-hint'),
    codePrefix: document.getElementById('code-prefix'),
    codeSuffix: document.getElementById('code-suffix'),
    cssEditor: document.getElementById('css-editor'),
    btnToggleHint: document.getElementById('btn-toggle-hint'),
    btnResetCode: document.getElementById('btn-reset-code'),
    btnRunCheck: document.getElementById('btn-run-check'),
    feedbackBanner: document.getElementById('feedback-banner'),
    btnNextLesson: document.getElementById('btn-next-lesson'),

    breakthroughOverlay: document.getElementById('breakthrough-overlay'),
    breakthroughIcon: document.getElementById('breakthrough-icon'),
    breakthroughTitle: document.getElementById('breakthrough-title'),
    breakthroughDesc: document.getElementById('breakthrough-desc'),
    btnCloseBreakthrough: document.getElementById('btn-close-breakthrough')
  };

  // Isolated Shadow DOM Sandbox
  const shadowRoot = el.sandboxHost.attachShadow({ mode: 'open' });

  const SANDBOX_BASE_CSS = `
    :host {
      display: block;
      font-family: 'Inter', system-ui, sans-serif;
      color: #e2e8f0;
      font-size: 14px;
    }
    * {
      box-sizing: border-box;
    }
    .sandbox-root {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .linh-vien, .quang-truong, .dai-dien, .tu-bao-cac,
    .ngoai-vien, .su-ton, .luyen-dan-phong, .tang-bao-cac,
    .tinh-that, .ho-tong-doi, .dong-phu, .mat-that, .nhanh-phu {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      padding: 12px;
      border-radius: 10px;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(148, 163, 184, 0.25);
    }
    .dong-phu, .mat-that, .nhanh-phu {
      width: 100%;
      background: rgba(30, 41, 59, 0.65);
      border-style: dashed;
      border-color: rgba(56, 189, 248, 0.35);
    }
    linh-thao, da-cuoi, tu-si, dan-duoc, phe-lieu,
    linh-thach, phap-bao, bo-doan, .dan-lo {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      border-radius: 8px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(148, 163, 184, 0.3);
      font-weight: 500;
      transition: all 0.22s ease;
      position: relative;
    }
    .dan-lo {
      border-color: rgba(248, 113, 113, 0.5);
      background: rgba(127, 29, 29, 0.35);
    }
    [data-target="true"] {
      border: 1.5px dashed #fbbf24 !important;
      box-shadow: 0 0 12px rgba(251, 191, 36, 0.22);
    }
    .is-matched {
      outline: 2px solid #2dd4bf;
      outline-offset: 2px;
      background: rgba(20, 184, 166, 0.22) !important;
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.42) !important;
      transform: translateY(-2px);
    }
    .is-matched::after {
      content: '✓';
      margin-left: 6px;
      font-size: 11px;
      font-weight: 700;
      color: #042f2e;
      background: #2dd4bf;
      border-radius: 999px;
      padding: 1px 5px;
    }
  `;

  function getCurrentLessons() {
    return LESSONS[state.activeTrack] || [];
  }

  function getCurrentLesson() {
    const list = getCurrentLessons();
    const idx = Math.min(state.activeIndex[state.activeTrack] || 0, list.length - 1);
    return list[idx];
  }

  function getRealmForQi(qi) {
    let current = REALMS[0];
    let next = null;
    for (let i = 0; i < REALMS.length; i++) {
      if (qi >= REALMS[i].minQi) {
        current = REALMS[i];
        next = REALMS[i + 1] || null;
      }
    }
    return { current, next };
  }

  function updateHud() {
    const selTotal = LESSONS.selector.length;
    const propTotal = LESSONS.property.length;
    const selDone = LESSONS.selector.filter((l) => state.completedIds.includes(l.id)).length;
    const propDone = LESSONS.property.filter((l) => state.completedIds.includes(l.id)).length;

    el.progressSelector.textContent = `${selDone}/${selTotal}`;
    el.progressProperty.textContent = `${propDone}/${propTotal}`;

    const { current, next } = getRealmForQi(state.qiPoints);
    el.hudRealmIcon.textContent = current.icon;
    el.hudRealmName.textContent = current.name;
    el.hudQiPoints.textContent = `${state.qiPoints} Linh Lực`;

    if (next) {
      const span = next.minQi - current.minQi;
      const progress = Math.max(0, Math.min(100, ((state.qiPoints - current.minQi) / span) * 100));
      el.hudQiBar.style.width = `${progress}%`;
    } else {
      el.hudQiBar.style.width = '100%';
    }
  }

  function renderTabs() {
    el.tabs.forEach((tab) => {
      const isActive = tab.dataset.track === state.activeTrack;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
  }

  function renderLessonList() {
    const list = getCurrentLessons();
    const currentIdx = state.activeIndex[state.activeTrack] || 0;
    el.trackCountBadge.textContent = `${list.length} chương`;
    el.lessonList.innerHTML = '';

    list.forEach((lesson, index) => {
      const isCompleted = state.completedIds.includes(lesson.id);
      const isActive = index === currentIdx;

      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lesson-item${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}`;
      btn.innerHTML = `
        <span class="lesson-num">${index + 1}</span>
        <span class="lesson-item-meta">
          <span class="lesson-item-title">${escapeHtml(lesson.title)}</span>
          <span class="lesson-item-sub">+${lesson.reward} Linh Lực</span>
        </span>
        <span class="lesson-seal">${isCompleted ? '💠' : '○'}</span>
      `;
      btn.addEventListener('click', () => {
        navigate(`#/bai-hoc/${lesson.id}`);
      });
      li.appendChild(btn);
      el.lessonList.appendChild(li);
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightDomHtml(rawHtml) {
    // Strip internal data-target="true" attribute so learners deduce selectors from real attributes
    const cleanHtml = rawHtml.replace(/\sdata-target="true"/g, '');
    const escaped = escapeHtml(cleanHtml);
    return escaped.replace(/(&lt;\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?&gt;)/g, (_, open, tag, attrs, close) => {
      const coloredAttrs = attrs.replace(
        /([a-zA-Z0-9-]+)=(&quot;[^&]*&quot;)/g,
        '<span class="hl-attr">$1</span>=<span class="hl-val">$2</span>'
      );
      return `<span class="hl-tag">${open}${tag}</span>${coloredAttrs}<span class="hl-tag">${close}</span>`;
    });
  }

  function renderSandbox(lesson, userCode) {
    if (state.activeTrack === 'selector') {
      shadowRoot.innerHTML = `
        <style>${SANDBOX_BASE_CSS}</style>
        <div class="sandbox-root" data-sandbox-root="true">${lesson.html}</div>
      `;
      highlightSelectorMatches(userCode);
    } else {
      const userRule = userCode ? `${lesson.targetSelector} {\n${userCode}\n}` : '';
      shadowRoot.innerHTML = `
        <style>${SANDBOX_BASE_CSS}\n${lesson.baseCss || ''}\n${userRule}</style>
        <div class="sandbox-root" data-sandbox-root="true">${lesson.html}</div>
      `;
    }
  }

  function queryLessonElements(selector) {
    const trimmed = selector.trim();
    if (!trimmed) return { valid: true, elements: [] };
    try {
      const all = Array.from(shadowRoot.querySelectorAll(trimmed));
      const filtered = all.filter(
        (node) => node.tagName !== 'STYLE' && !node.hasAttribute('data-sandbox-root')
      );
      return { valid: true, elements: filtered };
    } catch {
      return { valid: false, elements: [] };
    }
  }

  function highlightSelectorMatches(selector) {
    shadowRoot.querySelectorAll('.is-matched').forEach((node) => node.classList.remove('is-matched'));
    const { valid, elements } = queryLessonElements(selector);
    if (!valid) return;
    elements.forEach((node) => node.classList.add('is-matched'));
  }

  function setFeedback(type, icon, message, showNext = false) {
    el.feedbackBanner.className = 'feedback-banner';
    if (type === 'success') el.feedbackBanner.classList.add('is-success');
    if (type === 'error') el.feedbackBanner.classList.add('is-error');
    if (type === 'partial') el.feedbackBanner.classList.add('is-partial');

    el.feedbackBanner.querySelector('.feedback-icon').textContent = icon;
    el.feedbackBanner.querySelector('.feedback-text').textContent = message;
    el.btnNextLesson.hidden = !showNext;
  }

  function renderActiveLesson() {
    const lesson = getCurrentLesson();
    if (!lesson) return;

    const isDone = state.completedIds.includes(lesson.id);
    el.lessonChapterTag.textContent = lesson.chapter;
    el.lessonRewardTag.textContent = `+${lesson.reward} Linh Lực`;
    el.lessonStatusTag.textContent = isDone ? 'Đã Ngộ Đạo ✓' : 'Chưa Ngộ Đạo';
    el.lessonStatusTag.classList.toggle('done', isDone);

    el.lessonTitle.textContent = lesson.title;
    el.lessonLore.innerHTML = lesson.lore;
    el.lessonObjectiveText.innerHTML = lesson.objective;
    el.lessonHintText.innerHTML = lesson.hint;
    el.hintDrawer.hidden = true;

    el.domStructureView.innerHTML = highlightDomHtml(lesson.html);

    const isSelector = state.activeTrack === 'selector';
    el.sandboxLegend.style.display = isSelector ? 'flex' : 'none';
    el.editorContextHint.textContent = isSelector
      ? 'Nhập CSS Selector'
      : `Pháp quyết cho ${lesson.targetSelector}`;

    if (isSelector) {
      el.codePrefix.hidden = true;
      el.codeSuffix.hidden = true;
      el.cssEditor.classList.remove('indented');
      el.cssEditor.rows = 2;
      el.cssEditor.placeholder = lesson.placeholder || 'Nhập CSS selector...';
    } else {
      el.codePrefix.hidden = false;
      el.codeSuffix.hidden = false;
      el.codePrefix.textContent = lesson.codePrefix;
      el.codeSuffix.textContent = lesson.codeSuffix;
      el.cssEditor.classList.add('indented');
      el.cssEditor.rows = 4;
      el.cssEditor.placeholder = 'Nhập các thuộc tính CSS...';
    }

    const savedDraft = state.drafts[lesson.id];
    const initialCode = savedDraft !== undefined ? savedDraft : lesson.starterCode || '';
    el.cssEditor.value = initialCode;

    renderSandbox(lesson, initialCode);
    setFeedback(
      'idle',
      '🕯️',
      isDone
        ? 'Bí kíp này đã thông thấu! Bạn có thể luyện lại hoặc tiến tới chương tiếp theo.'
        : 'Hãy nhập Thần Thức / Pháp Quyết rồi nhấn Vận Công (Ctrl+Enter).',
      isDone
    );
  }

  function completeLesson(lesson) {
    const firstTime = !state.completedIds.includes(lesson.id);
    const prevRealm = getRealmForQi(state.qiPoints).current;

    if (firstTime) {
      state.completedIds.push(lesson.id);
      state.qiPoints += lesson.reward;
    }
    saveState();
    updateHud();
    renderLessonList();

    el.lessonStatusTag.textContent = 'Đã Ngộ Đạo ✓';
    el.lessonStatusTag.classList.add('done');

    const msg = firstTime
      ? `Đột phá thành công! Bạn đã lĩnh ngộ ${lesson.chapter} và nhận +${lesson.reward} Linh Lực.`
      : `Vận công viên mãn! Thần thức của bạn với ${lesson.chapter} càng thêm tinh thuần.`;
    setFeedback('success', '✨', msg, true);

    if (firstTime) {
      const nextRealm = getRealmForQi(state.qiPoints).current;
      if (nextRealm.id !== prevRealm.id) {
        showBreakthrough(nextRealm);
      }
    }
  }

  function validateCurrentLesson() {
    const lesson = getCurrentLesson();
    const code = el.cssEditor.value.trim();

    if (!code) {
      setFeedback('error', '⚠️', 'Ngọc giản còn trống! Hãy nhập CSS trước khi vận công.');
      return;
    }

    if (state.activeTrack === 'selector') {
      const { valid, elements } = queryLessonElements(code);
      if (!valid) {
        setFeedback('error', '💢', 'Tẩu Hỏa Nhập Ma! Cú pháp CSS Selector không hợp lệ.');
        return;
      }

      const targets = Array.from(shadowRoot.querySelectorAll('[data-target="true"]'));
      const matchedSet = new Set(elements);
      const targetSet = new Set(targets);

      const hitCount = targets.filter((t) => matchedSet.has(t)).length;
      const extraCount = elements.filter((m) => !targetSet.has(m)).length;

      if (hitCount === targetSet.size && extraCount === 0) {
        completeLesson(lesson);
      } else if (hitCount > 0) {
        setFeedback(
          'partial',
          '🔥',
          `Linh khí chưa thuần: Đã khóa ${hitCount}/${targetSet.size} mục tiêu${
            extraCount > 0 ? ` và chọn dư ${extraCount} phần tử ngoài mục tiêu` : ''
          }.`
        );
      } else {
        setFeedback(
          'error',
          '💨',
          `Thần thức chưa chạm tới mục tiêu nào (${elements.length} phần tử bị chọn nhầm). Hãy xem lại Linh Mạch Đồ!`
        );
      }
    } else {
      renderSandbox(lesson, code);
      const targetEl = shadowRoot.querySelector(lesson.targetSelector);
      if (!targetEl) {
        setFeedback('error', '💢', 'Không tìm thấy phần tử mục tiêu trong Sa Bàn.');
        return;
      }

      const cs = getComputedStyle(targetEl);
      for (const check of lesson.checks) {
        if (typeof check.custom === 'function') {
          if (!check.custom(targetEl, cs)) {
            setFeedback('partial', '⚡', `Pháp quyết chưa chuẩn: ${check.label}.`);
            return;
          }
        } else {
          const actual = cs[check.prop];
          if (actual !== check.expected) {
            setFeedback('partial', '⚡', `Pháp quyết chưa chuẩn: ${check.label}.`);
            return;
          }
        }
      }

      completeLesson(lesson);
    }
  }

  function showBreakthrough(realm) {
    el.breakthroughIcon.textContent = realm.icon;
    el.breakthroughTitle.textContent = realm.name;
    el.breakthroughDesc.textContent = realm.desc;
    el.breakthroughOverlay.hidden = false;
  }

  function renderRealmModal() {
    const { current } = getRealmForQi(state.qiPoints);
    const totalLessons = LESSONS.selector.length + LESSONS.property.length;

    el.modalCurrentRealm.textContent = `${current.icon} ${current.name}`;
    el.modalTotalQi.textContent = `${state.qiPoints} Linh Lực`;
    el.modalCompletedCount.textContent = `${state.completedIds.length} / ${totalLessons}`;

    el.realmLadder.innerHTML = '';
    REALMS.forEach((realm) => {
      const unlocked = state.qiPoints >= realm.minQi;
      const isCurrent = realm.id === current.id;
      const li = document.createElement('li');
      li.className = `realm-step${unlocked ? ' unlocked' : ''}${isCurrent ? ' current' : ''}`;
      li.innerHTML = `
        <span class="realm-step-icon">${realm.icon}</span>
        <div class="realm-step-body">
          <strong>${realm.name}${isCurrent ? ' (Hiện tại)' : ''}</strong>
          <small>${realm.desc}</small>
        </div>
        <span class="realm-step-req">${realm.minQi} LL</span>
      `;
      el.realmLadder.appendChild(li);
    });
  }

  function getFirstLessonId() {
    return LESSONS.selector[0]?.id || 'sel-1';
  }

  function findLessonById(rawId) {
    const normalized = rawId
      .replace(/^selector-/, 'sel-')
      .replace(/^property-/, 'prop-');
    for (const track of ['selector', 'property']) {
      const list = LESSONS[track] || [];
      const index = list.findIndex((l) => l.id === rawId || l.id === normalized);
      if (index !== -1) {
        return { track, index, lesson: list[index] };
      }
    }
    return null;
  }

  function navigate(hash) {
    if (window.location.hash === hash) {
      handleRoute();
    } else {
      window.location.hash = hash;
    }
  }

  function renderTangKinhCacModal() {
    const currentLesson = getCurrentLesson();
    const tracks = [
      { key: 'selector', title: '👁️ Hệ Thần Thức (CSS Selectors)' },
      { key: 'property', title: '⚡ Hệ Pháp Quyết (CSS Properties)' }
    ];

    el.tangKinhCacGrid.innerHTML = '';
    tracks.forEach(({ key, title }) => {
      const section = document.createElement('section');
      section.className = 'library-track-section';

      const heading = document.createElement('h3');
      heading.textContent = title;
      section.appendChild(heading);

      const ul = document.createElement('ul');
      ul.className = 'library-list';

      (LESSONS[key] || []).forEach((lesson) => {
        const isDone = state.completedIds.includes(lesson.id);
        const isCurrent = currentLesson && currentLesson.id === lesson.id;

        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `library-item${isCurrent ? ' active' : ''}`;
        btn.innerHTML = `
          <span class="library-item-title">${isDone ? '💠' : '○'} ${escapeHtml(lesson.title)}</span>
          <span class="library-item-meta">+${lesson.reward} LL</span>
        `;
        btn.addEventListener('click', () => {
          navigate(`#/bai-hoc/${lesson.id}`);
        });
        li.appendChild(btn);
        ul.appendChild(li);
      });

      section.appendChild(ul);
      el.tangKinhCacGrid.appendChild(section);
    });
  }

  function handleRoute() {
    const rawHash = window.location.hash || '';
    const path = rawHash.replace(/^#/, '');

    if (path === '' || path === '/') {
      el.tangKinhCacModal.hidden = true;
      renderAll();
      return;
    }

    if (path === '/he-than-thuc' || path === '/he-phap-quyet') {
      el.tangKinhCacModal.hidden = true;
      state.activeTrack = path === '/he-than-thuc' ? 'selector' : 'property';
      saveState();
      renderAll();
      return;
    }

    if (path === '/tang-kinh-cac') {
      renderAll();
      renderTangKinhCacModal();
      el.tangKinhCacModal.hidden = false;
      return;
    }

    if (path.startsWith('/bai-hoc/')) {
      const id = decodeURIComponent(path.slice('/bai-hoc/'.length));
      const found = findLessonById(id);
      if (found) {
        el.tangKinhCacModal.hidden = true;
        state.activeTrack = found.track;
        state.activeIndex[found.track] = found.index;
        saveState();
        renderAll();
        return;
      }
    }

    // Invalid or unknown hash: redirect to first lesson
    window.location.hash = `#/bai-hoc/${getFirstLessonId()}`;
  }

  function goToNextLesson() {
    const list = getCurrentLessons();
    const cur = state.activeIndex[state.activeTrack] || 0;
    let nextLesson;
    if (cur < list.length - 1) {
      nextLesson = list[cur + 1];
    } else {
      const otherTrack = state.activeTrack === 'selector' ? 'property' : 'selector';
      nextLesson = LESSONS[otherTrack]?.[0];
    }
    navigate(`#/bai-hoc/${nextLesson ? nextLesson.id : getFirstLessonId()}`);
  }

  function renderAll() {
    renderTabs();
    updateHud();
    renderLessonList();
    renderActiveLesson();
  }

  // Event Listeners
  el.tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const track = tab.dataset.track;
      if (track) {
        navigate(track === 'selector' ? '#/he-than-thuc' : '#/he-phap-quyet');
      }
    });
  });

  el.cssEditor.addEventListener('input', () => {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    const val = el.cssEditor.value;
    state.drafts[lesson.id] = val;
    saveState();
    renderSandbox(lesson, val);
  });

  el.cssEditor.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      validateCurrentLesson();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const start = el.cssEditor.selectionStart;
      const end = el.cssEditor.selectionEnd;
      el.cssEditor.value =
        el.cssEditor.value.substring(0, start) + '  ' + el.cssEditor.value.substring(end);
      el.cssEditor.selectionStart = el.cssEditor.selectionEnd = start + 2;
    }
  });

  el.btnRunCheck.addEventListener('click', validateCurrentLesson);

  el.btnToggleHint.addEventListener('click', () => {
    el.hintDrawer.hidden = !el.hintDrawer.hidden;
  });

  el.btnResetCode.addEventListener('click', () => {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    const starter = lesson.starterCode || '';
    el.cssEditor.value = starter;
    delete state.drafts[lesson.id];
    saveState();
    renderSandbox(lesson, starter);
    setFeedback('idle', '🕯️', 'Đã khôi phục ngọc giản về trạng thái ban đầu.');
  });

  el.btnNextLesson.addEventListener('click', goToNextLesson);

  el.openRealmModal.addEventListener('click', () => {
    renderRealmModal();
    el.realmModal.hidden = false;
  });

  el.closeRealmModal.addEventListener('click', () => {
    el.realmModal.hidden = true;
  });

  el.realmModal.addEventListener('click', (e) => {
    if (e.target === el.realmModal) {
      el.realmModal.hidden = true;
    }
  });

  el.openTangKinhCac.addEventListener('click', () => {
    navigate('#/tang-kinh-cac');
  });

  function closeTangKinhCac() {
    const cur = getCurrentLesson();
    navigate(`#/bai-hoc/${cur ? cur.id : getFirstLessonId()}`);
  }

  el.closeTangKinhCac.addEventListener('click', closeTangKinhCac);

  el.tangKinhCacModal.addEventListener('click', (e) => {
    if (e.target === el.tangKinhCacModal) {
      closeTangKinhCac();
    }
  });

  el.btnCloseBreakthrough.addEventListener('click', () => {
    el.breakthroughOverlay.hidden = true;
  });

  el.btnResetProgress.addEventListener('click', () => {
    if (window.confirm('Bạn có chắc muốn Trùng Tu (xóa toàn bộ Linh Lực và tiến độ)?')) {
      state = defaultState();
      saveState();
      navigate(`#/bai-hoc/${getFirstLessonId()}`);
    }
  });

  // Hash Routing Listeners & Boot
  window.addEventListener('hashchange', handleRoute);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleRoute);
  } else {
    handleRoute();
  }
})();
