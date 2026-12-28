(function () {
  const STORAGE_DONE_KEY = 'cstt_done_stages_v1';
  const STORAGE_THEME_KEY = 'cstt_theme_v1';
  const STORAGE_MODE_KEY = 'cstt_view_mode_v1';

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
  let viewMode = 'steps'; // 'steps' (default bite-sized) | 'all'
  const microStepIdx = {}; // stageId -> active micro-step index
  const microMaxSeen = {}; // stageId -> furthest visited micro-step index
  const exampleStepState = {};
  const quizAnswers = {};
  const examRevealState = {};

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

  function loadViewMode() {
    try {
      const m = localStorage.getItem(STORAGE_MODE_KEY);
      if (m === 'steps' || m === 'all') viewMode = m;
    } catch (_) {}
  }

  function setViewMode(m) {
    viewMode = m;
    try { localStorage.setItem(STORAGE_MODE_KEY, m); } catch (_) {}
    renderCurrentStage();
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

  // ==================== RENDER BLOCK HELPERS ====================
  function renderGlossaryBlock(items, partLabel) {
    return `
      <div class="section-head">
        <div>
          <p class="eyebrow">Từ điển giải thích thuật ngữ${partLabel ? ' · ' + partLabel : ''}</p>
          <h2 class="section-title">Hiểu từng từ mới trước khi học</h2>
        </div>
      </div>
      <div class="glossary-grid">
        ${items.map(g => `
          <div class="glossary-item">
            <div class="glossary-term">${g.term}</div>
            <p class="glossary-desc">${g.desc}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderRecognizeBlock(items) {
    return `
      <div class="section-head">
        <div>
          <p class="eyebrow">Đọc đề không bị đứng hình</p>
          <h2 class="section-title">Nhận dạng đề thi: Thấy chữ gì &rarr; Làm gì</h2>
        </div>
      </div>
      <div class="recog-list">
        ${items.map(r => `
          <div class="recog-row">
            <div class="recog-signal">${r.signal}</div>
            <div class="recog-action">${r.action}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderSingleConceptBlock(c, idx, total) {
    return `
      <div class="section-head">
        <div>
          <p class="eyebrow">Lý thuyết trọng tâm (${idx + 1}/${total})</p>
          <h2 class="section-title">${c.title}</h2>
        </div>
      </div>
      <div class="concept-box">
        <p>${c.body}</p>
        ${c.formula ? '<div class="formula-box">' + c.formula + '</div>' : ''}
      </div>
    `;
  }

  function renderExampleCard(stageId, ex, i) {
    const key = stageId + '-ex-' + i;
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
  }

  function renderTrapsCasioBlock(traps, casio) {
    let html = `
      <div class="section-head">
        <div>
          <p class="eyebrow">Cứu điểm phòng thi</p>
          <h2 class="section-title">Bẫy hay mất điểm &amp; Mẹo bấm Casio</h2>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
    `;
    if (traps && traps.length) {
      html += `
        <div class="callout warn">
          <strong>Bẫy hay mất điểm ở chặng này:</strong>
          <ul>${traps.map(t => '<li>' + t + '</li>').join('')}</ul>
        </div>
      `;
    }
    if (casio && casio.length) {
      html += `
        <div class="callout">
          <strong>Mẹo bấm Casio kiểm tra nhanh:</strong>
          <ul>${casio.map(c => '<li>' + c + '</li>').join('')}</ul>
        </div>
      `;
    }
    html += `</div>`;
    return html;
  }

  function renderExamQuestionCard(q, i) {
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
  }

  function renderQuizBlock(stageId, quiz) {
    return `
      <div class="section-head">
        <div>
          <p class="eyebrow">Tự kiểm tra độ hiểu bài</p>
          <h2 class="section-title">Bài kiểm tra nhanh cuối chặng</h2>
        </div>
      </div>
      ${quiz.map((q, qIdx) => {
        const qKey = stageId + '-q-' + qIdx;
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
    `;
  }

  // ==================== BUILD BITE-SIZED MICRO-STEPS ====================
  function buildMicroSteps(stage) {
    const steps = [];

    // 1. Glossary split into max 4 items per step
    if (stage.glossary && stage.glossary.length) {
      const chunkSize = 4;
      const totalParts = Math.ceil(stage.glossary.length / chunkSize);
      for (let i = 0; i < stage.glossary.length; i += chunkSize) {
        const partNum = Math.floor(i / chunkSize) + 1;
        const slice = stage.glossary.slice(i, i + chunkSize);
        const label = totalParts > 1 ? 'Từ điển (' + partNum + '/' + totalParts + ')' : 'Từ điển';
        steps.push({
          chip: label,
          render: () => renderGlossaryBlock(slice, totalParts > 1 ? 'Phần ' + partNum + '/' + totalParts : '')
        });
      }
    }

    // 2. Exam Recognition
    if (stage.recognize && stage.recognize.length) {
      steps.push({
        chip: 'Nhận dạng đề',
        render: () => renderRecognizeBlock(stage.recognize)
      });
    }

    // 3. Each concept gets its OWN micro-step!
    if (stage.concepts && stage.concepts.length) {
      stage.concepts.forEach((c, idx) => {
        steps.push({
          chip: 'Lý thuyết ' + (idx + 1),
          render: () => renderSingleConceptBlock(c, idx, stage.concepts.length)
        });
      });
    }

    // 4. Interactive Chalkboard Lab
    if (stage.labId && window.LABS && typeof window.LABS[stage.labId] === 'function') {
      steps.push({
        chip: 'Bảng tương tác',
        labId: stage.labId,
        render: () => `
          <div class="section-head">
            <div>
              <p class="eyebrow">Bảng đen tương tác &middot; Bấm trực tiếp trên điện thoại</p>
              <h2 class="section-title">Thầy vẽ bảng trực quan</h2>
            </div>
          </div>
          <div id="lab-mount-${stage.labId}"></div>
        `
      });
    }

    // 5. Each worked example gets its OWN micro-step!
    if (stage.examples && stage.examples.length) {
      stage.examples.forEach((ex, i) => {
        steps.push({
          chip: 'Ví dụ ' + (i + 1),
          render: () => `
            <div class="section-head">
              <div>
                <p class="eyebrow">Ví dụ giải tự luận (${i + 1}/${stage.examples.length})</p>
                <h2 class="section-title">Giải từng bước không nhảy bước</h2>
              </div>
            </div>
            ${renderExampleCard(stage.id, ex, i)}
          `
        });
      });
    }

    // 6. Traps & Casio
    if ((stage.traps && stage.traps.length) || (stage.casio && stage.casio.length)) {
      steps.push({
        chip: 'Bẫy & Casio',
        render: () => renderTrapsCasioBlock(stage.traps, stage.casio)
      });
    }

    // 7. Mock Exam questions (each question = 1 micro-step!)
    if (stage.mockExam && stage.mockExam.length) {
      stage.mockExam.forEach((q, i) => {
        steps.push({
          chip: 'Câu ' + q.num,
          render: () => `
            <div class="section-head">
              <div>
                <p class="eyebrow">Đề thi tự luận mẫu &middot; Câu ${q.num}/${stage.mockExam.length}</p>
                <h2 class="section-title">Tự làm ra nháp rồi mở lời giải kiểm tra</h2>
              </div>
            </div>
            ${renderExamQuestionCard(q, i)}
          `
        });
      });
    }

    // 8. Quiz
    if (stage.quiz && stage.quiz.length) {
      steps.push({
        chip: 'Kiểm tra',
        render: () => renderQuizBlock(stage.id, stage.quiz)
      });
    }

    return steps;
  }

  window.__buildMicroSteps = buildMicroSteps;

  function renderCurrentStage() {
    const stage = STAGES.find(s => s.id === currentStageId) || STAGES[0];
    if (!stage) return;

    const stageIdx = STAGES.findIndex(s => s.id === stage.id);
    document.getElementById('btn-prev-stage').disabled = stageIdx <= 0;
    document.getElementById('btn-next-stage').disabled = stageIdx >= STAGES.length - 1;

    const isDone = doneSet.has(stage.id);
    const main = document.getElementById('app-main');
    const microSteps = buildMicroSteps(stage);

    if (microStepIdx[stage.id] === undefined) microStepIdx[stage.id] = 0;
    if (microStepIdx[stage.id] >= microSteps.length) microStepIdx[stage.id] = microSteps.length - 1;
    const curMicro = microStepIdx[stage.id];
    microMaxSeen[stage.id] = Math.max(microMaxSeen[stage.id] || 0, curMicro);

    let html = `
      <section class="card stage-hero">
        <div class="stage-hero-top">
          <div class="badge-row">
            <span class="badge ${stage.priority}">${stage.priority === 'high' ? 'Ưu tiên cao' : (stage.priority === 'medium' ? 'Ôn gọn' : 'Tổng ôn')}</span>
            <span class="badge">${stage.clo}</span>
            <span class="badge">${stage.time}</span>
          </div>
          <button type="button" class="btn ${isDone ? 'ok' : ''}" id="btn-toggle-done">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>${isDone ? 'Đã xong chặng này' : 'Đánh dấu xong'}</span>
          </button>
        </div>
        <div>
          <p class="eyebrow">Chặng ${stage.short} &middot; ${stage.subtitle}</p>
          <h1 class="stage-title">${stage.title}</h1>
        </div>
        <div class="mode-toggle" role="group" aria-label="Chế độ hiển thị">
          <button type="button" class="mode-btn ${viewMode === 'steps' ? 'active' : ''}" id="btn-mode-steps">Học từng bước nhỏ (${microSteps.length} mẩu)</button>
          <button type="button" class="mode-btn ${viewMode === 'all' ? 'active' : ''}" id="btn-mode-all">Xem cả chặng</button>
        </div>
      </section>
    `;

    let labToMount = null;

    if (viewMode === 'steps' && microSteps.length > 0) {
      const pct = Math.round(((curMicro + 1) / microSteps.length) * 100);
      const activeStep = microSteps[curMicro];
      if (activeStep.labId) labToMount = activeStep.labId;
      const isLastMicro = curMicro >= microSteps.length - 1;
      const hasNextStage = stageIdx < STAGES.length - 1;

      html += `
        <section class="card micro-bar" id="micro-card-anchor">
          <div class="micro-bar-top">
            <strong style="font-size:0.9rem;">Mẩu ${curMicro + 1} / ${microSteps.length}: ${activeStep.chip}</strong>
            <span style="font-size:0.8rem;color:var(--ink-muted);">${pct}% chặng ${stage.short}</span>
          </div>
          <div class="micro-track" aria-hidden="true">
            <div class="micro-fill" style="width:${pct}%"></div>
          </div>
          <div class="micro-chips" role="tablist" aria-label="Các mẩu nhỏ trong chặng">
            ${microSteps.map((ms, mIdx) => {
              const cls = 'micro-chip' + (mIdx === curMicro ? ' active' : (mIdx < (microMaxSeen[stage.id] || 0) ? ' visited' : ''));
              return '<button type="button" class="' + cls + '" data-midx="' + mIdx + '">' + (mIdx + 1) + '. ' + ms.chip + '</button>';
            }).join('')}
          </div>
        </section>

        <section class="card">
          ${activeStep.render()}
          <div class="micro-footer">
            <button type="button" class="btn" id="btn-micro-prev" ${curMicro <= 0 ? 'disabled' : ''}>
              &larr; Mẩu trước
            </button>
            ${!isLastMicro ? `
              <button type="button" class="btn primary" id="btn-micro-next">
                Hiểu rồi, mẩu tiếp theo (${curMicro + 2}/${microSteps.length}) &rarr;
              </button>
            ` : `
              <button type="button" class="btn primary" id="btn-micro-finish">
                ${hasNextStage ? 'Xong chặng ' + stage.short + ' &rarr; Sang chặng ' + STAGES[stageIdx + 1].short : 'Hoàn thành toàn bộ 9 chặng!'}
              </button>
            `}
          </div>
        </section>
      `;
    } else {
      // Full-page overview mode
      if (stage.glossary && stage.glossary.length) {
        html += '<section class="card">' + renderGlossaryBlock(stage.glossary, '') + '</section>';
      }
      if (stage.recognize && stage.recognize.length) {
        html += '<section class="card">' + renderRecognizeBlock(stage.recognize) + '</section>';
      }
      if (stage.concepts && stage.concepts.length) {
        html += `
          <section class="card">
            <div class="section-head">
              <div>
                <p class="eyebrow">Cốt lõi cần thuộc</p>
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
      if (stage.labId && window.LABS && typeof window.LABS[stage.labId] === 'function') {
        labToMount = stage.labId;
        html += `
          <section class="card">
            <div class="section-head">
              <div>
                <p class="eyebrow">Bảng đen tương tác</p>
                <h2 class="section-title">Thầy vẽ bảng trực quan</h2>
              </div>
            </div>
            <div id="lab-mount-${stage.labId}"></div>
          </section>
        `;
      }
      if (stage.examples && stage.examples.length) {
        html += `
          <section class="card">
            <div class="section-head">
              <div>
                <p class="eyebrow">Không nhảy bước nào</p>
                <h2 class="section-title">Ví dụ giải tự luận từng bước</h2>
              </div>
            </div>
            ${stage.examples.map((ex, i) => renderExampleCard(stage.id, ex, i)).join('')}
          </section>
        `;
      }
      if ((stage.traps && stage.traps.length) || (stage.casio && stage.casio.length)) {
        html += '<section class="card">' + renderTrapsCasioBlock(stage.traps, stage.casio) + '</section>';
      }
      if (stage.mockExam && stage.mockExam.length) {
        html += `
          <section class="card">
            <div class="section-head">
              <div>
                <p class="eyebrow">Đề thi tự luận mô phỏng &middot; 90 phút &middot; 10 điểm</p>
                <h2 class="section-title">Đề Thi Cuối Kì Mẫu (Bám sát CLO 2, 4, 5)</h2>
              </div>
            </div>
            ${stage.mockExam.map((q, i) => renderExamQuestionCard(q, i)).join('')}
          </section>
        `;
      }
      if (stage.quiz && stage.quiz.length) {
        html += '<section class="card">' + renderQuizBlock(stage.id, stage.quiz) + '</section>';
      }
    }

    main.innerHTML = html;

    // Bind hero controls
    document.getElementById('btn-toggle-done').addEventListener('click', () => {
      if (doneSet.has(stage.id)) doneSet.delete(stage.id);
      else doneSet.add(stage.id);
      saveDone();
      updateProgressUI();
      renderStageStrip();
      renderCurrentStage();
    });
    document.getElementById('btn-mode-steps').addEventListener('click', () => setViewMode('steps'));
    document.getElementById('btn-mode-all').addEventListener('click', () => setViewMode('all'));

    // Bind micro-step navigation
    main.querySelectorAll('.micro-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        microStepIdx[stage.id] = Number(btn.dataset.midx);
        renderCurrentStage();
        scrollToMicroAnchor();
      });
    });
    const mPrev = document.getElementById('btn-micro-prev');
    if (mPrev) {
      mPrev.addEventListener('click', () => {
        microStepIdx[stage.id] = Math.max(0, (microStepIdx[stage.id] || 0) - 1);
        renderCurrentStage();
        scrollToMicroAnchor();
      });
    }
    const mNext = document.getElementById('btn-micro-next');
    if (mNext) {
      mNext.addEventListener('click', () => {
        microStepIdx[stage.id] = Math.min(microSteps.length - 1, (microStepIdx[stage.id] || 0) + 1);
        renderCurrentStage();
        scrollToMicroAnchor();
      });
    }
    const mFin = document.getElementById('btn-micro-finish');
    if (mFin) {
      mFin.addEventListener('click', () => {
        doneSet.add(stage.id);
        saveDone();
        updateProgressUI();
        renderStageStrip();
        if (stageIdx < STAGES.length - 1) {
          navigateTo(STAGES[stageIdx + 1].id);
        } else {
          renderCurrentStage();
        }
      });
    }

    // Bind example steppers & exam toggles & quiz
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

    // Mount active interactive lab
    if (labToMount && window.LABS && typeof window.LABS[labToMount] === 'function') {
      const mountEl = document.getElementById('lab-mount-' + labToMount);
      if (mountEl) window.LABS[labToMount](mountEl, triggerMathRender);
    }

    // Keep active micro-chip visible
    const activeChip = main.querySelector('.micro-chip.active');
    if (activeChip && activeChip.scrollIntoView) {
      activeChip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    triggerMathRender(main);
  }

  function scrollToMicroAnchor() {
    const el = document.getElementById('micro-card-anchor');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 118;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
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
    loadViewMode();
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

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', init);
  }
})();
