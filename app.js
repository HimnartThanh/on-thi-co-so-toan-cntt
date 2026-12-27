(function () {
  const STORAGE_DONE_KEY = 'cstt_done_stages_v1';
  const STORAGE_THEME_KEY = 'cstt_theme_v1';

  const STAGE_ORDER = ['4a', '4b', '1', '2', '3a', '5', '6', '3b', 'tong-on'];

  function getAllStages() {
    const raw = []
      .concat(window.STAGES_PART1 || [])
      .concat(window.STAGES_PART2 || [])
      .concat(window.STAGES_PART3 || [])
      .concat(window.FINAL_EXAM_STAGE ? [window.FINAL_EXAM_STAGE] : []);
    const map = {};
    raw.forEach(s => { map[s.id] = s; });
    return STAGE_ORDER.map(id => map[id]).filter(Boolean);
  }

  let STAGES = [];
  let currentStageId = '4a';
  let doneSet = new Set();
  const exampleStepState = {}; // key: `${stageId}-ex-${idx}` -> revealed count
  const quizAnswers = {}; // key: `${stageId}-q-${idx}` -> chosen option index
  const examRevealState = {}; // key: `exam-${idx}` -> boolean

  function loadDone() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_DONE_KEY) || '[]');
      doneSet = new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      doneSet = new Set();
    }
  }

  function saveDone() {
    try {
      localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify(Array.from(doneSet)));
    } catch (_) {}
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(STORAGE_THEME_KEY, theme); } catch (_) {}
    const sun = document.getElementById('theme-icon-sun');
    const moon = document.getElementById('theme-icon-moon');
    if (sun && moon) {
      sun.classList.toggle('hidden', theme === 'dark');
      moon.classList.toggle('hidden', theme !== 'dark');
    }
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_THEME_KEY); } catch (_) {}
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark');
    } else {
      applyTheme('light');
    }
  }

  function triggerMathRender(el) {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(el || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }
  window.triggerMathRender = function () { triggerMathRender(document.getElementById('app-main')); };

  function updateProgressUI() {
    const count = doneSet.size;
    const total = STAGES.length;
    const topTxt = document.getElementById('top-progress-text');
    const footTxt = document.getElementById('foot-progress-label');
    if (topTxt) topTxt.textContent = 'Phương án C · ' + count + '/' + total + ' chặng';
    if (footTxt) footTxt.textContent = count + '/' + total + ' xong';
  }

  function renderStageStrip() {
    const strip = document.getElementById('stage-strip');
    strip.innerHTML = STAGES.map(s => {
      const isAct = s.id === currentStageId;
      const isDone = doneSet.has(s.id);
      const cls = 'stage-pill' + (isAct ? ' active' : '') + (isDone ? ' done' : '');
      const checkSvg = isDone
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>'
        : '<span class="dot ' + s.priority + '" aria-hidden="true"></span>';
      return '<button type="button" class="' + cls + '" data-stage="' + s.id + '">' + checkSvg + '<span>' + s.short + '</span></button>';
    }).join('');

    strip.querySelectorAll('.stage-pill').forEach(btn => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.stage));
    });

    const activePill = strip.querySelector('.stage-pill.active');
    if (activePill && activePill.scrollIntoView) {
      activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  function renderMenuDrawer() {
    const body = document.getElementById('drawer-menu-body');
    const cloHtml = `
      <div class="callout">
        <strong>Cấu trúc thi cuối kì (23.COMP1800)</strong>
        <p style="margin:4px 0 8px;font-size:0.82rem;color:var(--ink-muted)">50% quá trình + 50% cuối kì <strong>tự luận</strong>. Trọng tâm CLO 2, 4, 5 (vẫn ôn đủ 15 buổi đề phòng trang 9).</p>
        <table class="clo-table">
          <thead><tr><th>Nhóm</th><th>Nội dung</th><th>Cuối kì</th></tr></thead>
          <tbody>
            <tr><td>CLO 1</td><td>Giới hạn, liên tục</td><td>Ôn gọn</td></tr>
            <tr><td>CLO 2</td><td>Đạo hàm, vi phân, tích phân</td><td><strong>Trọng tâm</strong></td></tr>
            <tr><td>CLO 3</td><td>Chuỗi số, chuỗi lũy thừa</td><td>Ôn gọn</td></tr>
            <tr><td>CLO 4</td><td>Ma trận, hệ PT, KG vectơ, Euclid</td><td><strong>Trọng tâm</strong></td></tr>
            <tr><td>CLO 5</td><td>Ánh xạ tuyến tính, trị riêng, chéo hóa</td><td><strong>Trọng tâm</strong></td></tr>
          </tbody>
        </table>
      </div>
    `;

    const listHtml = STAGES.map((s, idx) => {
      const isAct = s.id === currentStageId;
      const isDone = doneSet.has(s.id);
      return `
        <button type="button" class="menu-stage-btn ${isAct ? 'active' : ''}" data-stage="${s.id}">
          <div>
            <div class="menu-stage-title">${idx + 1}. Chặng ${s.short}: ${s.title}</div>
            <div class="menu-stage-meta">${s.clo} &middot; ${s.time} &middot; ${s.subtitle}</div>
          </div>
          <span class="badge ${isDone ? 'ok' : s.priority}">${isDone ? 'Xong' : s.time}</span>
        </button>
      `;
    }).join('');

    body.innerHTML = cloHtml + listHtml + `
      <div style="padding-top:8px;">
        <button type="button" class="btn" id="btn-reset-progress" style="width:100%;">Đặt lại toàn bộ tiến độ</button>
      </div>
    `;

    body.querySelectorAll('.menu-stage-btn').forEach(b => {
      b.addEventListener('click', () => {
        closeDrawers();
        navigateTo(b.dataset.stage);
      });
    });

    const resetBtn = document.getElementById('btn-reset-progress');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        doneSet.clear();
        saveDone();
        updateProgressUI();
        renderStageStrip();
        renderCurrentStage();
        renderMenuDrawer();
      });
    }
  }

  function renderCasioDrawer() {
    const body = document.getElementById('drawer-casio-body');
    const items = window.CASIO_GUIDE || [];
    body.innerHTML = items.map(it => `
      <div class="concept-box">
        <h3>${it.title}</h3>
        <p style="font-size:0.84rem;color:var(--ink-muted);margin-bottom:8px;">${it.when}</p>
        <div class="formula-box" style="font-size:0.85rem;">
          <div><strong>fx-580VN X:</strong> ${it.fx580}</div>
          <div style="margin-top:6px;"><strong>fx-570VN PLUS:</strong> ${it.fx570}</div>
        </div>
        ${it.tip ? '<p style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-muted)"><strong>Mẹo:</strong> ' + it.tip + '</p>' : ''}
      </div>
    `).join('');
  }

  function openDrawer(id) {
    closeDrawers();
    if (id === 'drawer-menu') renderMenuDrawer();
    if (id === 'drawer-casio') renderCasioDrawer();
    document.getElementById('drawer-backdrop').classList.remove('hidden');
    document.getElementById(id).classList.remove('hidden');
  }

  function closeDrawers() {
    document.getElementById('drawer-backdrop').classList.add('hidden');
    document.getElementById('drawer-menu').classList.add('hidden');
    document.getElementById('drawer-casio').classList.add('hidden');
  }

  function renderCurrentStage() {
    const stage = STAGES.find(s => s.id === currentStageId) || STAGES[0];
    if (!stage) return;

    const idx = STAGES.findIndex(s => s.id === stage.id);
    const prevBtn = document.getElementById('btn-prev-stage');
    const nextBtn = document.getElementById('btn-next-stage');
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= STAGES.length - 1;

    const isDone = doneSet.has(stage.id);
    const main = document.getElementById('app-main');

    let html = `
      <section class="card stage-hero">
        <div class="stage-hero-top">
          <div class="badge-row">
            <span class="badge ${stage.priority}">${stage.priority === 'high' ? 'Ưu tiên cao (Thi cuối kì)' : (stage.priority === 'medium' ? 'Ôn gọn bổ trợ' : 'Tổng ôn tự luận')}</span>
            <span class="badge">${stage.clo}</span>
            <span class="badge">${stage.time}</span>
          </div>
          <button type="button" class="btn ${isDone ? 'ok' : 'primary'}" id="btn-toggle-done">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>${isDone ? 'Đã hoàn thành chặng này' : 'Đánh dấu đã hiểu chặng này'}</span>
          </button>
        </div>
        <div>
          <p class="eyebrow">Chặng ${stage.short} &middot; ${stage.subtitle}</p>
          <h1 class="stage-title">${stage.title}</h1>
        </div>
      </section>
    `;

    // 1. Glossary
    if (stage.glossary && stage.glossary.length) {
      html += `
        <section class="card">
          <div class="section-head">
            <div>
              <p class="eyebrow">Bước 1 &middot; Hiểu mọi từ mới trước khi học</p>
              <h2 class="section-title">Từ điển giải thích thuật ngữ</h2>
            </div>
          </div>
          <div class="glossary-grid">
            ${stage.glossary.map(g => `
              <div class="glossary-item">
                <div class="glossary-term">${g.term}</div>
                <p class="glossary-desc">${g.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    // 2. Exam Recognition
    if (stage.recognize && stage.recognize.length) {
      html += `
        <section class="card">
          <div class="section-head">
            <div>
              <p class="eyebrow">Bước 2 &middot; Đọc đề không bị đứng hình</p>
              <h2 class="section-title">Nhận dạng đề thi: Thấy chữ gì &rarr; Làm ngay bước nào</h2>
            </div>
          </div>
          <div class="recog-list">
            ${stage.recognize.map(r => `
              <div class="recog-row">
                <div class="recog-signal">${r.signal}</div>
                <div class="recog-action">${r.action}</div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    // 3. Theory & Formulas
    if (stage.concepts && stage.concepts.length) {
      html += `
        <section class="card">
          <div class="section-head">
            <div>
              <p class="eyebrow">Bước 3 &middot; Cốt lõi cần thuộc</p>
              <h2 class="section-title">Lý thuyết &amp; Công thức trọng tâm</h2>
            </div>
          </div>
          <div class="concept-list">
            ${stage.concepts.map(c => `
              <div class="concept-box">
                <h3>${c.title}</h3>
                <p>${c.body}</p>
                ${c.formula ? '<div class="formula-box">' + c.formula + '</div>' : ''}
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    // 4. Interactive Chalkboard Lab (if available)
    if (stage.labId && window.LABS && typeof window.LABS[stage.labId] === 'function') {
      html += `
        <section class="card">
          <div class="section-head">
            <div>
              <p class="eyebrow">Bảng đen tương tác &middot; Bấm trực tiếp trên điện thoại</p>
              <h2 class="section-title">Thầy vẽ bảng trực quan</h2>
            </div>
          </div>
          <div id="lab-mount-${stage.labId}"></div>
        </section>
      `;
    }

    // 5. Step-by-step Worked Examples
    if (stage.examples && stage.examples.length) {
      html += `
        <section class="card">
          <div class="section-head">
            <div>
              <p class="eyebrow">Bước 4 &middot; Không nhảy bước nào</p>
              <h2 class="section-title">Ví dụ giải tự luận từng bước</h2>
            </div>
          </div>
          ${stage.examples.map((ex, i) => {
            const key = stage.id + '-ex-' + i;
            if (exampleStepState[key] === undefined) exampleStepState[key] = 1;
            const shown = exampleStepState[key];
            const total = ex.steps.length;
            return `
              <div class="example-card" data-ex-key="${key}">
                <div style="font-weight:800;font-size:0.96rem;">${ex.title}</div>
                <div class="problem-box">${ex.problem}</div>
                <div class="step-list">
                  ${ex.steps.slice(0, shown).map((st, sIdx) => `
                    <div class="step-item ${sIdx === shown - 1 ? 'latest' : ''}">
                      <div class="step-label">Bước ${sIdx + 1}/${total}: ${st.label}</div>
                      ${st.math ? '<div class="step-math">' + st.math + '</div>' : ''}
                      ${st.note ? '<p class="step-note">' + st.note + '</p>' : ''}
                    </div>
                  `).join('')}
                </div>
                <div class="btn-row">
                  <button type="button" class="btn primary ex-next" data-key="${key}" data-total="${total}" ${shown >= total ? 'disabled' : ''}>
                    ${shown >= total ? 'Đã hiện đủ các bước' : 'Xem bước tiếp theo (' + shown + '/' + total + ')'}
                  </button>
                  <button type="button" class="btn ex-all" data-key="${key}" data-total="${total}">
                    ${shown >= total ? 'Thu gọn về Bước 1' : 'Hiện toàn bộ lời giải'}
                  </button>
                </div>
                ${ex.examTip ? '<div class="callout ok"><strong>Trình bày vào giấy thi:</strong> ' + ex.examTip + '</div>' : ''}
              </div>
            `;
          }).join('')}
        </section>
      `;
    }

    // 6. Traps & Casio
    if ((stage.traps && stage.traps.length) || (stage.casio && stage.casio.length)) {
      html += `<section class="card" style="display:flex;flex-direction:column;gap:12px;">`;
      if (stage.traps && stage.traps.length) {
        html += `
          <div class="callout warn">
            <strong>Bẫy hay mất điểm ở chặng này:</strong>
            <ul>${stage.traps.map(t => '<li>' + t + '</li>').join('')}</ul>
          </div>
        `;
      }
      if (stage.casio && stage.casio.length) {
        html += `
          <div class="callout">
            <strong>Mẹo bấm Casio kiểm tra nhanh:</strong>
            <ul>${stage.casio.map(c => '<li>' + c + '</li>').join('')}</ul>
          </div>
        `;
      }
      html += `</section>`;
    }

    // 7. Mock Final Exam (for Chặng 9 Tổng ôn)
    if (stage.mockExam && stage.mockExam.length) {
      html += `
        <section class="card">
          <div class="section-head">
            <div>
              <p class="eyebrow">Đề thi tự luận mô phỏng &middot; 90 phút &middot; 10 điểm</p>
              <h2 class="section-title">Đề Thi Cuối Kì Mẫu (Bám sát CLO 2, 4, 5)</h2>
            </div>
          </div>
          ${stage.mockExam.map((q, i) => {
            const key = 'exam-' + i;
            const open = !!examRevealState[key];
            return `
              <div class="example-card">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">
                  <strong style="font-size:0.98rem;">Câu ${q.num} (${q.points} điểm): ${q.title}</strong>
                  <span class="badge high">${q.clo}</span>
                </div>
                <div class="problem-box">${q.problem}</div>
                <div class="btn-row">
                  <button type="button" class="btn primary exam-toggle" data-key="${key}">
                    ${open ? 'Ẩn lời giải mẫu' : 'Xem lời giải chi tiết từng bước & thang điểm'}
                  </button>
                </div>
                ${open ? `
                  <div class="step-list">
                    ${q.steps.map((st, sIdx) => `
                      <div class="step-item">
                        <div class="step-label">Bước ${sIdx + 1}: ${st.label}</div>
                        ${st.math ? '<div class="step-math">' + st.math + '</div>' : ''}
                        ${st.note ? '<p class="step-note">' + st.note + '</p>' : ''}
                      </div>
                    `).join('')}
                  </div>
                  <div class="callout ok"><strong>Thang điểm chấm tự luận:</strong> ${q.rubric}</div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </section>
      `;
    }

    // 8. Self-Check Quiz
    if (stage.quiz && stage.quiz.length) {
      html += `
        <section class="card">
          <div class="section-head">
            <div>
              <p class="eyebrow">Bước 5 &middot; Tự kiểm tra độ hiểu bài</p>
              <h2 class="section-title">Bài kiểm tra nhanh cuối chặng</h2>
            </div>
          </div>
          ${stage.quiz.map((q, qIdx) => {
            const qKey = stage.id + '-q-' + qIdx;
            const chosen = quizAnswers[qKey];
            const answered = chosen !== undefined;
            return `
              <div class="quiz-item">
                <div class="quiz-q">Câu ${qIdx + 1}: ${q.q}</div>
                <div class="quiz-opts">
                  ${q.options.map((opt, oIdx) => {
                    let cls = 'quiz-opt';
                    if (answered) {
                      if (oIdx === q.answer) cls += ' correct';
                      else if (oIdx === chosen) cls += ' wrong';
                    }
                    return '<button type="button" class="' + cls + '" data-qkey="' + qKey + '" data-oidx="' + oIdx + '">' + opt + '</button>';
                  }).join('')}
                </div>
                ${answered ? `
                  <div class="quiz-explain callout ${chosen === q.answer ? 'ok' : 'err'}">
                    <strong>${chosen === q.answer ? 'Chính xác!' : 'Chưa đúng rồi, xem giải thích nhé:'}</strong> ${q.explain}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </section>
      `;
    }

    main.innerHTML = html;

    // Bind events
    document.getElementById('btn-toggle-done').addEventListener('click', () => {
      if (doneSet.has(stage.id)) doneSet.delete(stage.id);
      else doneSet.add(stage.id);
      saveDone();
      updateProgressUI();
      renderStageStrip();
      renderCurrentStage();
    });

    main.querySelectorAll('.ex-next').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.key;
        const tot = Number(btn.dataset.total);
        exampleStepState[k] = Math.min(tot, (exampleStepState[k] || 1) + 1);
        renderCurrentStage();
      });
    });

    main.querySelectorAll('.ex-all').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.key;
        const tot = Number(btn.dataset.total);
        exampleStepState[k] = (exampleStepState[k] >= tot) ? 1 : tot;
        renderCurrentStage();
      });
    });

    main.querySelectorAll('.exam-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.key;
        examRevealState[k] = !examRevealState[k];
        renderCurrentStage();
      });
    });

    main.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        quizAnswers[btn.dataset.qkey] = Number(btn.dataset.oidx);
        renderCurrentStage();
      });
    });

    // Mount interactive lab if present
    if (stage.labId && window.LABS && typeof window.LABS[stage.labId] === 'function') {
      const mountEl = document.getElementById('lab-mount-' + stage.labId);
      if (mountEl) window.LABS[stage.labId](mountEl, triggerMathRender);
    }

    triggerMathRender(main);
  }

  function navigateTo(stageId, skipScroll) {
    if (!STAGES.some(s => s.id === stageId)) stageId = STAGES[0].id;
    currentStageId = stageId;
    if (window.location.hash !== '#' + stageId) {
      history.replaceState(null, '', '#' + stageId);
    }
    renderStageStrip();
    renderCurrentStage();
    if (!skipScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function init() {
    STAGES = getAllStages();
    loadDone();
    initTheme();
    updateProgressUI();

    document.getElementById('btn-theme').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
    document.getElementById('btn-menu').addEventListener('click', () => openDrawer('drawer-menu'));
    document.getElementById('btn-foot-menu').addEventListener('click', () => openDrawer('drawer-menu'));
    document.getElementById('btn-casio').addEventListener('click', () => openDrawer('drawer-casio'));
    document.getElementById('close-menu').addEventListener('click', closeDrawers);
    document.getElementById('close-casio').addEventListener('click', closeDrawers);
    document.getElementById('drawer-backdrop').addEventListener('click', closeDrawers);

    document.getElementById('btn-prev-stage').addEventListener('click', () => {
      const idx = STAGES.findIndex(s => s.id === currentStageId);
      if (idx > 0) navigateTo(STAGES[idx - 1].id);
    });
    document.getElementById('btn-next-stage').addEventListener('click', () => {
      const idx = STAGES.findIndex(s => s.id === currentStageId);
      if (idx < STAGES.length - 1) navigateTo(STAGES[idx + 1].id);
    });

    const hashId = (window.location.hash || '').replace('#', '');
    navigateTo(STAGES.some(s => s.id === hashId) ? hashId : '4a', true);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
