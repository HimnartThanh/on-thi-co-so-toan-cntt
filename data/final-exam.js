window.FINAL_EXAM_STAGE = {
  id: 'tong-on',
  short: 'Tổng ôn',
  title: 'Đề Thi Tự Luận Tổng Hợp & Chữa Lỗi Cuối Kì',
  subtitle: 'Chặng 9 · 25 phút · Bám sát CLO 2, CLO 4, CLO 5',
  time: '25 phút',
  priority: 'exam',
  clo: 'CLO 2, 4, 5',
  glossary: [
    { term: 'Chiến thuật làm bài tự luận 90 phút', desc: 'Làm câu dễ ăn điểm tuyệt đối trước: Ma trận / Định thức / Giải hệ (CLO 4) → Trị riêng & Chéo hóa (CLO 5) → Đạo hàm / Tích phân (CLO 2) → Không gian vectơ / Gram–Schmidt.' },
    { term: 'Quy tắc không bị trừ điểm oan', desc: 'Luôn viết công thức tổng quát trước khi thay số, ghi rõ phép biến đổi hàng (vd: H2 − 2H1 → H2), kiểm tra lại bằng Casio trước khi chốt kết luận.' }
  ],
  mockExam: [
    {
      num: 1,
      points: '2.0',
      clo: 'CLO 2',
      title: 'Đạo hàm hàm tham số & Giới hạn L’Hôpital',
      problem: 'a) Tính $y\'_x$ của hàm số cho bởi $\\begin{cases} x = e^t + 1 \\\\ y = t^2 + 2t \\end{cases}$.<br/>b) Tính giới hạn $L = \\lim_{x \\to 0} \\dfrac{e^{2x} - 1 - 2x}{x^2}$.',
      steps: [
        {
          label: 'Câu 1a — Tính x\'_t và y\'_t rồi chia nhau',
          math: '$$x\'_t = (e^t + 1)\' = e^t, \\qquad y\'_t = (t^2 + 2t)\' = 2t + 2$$ $$y\'_x = \\frac{y\'_t}{x\'_t} = \\frac{2t + 2}{e^t}$$',
          note: 'Kiểm tra từng đạo hàm: (e^t)\' = e^t, hằng số 1 đạo hàm = 0, (t^2)\' = 2t, (2t)\' = 2.'
        },
        {
          label: 'Câu 1b — Kiểm tra dạng vô định 0/0 và dùng L\'Hôpital lần 1',
          math: '$$\\text{Thay } x=0: \\ \\frac{e^0 - 1 - 0}{0} = \\frac{0}{0} \\implies L = \\lim_{x \\to 0} \\frac{(e^{2x} - 1 - 2x)\'}{(x^2)\'} = \\lim_{x \\to 0} \\frac{2e^{2x} - 2}{2x}$$',
          note: 'Nhớ đạo hàm hàm hợp (e^{2x})\' = 2e^{2x}. Thay x=0 vẫn còn dạng 0/0 nên dùng tiếp L\'Hôpital lần 2.'
        },
        {
          label: 'Câu 1b — Dùng L\'Hôpital lần 2 và chốt kết quả',
          math: '$$L = \\lim_{x \\to 0} \\frac{(2e^{2x} - 2)\'}{(2x)\'} = \\lim_{x \\to 0} \\frac{4e^{2x}}{2} = \\frac{4 \\cdot e^0}{2} = 2$$',
          note: 'Thử lại bằng Casio: CALC với x = 0.0001 ra 2.00013 → đúng bằng 2!'
        }
      ],
      rubric: 'Câu 1a (1.0đ): tính đúng x\'_t, y\'_t (0.5đ), viết đúng công thức và kết quả y\'_x (0.5đ). Câu 1b (1.0đ): chỉ ra dạng 0/0 và đạo hàm đúng 2 lần (0.75đ), kết luận đúng L = 2 (0.25đ).'
    },
    {
      num: 2,
      points: '2.0',
      clo: 'CLO 2',
      title: 'Tích phân từng phần & Tích phân suy rộng',
      problem: 'a) Tính $I = \\int_0^1 x e^{2x}\\,dx$.<br/>b) Xét sự hội tụ và tính $J = \\int_1^{+\\infty} \\dfrac{dx}{x^3}$.',
      steps: [
        {
          label: 'Câu 2a — Đặt u, dv theo "Nhất Lô, nhì Đa, tam Lượng, tứ Mũ"',
          math: '$$\\text{Đặt } \\begin{cases} u = x \\\\ dv = e^{2x}\\,dx \\end{cases} \\implies \\begin{cases} du = dx \\\\ v = \\frac{1}{2}e^{2x} \\end{cases}$$',
          note: 'Nguyên hàm của e^{2x} là (1/2)e^{2x} (chia cho hệ số 2 đứng trước x!).'
        },
        {
          label: 'Câu 2a — Áp dụng công thức tích phân từng phần và thay cận',
          math: '$$I = \\left. \\frac{x}{2}e^{2x} \\right|_0^1 - \\int_0^1 \\frac{1}{2}e^{2x}\\,dx = \\frac{e^2}{2} - \\left. \\frac{1}{4}e^{2x} \\right|_0^1 = \\frac{e^2}{2} - \\left(\\frac{e^2}{4} - \\frac{1}{4}\\right) = \\frac{e^2 + 1}{4}$$',
          note: 'Kiểm tra nhanh bằng phím ∫ trên Casio: ra xấp xỉ 2.09726, và (e^2 + 1)/4 ≈ 2.09726. Trùng khớp!'
        },
        {
          label: 'Câu 2b — Tính tích phân suy rộng Loại 1',
          math: '$$J = \\lim_{b \\to +\\infty} \\int_1^b x^{-3}\\,dx = \\lim_{b \\to +\\infty} \\left. \\left(-\\frac{1}{2x^2}\\right) \\right|_1^b = \\lim_{b \\to +\\infty} \\left(-\\frac{1}{2b^2} + \\frac{1}{2}\\right) = \\frac{1}{2}$$',
          note: 'Vì (-3 + 1) = -2 nên nguyên hàm là x^{-2}/(-2) = -1/(2x^2). Kết luận: Tích phân hội tụ và bằng 1/2.'
        }
      ],
      rubric: 'Câu 2a (1.0đ): đặt đúng u, dv (0.5đ), thay cận đúng (0.5đ). Câu 2b (1.0đ): viết đúng giới hạn lim_{b→+∞} (0.25đ), nguyên hàm đúng (0.5đ), kết luận hội tụ và bằng 1/2 (0.25đ).'
    },
    {
      num: 3,
      points: '2.0',
      clo: 'CLO 4',
      title: 'Ma trận nghịch đảo & Biện luận hệ phương trình tuyến tính',
      problem: 'Cho hệ phương trình tuyến tính $\\begin{cases} x + y + z = 2 \\\\ 2x + 3y + 2z = 5 \\\\ x + y + mz = 2 \\end{cases}$. Biện luận theo $m$ số nghiệm của hệ.',
      steps: [
        {
          label: 'Lập ma trận bổ sung [A | B]',
          math: '$$\\bar{A} = \\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\\\ 2 & 3 & 2 & 5 \\\\ 1 & 1 & m & 2 \\end{array}\\right]$$',
          note: 'Viết thẳng hàng các hệ số của x, y, z và cột vế phải.'
        },
        {
          label: 'Khử cột 1 dưới a_11 = 1 (H2 − 2H1 → H2; H3 − H1 → H3)',
          math: '$$\\bar{A} \\longrightarrow \\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & m - 1 & 0 \\end{array}\\right]$$',
          note: 'Kiểm tra H2 mới: 2−2=0, 3−2=1, 2−2=0, 5−4=1. Kiểm tra H3 mới: 1−1=0, 1−1=0, m−1, 2−2=0. Ma trận đã có dạng hình thang đẹp!'
        },
        {
          label: 'Biện luận theo m − 1',
          math: '$$\\bullet\\ m \\neq 1: r(A) = r(\\bar{A}) = 3 = n \\implies \\text{Nghiệm duy nhất: } z = 0,\\ y = 1,\\ x = 1$$ $$\\bullet\\ m = 1: r(A) = r(\\bar{A}) = 2 < 3 \\implies \\text{Vô số nghiệm: } z = t,\\ y = 1,\\ x = 1 - t \\ (t \\in \\mathbb{R})$$',
          note: 'Thử lại vào phương trình đầu với (1, 1, 0): 1 + 1 + 0 = 2; phương trình hai: 2 + 3 + 0 = 5. Chính xác!'
        }
      ],
      rubric: 'Lập đúng ma trận bổ sung (0.25đ), biến đổi đúng về hình thang (0.75đ), biện luận đủ 2 trường hợp và giải rõ nghiệm (1.0đ).'
    },
    {
      num: 4,
      points: '2.0',
      clo: 'CLO 4',
      title: 'Cơ sở, Tọa độ & Không gian Euclid (Gram–Schmidt)',
      problem: 'Trong $\\mathbb{R}^3$ với tích vô hướng chính tắc, cho hai vectơ $u_1 = (1, 0, 1)$ và $u_2 = (2, 1, 0)$. Hãy dùng quá trình Gram–Schmidt tìm một cơ sở trực chuẩn cho không gian con sinh bởi $\\{u_1, u_2\\}$.',
      steps: [
        {
          label: 'Chọn f_1 = u_1 và tính <f_1, f_1>',
          math: '$$f_1 = (1, 0, 1), \\qquad \\langle f_1, f_1 \\rangle = 1^2 + 0^2 + 1^2 = 2$$',
          note: 'Độ dài bình phương của f_1 bằng 2.'
        },
        {
          label: 'Tính f_2 vuông góc với f_1',
          math: '$$\\langle u_2, f_1 \\rangle = 2\\cdot 1 + 1\\cdot 0 + 0\\cdot 1 = 2$$ $$f_2 = u_2 - \\frac{2}{2}f_1 = (2, 1, 0) - (1, 0, 1) = (1, 1, -1)$$',
          note: 'Kiểm tra trực giao: <f_1, f_2> = 1·1 + 0·1 + 1·(−1) = 0. Chuẩn!'
        },
        {
          label: 'Chuẩn hóa f_1 và f_2 để ra cơ sở trực chuẩn',
          math: '$$\\|f_1\\| = \\sqrt{2} \\implies e_1 = \\left(\\frac{1}{\\sqrt{2}}, 0, \\frac{1}{\\sqrt{2}}\\right)$$ $$\\|f_2\\| = \\sqrt{1^2 + 1^2 + (-1)^2} = \\sqrt{3} \\implies e_2 = \\left(\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, -\\frac{1}{\\sqrt{3}}\\right)$$',
          note: 'Vậy cơ sở trực chuẩn cần tìm là {e_1, e_2}.'
        }
      ],
      rubric: 'Tìm đúng f_1, f_2 trực giao (1.0đ), tính đúng độ dài ||f_1||, ||f_2|| và chuẩn hóa ra e_1, e_2 (1.0đ).'
    },
    {
      num: 5,
      points: '2.0',
      clo: 'CLO 5',
      title: 'Trị riêng, Vectơ riêng & Chéo hóa trực giao',
      problem: 'Cho ma trận đối xứng $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$. Hãy chéo hóa trực giao ma trận $A$ (tìm ma trận trực giao $P$ và ma trận chéo $D$ sao cho $P^T A P = D$).',
      steps: [
        {
          label: 'Giải phương trình đặc trưng det(A − λI) = 0',
          math: '$$(2-\\lambda)^2 - 1 = 0 \\iff \\lambda^2 - 4\\lambda + 3 = 0 \\iff \\lambda_1 = 1,\\ \\lambda_2 = 3$$',
          note: 'Kiểm tra nhanh: tổng λ = 1 + 3 = 4 = 2 + 2; tích λ = 1·3 = 3 = 4 − 1. Chuẩn!'
        },
        {
          label: 'Tìm vectơ riêng cho từng trị riêng',
          math: '$$\\lambda_1 = 1: (A - I)x = 0 \\iff x_1 + x_2 = 0 \\implies v_1 = (1, -1)^T$$ $$\\lambda_2 = 3: (A - 3I)x = 0 \\iff -x_1 + x_2 = 0 \\implies v_2 = (1, 1)^T$$',
          note: 'Vì A đối xứng nên hai vectơ riêng ứng với trị riêng khác nhau tự động vuông góc: <v_1, v_2> = 1·1 + (−1)·1 = 0!'
        },
        {
          label: 'Chuẩn hóa v_1, v_2 và lập ma trận trực giao P cùng ma trận chéo D',
          math: '$$\\|v_1\\| = \\sqrt{2} \\implies e_1 = \\left(\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}\\right)^T, \\qquad \\|v_2\\| = \\sqrt{2} \\implies e_2 = \\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)^T$$ $$P = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} \\\\ -\\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} \\end{bmatrix}, \\qquad D = \\begin{bmatrix} 1 & 0 \\\\ 0 & 3 \\end{bmatrix}$$',
          note: 'Kiểm tra: cột 1 ứng với λ_1 = 1, cột 2 ứng với λ_2 = 3; P^T A P = D.'
        }
      ],
      rubric: 'Tìm đúng 2 trị riêng (0.5đ), tìm đúng 2 vectơ riêng (0.5đ), chuẩn hóa đúng và ghép đúng thứ tự P, D (1.0đ).'
    }
  ]
};

