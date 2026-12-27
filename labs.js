window.LABS = (function () {
  function fmt(n) {
    if (Number.isInteger(n)) return n < 0 ? '(' + n + ')' : '' + n;
    const s = Number(n.toFixed(2));
    return s < 0 ? '(' + s + ')' : '' + s;
  }

  function nice(n) {
    if (Math.abs(n) < 1e-9) return '0';
    return Number.isInteger(n) ? '' + n : '' + Number(n.toFixed(3));
  }

  // ==================== LAB 4A: MULTIPLICATION + DETERMINANT ====================
  function mountLab4A(el) {
    let tab = 'mul';
    let step = 1; // 1..4 for 2x2 mul
    const A = [[3, 2, 1], [0, -1, 4]];
    const B = [[1, 2], [3, 0], [4, -1]];
    let det2 = [[3, -2], [1, 4]];

    function render() {
      let html = `
        <div class="lab-shell">
          <div class="lab-tabs">
            <button type="button" class="btn ${tab === 'mul' ? 'primary' : ''}" data-ltab="mul">Nhân ma trận (2&times;3 &middot; 3&times;2)</button>
            <button type="button" class="btn ${tab === 'det' ? 'primary' : ''}" data-ltab="det">Thử bấm định thức 2&times;2</button>
          </div>
      `;

      if (tab === 'mul') {
        const r = Math.floor((step - 1) / 2);
        const c = (step - 1) % 2;
        const C = [[13, 5], [13, -4]];
        const prods = [0, 1, 2].map(k => A[r][k] * B[k][c]);

        html += `
          <div class="matrix-wrap">
            <div class="mat-bracket" style="grid-template-columns:repeat(3,44px)">
              ${A.map((row, ri) => row.map(v => '<div class="mat-cell ' + (ri === r ? 'hl-row' : '') + '">' + v + '</div>').join('')).join('')}
            </div>
            <strong>&middot;</strong>
            <div class="mat-bracket" style="grid-template-columns:repeat(2,44px)">
              ${B.map(row => row.map((v, ci) => '<div class="mat-cell ' + (ci === c ? 'hl-col' : '') + '">' + v + '</div>').join('')).join('')}
            </div>
            <strong>=</strong>
            <div class="mat-bracket" style="grid-template-columns:repeat(2,44px)">
              ${C.map((row, ri) => row.map((v, ci) => {
                const idx = ri * 2 + ci + 1;
                const isAct = (ri === r && ci === c);
                return '<button type="button" class="mat-cell ' + (isAct ? 'hl-active' : 'hl-ok') + '" data-mstep="' + idx + '">' + v + '</button>';
              }).join('')).join('')}
            </div>
          </div>
          <div style="font-size:0.84rem;font-weight:700;text-align:center;">
            Ô Hàng ${r + 1}, Cột ${c + 1} = Hàng ${r + 1} của A ghép Cột ${c + 1} của B:
          </div>
          <div class="pair-grid">
            ${[0, 1, 2].map(k => `
              <div class="pair-card">Đôi ${k + 1}: ${fmt(A[r][k])} &middot; ${fmt(B[k][c])} = ${prods[k]}</div>
            `).join('')}
          </div>
          <div class="callout ok" style="text-align:center;font-family:var(--font-mono);font-weight:800;">
            Cộng 3 tích lại: ${prods.map(v => fmt(v)).join(' + ')} = ${C[r][c]}
          </div>
          <div class="btn-row" style="justify-content:center;">
            <button type="button" class="btn" id="l4a-prev" ${step <= 1 ? 'disabled' : ''}>Ô trước</button>
            <button type="button" class="btn primary" id="l4a-next" ${step >= 4 ? 'disabled' : ''}>Ô tiếp theo (${step}/4)</button>
          </div>
        `;
      } else {
        const a = det2[0][0], b = det2[0][1], c = det2[1][0], d = det2[1][1];
        const val = a * d - b * c;
        html += `
          <p style="margin:0;font-size:0.85rem;color:var(--ink-muted)">Em đổi 4 con số bên dưới để xem công thức <strong>đường chéo chính trừ đường chéo phụ</strong> cập nhật ngay:</p>
          <div class="matrix-wrap">
            <div class="mat-bracket" style="grid-template-columns:repeat(2,56px)">
              <input type="number" class="mat-input hl-row" id="d2-00" value="${a}" aria-label="Phần tử a11" />
              <input type="number" class="mat-input hl-col" id="d2-01" value="${b}" aria-label="Phần tử a12" />
              <input type="number" class="mat-input hl-col" id="d2-10" value="${c}" aria-label="Phần tử a21" />
              <input type="number" class="mat-input hl-row" id="d2-11" value="${d}" aria-label="Phần tử a22" />
            </div>
          </div>
          <div class="callout ok" style="text-align:center;font-family:var(--font-mono);font-size:0.92rem;font-weight:700;">
            det(A) = (${fmt(a)} &middot; ${fmt(d)}) &minus; (${fmt(b)} &middot; ${fmt(c)}) = ${a * d} &minus; ${fmt(b * c)} = <u>${val}</u>
          </div>
        `;
      }

      html += `</div>`;
      el.innerHTML = html;

      el.querySelectorAll('[data-ltab]').forEach(btn => {
        btn.addEventListener('click', () => { tab = btn.dataset.ltab; render(); });
      });
      el.querySelectorAll('[data-mstep]').forEach(btn => {
        btn.addEventListener('click', () => { step = Number(btn.dataset.mstep); render(); });
      });
      const pBtn = el.querySelector('#l4a-prev');
      const nBtn = el.querySelector('#l4a-next');
      if (pBtn) pBtn.addEventListener('click', () => { step = Math.max(1, step - 1); render(); });
      if (nBtn) nBtn.addEventListener('click', () => { step = Math.min(4, step + 1); render(); });

      ['00', '01', '10', '11'].forEach(id => {
        const inp = el.querySelector('#d2-' + id);
        if (inp) {
          inp.addEventListener('input', () => {
            det2[Number(id[0])][Number(id[1])] = Number(inp.value) || 0;
            render();
          });
        }
      });
    }
    render();
  }

  // ==================== LAB 4B: 2x2 INVERSE CALCULATOR ====================
  function mountLab4B(el) {
    let M = [[2, 1], [3, 2]];

    function render() {
      const a = M[0][0], b = M[0][1], c = M[1][0], d = M[1][1];
      const det = a * d - b * c;
      const ok = det !== 0;

      el.innerHTML = `
        <div class="lab-shell">
          <p style="margin:0;font-size:0.86rem;color:var(--ink-muted)">Thử nhập 4 số bất kỳ vào ma trận 2&times;2 để xem máy kiểm tra khả nghịch và lập $A^{-1}$ từng bước:</p>
          <div class="matrix-wrap">
            <div class="mat-bracket" style="grid-template-columns:repeat(2,56px)">
              <input type="number" class="mat-input hl-row" id="i4b-00" value="${a}" aria-label="a11" />
              <input type="number" class="mat-input hl-col" id="i4b-01" value="${b}" aria-label="a12" />
              <input type="number" class="mat-input hl-col" id="i4b-10" value="${c}" aria-label="a21" />
              <input type="number" class="mat-input hl-row" id="i4b-11" value="${d}" aria-label="a22" />
            </div>
          </div>
          <div class="callout ${ok ? 'ok' : 'err'}">
            <strong>Bước 1:</strong> det(A) = ${fmt(a)}&middot;${fmt(d)} &minus; ${fmt(b)}&middot;${fmt(c)} = <strong>${det}</strong>
            ${ok ? ' (&ne; 0 &rarr; Ma trận KHẢ NGHỊCH!)' : ' (= 0 &rarr; KHÔNG khả nghịch, không có A^{-1}!)'}
          </div>
          ${ok ? `
            <div class="callout" style="font-size:0.86rem;">
              <strong>Bước 2 (Đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, rồi chia cho ${det}):</strong>
              <div class="matrix-wrap" style="margin-top:8px;">
                <span style="font-family:var(--font-mono);font-weight:700;">A<sup>&minus;1</sup> = (1/${det}) &middot;</span>
                <div class="mat-bracket" style="grid-template-columns:repeat(2,50px)">
                  <div class="mat-cell hl-row">${d}</div>
                  <div class="mat-cell hl-col">${-b}</div>
                  <div class="mat-cell hl-col">${-c}</div>
                  <div class="mat-cell hl-row">${a}</div>
                </div>
                <span style="font-family:var(--font-mono);font-weight:700;">=</span>
                <div class="mat-bracket" style="grid-template-columns:repeat(2,62px)">
                  <div class="mat-cell hl-ok">${nice(d / det)}</div>
                  <div class="mat-cell hl-ok">${nice(-b / det)}</div>
                  <div class="mat-cell hl-ok">${nice(-c / det)}</div>
                  <div class="mat-cell hl-ok">${nice(a / det)}</div>
                </div>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      ['00', '01', '10', '11'].forEach(id => {
        const inp = el.querySelector('#i4b-' + id);
        if (inp) {
          inp.addEventListener('input', () => {
            M[Number(id[0])][Number(id[1])] = Number(inp.value) || 0;
            render();
          });
        }
      });
    }
    render();
  }

  // ==================== LAB 5: GRAM-SCHMIDT STEPPER ====================
  function mountLab5(el) {
    const presets = [
      { label: 'Mẫu 1: (1,1,0) & (1,0,1)', u1: [1, 1, 0], u2: [1, 0, 1] },
      { label: 'Mẫu 2: (1,0,1) & (2,1,0)', u1: [1, 0, 1], u2: [2, 1, 0] },
      { label: 'Mẫu 3: (2,0,0) & (3,4,0)', u1: [2, 0, 0], u2: [3, 4, 0] }
    ];
    let pid = 0;

    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

    function render() {
      const p = presets[pid];
      const f1 = p.u1;
      const d11 = dot(f1, f1);
      const d21 = dot(p.u2, f1);
      const ratio = d21 / d11;
      const f2 = [p.u2[0] - ratio * f1[0], p.u2[1] - ratio * f1[1], p.u2[2] - ratio * f1[2]];
      const n1 = Math.sqrt(d11);
      const n2 = Math.sqrt(dot(f2, f2));
      const checkDot = dot(f1, f2);

      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-tabs">
            ${presets.map((pr, i) => '<button type="button" class="btn ' + (i === pid ? 'primary' : '') + '" data-gsp="' + i + '">' + pr.label + '</button>').join('')}
          </div>
          <div class="step-list">
            <div class="step-item">
              <div class="step-label">Bước 1: Đặt f_1 = u_1</div>
              <div class="step-math" style="font-family:var(--font-mono);font-weight:700;">f<sub>1</sub> = (${f1.join(', ')}) &nbsp;|&nbsp; &lt;f<sub>1</sub>, f<sub>1</sub>&gt; = ${f1[0]}&sup2; + ${f1[1]}&sup2; + ${f1[2]}&sup2; = ${d11}</div>
            </div>
            <div class="step-item">
              <div class="step-label">Bước 2: Trừ phần chiếu lên f_1 để ra f_2 vuông góc f_1</div>
              <div class="step-math" style="font-family:var(--font-mono);font-weight:700;">
                &lt;u<sub>2</sub>, f<sub>1</sub>&gt; = ${p.u2[0]}&middot;${f1[0]} + ${p.u2[1]}&middot;${f1[1]} + ${p.u2[2]}&middot;${f1[2]} = ${d21}<br/>
                f<sub>2</sub> = u<sub>2</sub> &minus; (${d21}/${d11})&middot;f<sub>1</sub> = (${f2.map(nice).join(', ')})
              </div>
              <p class="step-note">Kiểm tra trực giao: &lt;f<sub>1</sub>, f<sub>2</sub>&gt; = ${nice(checkDot)} (bằng 0 &rarr; đã vuông góc 90&deg;!)</p>
            </div>
            <div class="step-item latest">
              <div class="step-label">Bước 3: Chuẩn hóa (chia độ dài) để ra cơ sở trực chuẩn</div>
              <div class="step-math" style="font-family:var(--font-mono);font-weight:700;">
                ||f<sub>1</sub>|| = &radic;${d11} &approx; ${nice(n1)} &rarr; e<sub>1</sub> = (${f1.map(v => nice(v / n1)).join(', ')})<br/>
                ||f<sub>2</sub>|| &approx; ${nice(n2)} &rarr; e<sub>2</sub> = (${f2.map(v => nice(v / n2)).join(', ')})
              </div>
            </div>
          </div>
        </div>
      `;

      el.querySelectorAll('[data-gsp]').forEach(btn => {
        btn.addEventListener('click', () => { pid = Number(btn.dataset.gsp); render(); });
      });
    }
    render();
  }

  // ==================== LAB 6: EIGENVALUE & DIAGONALIZATION ====================
  function mountLab6(el) {
    const cases = [
      {
        label: 'Mẫu 1: [[4, 1], [2, 3]]',
        A: [[4, 1], [2, 3]],
        l1: 2, l2: 5,
        v1: [1, -2], v2: [1, 1],
        sym: false
      },
      {
        label: 'Mẫu 2 (Đối xứng): [[2, 1], [1, 2]]',
        A: [[2, 1], [1, 2]],
        l1: 1, l2: 3,
        v1: [1, -1], v2: [1, 1],
        sym: true
      },
      {
        label: 'Mẫu 3 (Tam giác): [[5, 2], [0, -3]]',
        A: [[5, 2], [0, -3]],
        l1: 5, l2: -3,
        v1: [1, 0], v2: [-1, 4],
        sym: false
      }
    ];
    let cid = 0;

    function render() {
      const c = cases[cid];
      const tr = c.A[0][0] + c.A[1][1];
      const det = c.A[0][0] * c.A[1][1] - c.A[0][1] * c.A[1][0];

      el.innerHTML = `
        <div class="lab-shell">
          <div class="lab-tabs">
            ${cases.map((cs, i) => '<button type="button" class="btn ' + (i === cid ? 'primary' : '') + '" data-ec="' + i + '">' + cs.label + '</button>').join('')}
          </div>
          <div class="step-list">
            <div class="step-item">
              <div class="step-label">Bước 1: Phương trình đặc trưng det(A &minus; &lambda;I) = 0</div>
              <div class="step-math" style="font-family:var(--font-mono);font-weight:700;">
                &lambda;&sup2; &minus; (${tr})&lambda; + (${det}) = 0 &nbsp;&hArr;&nbsp; &lambda;<sub>1</sub> = ${c.l1}, &nbsp; &lambda;<sub>2</sub> = ${c.l2}
              </div>
              <p class="step-note">Kiểm tra nhanh: ${c.l1} + ${c.l2} = ${tr} (đường chéo chính) và ${c.l1}&middot;${c.l2} = ${det} (định thức).</p>
            </div>
            <div class="step-item">
              <div class="step-label">Bước 2: Giải (A &minus; &lambda;I)x = 0 tìm vectơ riêng</div>
              <div class="step-math" style="font-family:var(--font-mono);font-weight:700;">
                &bull; Ứng với &lambda;<sub>1</sub> = ${c.l1}: chọn v<sub>1</sub> = (${c.v1.join(', ')})<sup>T</sup><br/>
                &bull; Ứng với &lambda;<sub>2</sub> = ${c.l2}: chọn v<sub>2</sub> = (${c.v2.join(', ')})<sup>T</sup>
              </div>
              ${c.sym ? '<p class="step-note"><strong>Ma trận đối xứng!</strong> Hai vectơ riêng v<sub>1</sub>, v<sub>2</sub> tự vuông góc (&lt;v<sub>1</sub>, v<sub>2</sub>&gt; = 0). Chỉ cần chia độ dài &radic;2 là ra ma trận trực giao P!</p>' : ''}
            </div>
            <div class="step-item latest">
              <div class="step-label">Bước 3: Ghép cột vào P và trị riêng tương ứng vào D</div>
              <div class="matrix-wrap">
                <span style="font-family:var(--font-mono);font-weight:700;">P =</span>
                <div class="mat-bracket" style="grid-template-columns:repeat(2,44px)">
                  <div class="mat-cell hl-row">${c.v1[0]}</div>
                  <div class="mat-cell hl-col">${c.v2[0]}</div>
                  <div class="mat-cell hl-row">${c.v1[1]}</div>
                  <div class="mat-cell hl-col">${c.v2[1]}</div>
                </div>
                <span style="font-family:var(--font-mono);font-weight:700;">D =</span>
                <div class="mat-bracket" style="grid-template-columns:repeat(2,44px)">
                  <div class="mat-cell hl-row">${c.l1}</div>
                  <div class="mat-cell">0</div>
                  <div class="mat-cell">0</div>
                  <div class="mat-cell hl-col">${c.l2}</div>
                </div>
              </div>
              <p class="step-note" style="text-align:center;">Cột 1 màu cam ứng với &lambda;<sub>1</sub> = ${c.l1}; Cột 2 màu xanh ứng với &lambda;<sub>2</sub> = ${c.l2}.</p>
            </div>
          </div>
        </div>
      `;

      el.querySelectorAll('[data-ec]').forEach(btn => {
        btn.addEventListener('click', () => { cid = Number(btn.dataset.ec); render(); });
      });
    }
    render();
  }

  return {
    'lab-4a': mountLab4A,
    'lab-4b': mountLab4B,
    'lab-5': mountLab5,
    'lab-6': mountLab6
  };
})();