window.CASIO_GUIDE = [
  {
    title: '1. Nhập ma trận, Cộng/Trừ, Nhân & Lũy thừa A^2, A^3',
    when: 'Dùng ở Chặng 4A, 4B và kiểm tra P^{-1}AP = D ở Chặng 6.',
    fx580: 'MENU → 4 (Matrix) → 1 (MatA) → chọn số hàng, số cột → nhập số. Muốn nhập tiếp MatB: OPTN → 1 → 2. Ra màn hình tính bấm AC → gọi MatA bằng OPTN → 3, MatB bằng OPTN → 4.',
    fx570: 'MODE → 6 (MATRIX) → 1 (MatA) → chọn cỡ → nhập số. Ra màn hình tính bấm AC → gọi ma trận bằng SHIFT + 4 → 3 (MatA), 4 (MatB).',
    tip: 'Nếu máy báo Dimension ERROR nghĩa là hai ma trận không khớp cỡ để cộng hoặc nhân.'
  },
  {
    title: '2. Tính Định thức det(A) (cấp 2, 3, 4)',
    when: 'Dùng ở Chặng 4A (tính định thức), Chặng 4B (kiểm tra khả nghịch), Chặng 5 (kiểm tra hệ cơ sở).',
    fx580: 'Sau khi nhập MatA → bấm AC → OPTN → mũi tên xuống ↓ → 2 (Determinant) → OPTN → 3 (MatA) → ) → =.',
    fx570: 'Sau khi nhập MatA → bấm AC → SHIFT + 4 → 7 (det) → SHIFT + 4 → 3 (MatA) → ) → =.',
    tip: 'Chỉ máy fx-580VN X hỗ trợ ma trận cấp 4×4; fx-570VN PLUS tối đa cấp 3×3.'
  },
  {
    title: '3. Tìm Ma trận nghịch đảo A^{-1}',
    when: 'Dùng kiểm tra đáp án Chặng 4B (tìm A^{-1} và giải AX=B, XA=B).',
    fx580: 'Nhập MatA → AC → OPTN → 3 (MatA) → bấm phím x^{-1} → =.',
    fx570: 'Nhập MatA → AC → SHIFT + 4 → 3 (MatA) → bấm phím x^{-1} → =.',
    tip: 'Nếu máy báo Math ERROR nghĩa là det(A) = 0, ma trận KHÔNG khả nghịch!'
  },
  {
    title: '4. Giải Hệ phương trình tuyến tính & Phương trình đặc trưng',
    when: 'Dùng giải hệ 2–4 ẩn (Chặng 4B, tìm tọa độ Chặng 5) và tìm trị riêng λ bậc 2, bậc 3 (Chặng 6).',
    fx580: 'MENU → 9 (Equation) → 1 (Hệ phương trình 2..4 ẩn) hoặc 2 (Phương trình đa thức bậc 2..4) → nhập hệ số → =.',
    fx570: 'MODE → 5 (EQN) → chọn 1 (hệ 2 ẩn), 2 (hệ 3 ẩn), 3 (bậc 2), 4 (bậc 3) → nhập hệ số → =.',
    tip: 'Nhớ sắp xếp các ẩn đúng thứ tự x, y, z và chuyển số tự do sang vế phải (đối với hệ PT) trước khi nhập.'
  },
  {
    title: '5. Kiểm tra Giới hạn, Đạo hàm & Tích phân xác định',
    when: 'Dùng kiểm tra kết quả Chặng 1, Chặng 2, Chặng 3A.',
    fx580: 'Giới hạn: nhập biểu thức → CALC → gõ x_0 + 0.00001 → =. Đạo hàm tại 1 điểm: SHIFT + phím ∫. Tích phân xác định: bấm thẳng phím ∫.',
    fx570: 'Cách bấm giống hệt fx-580VN X (phím CALC, SHIFT + ∫, và phím ∫).',
    tip: 'LUÔN đổi đơn vị góc sang Radian (chữ R trên màn hình) khi tính giới hạn / đạo hàm / tích phân có sin, cos, tan!'
  }
];
