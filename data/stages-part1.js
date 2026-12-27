window.STAGES_PART1 = [
  {
    id: '4a',
    short: '4A',
    title: 'Ma trận, Phép nhân, Lũy thừa & Định thức',
    subtitle: 'Buổi 8 & Buổi 9 · Bài tập Phần 5.1',
    time: '25 phút',
    priority: 'high',
    clo: 'CLO 4',
    glossary: [
      { term: 'Ma trận & Phần tử', desc: 'Ma trận là bảng các con số xếp theo hàng ngang và cột dọc trong ngoặc vuông [ ]. Mỗi con số nằm trong một ô gọi là phần tử.' },
      { term: 'Cỡ m × n & Vị trí a_ij', desc: 'Luôn đọc Hàng trước, Cột sau. Ma trận có m hàng, n cột gọi là cỡ m × n. Phần tử a_21 (đọc: a hai một) nằm ở Hàng 2, Cột 1.' },
      { term: 'Ma trận vuông & Đường chéo chính', desc: 'Ma trận có số hàng bằng số cột (n × n). Các ô nằm chéo từ góc trên-trái xuống góc dưới-phải (a_11, a_22, ...) gọi là đường chéo chính.' },
      { term: 'Ma trận đơn vị (I) & Chuyển vị (A^T)', desc: 'Ma trận đơn vị I là ma trận vuông có đường chéo chính toàn số 1, các ô còn lại toàn số 0 (đóng vai trò như số 1). Chuyển vị A^T là lật hàng ngang thành cột dọc.' },
      { term: 'Lũy thừa ma trận (A^n)', desc: 'A^2 = A · A (nhân A với chính nó 2 lần); A^3 = A^2 · A. Không được bình phương từng ô riêng lẻ!' },
      { term: 'Định thức det(A) hay |A|', desc: 'Với mỗi ma trận vuông A, định thức là MỘT con số duy nhất đại diện cho ma trận đó (ký hiệu bằng hai vạch thẳng | | thay vì ngoặc vuông [ ]).' },
      { term: 'Phần bù đại số (A_ij)', desc: 'Bỏ hàng i và cột j của bảng A để được bảng nhỏ hơn M_ij. Phần bù đại số là (-1)^(i+j) · det(M_ij) (dấu + nếu i+j chẵn, dấu − nếu i+j lẻ).' }
    ],
    recognize: [
      { signal: 'Tính A + B, 2A − 3B', action: 'Kiểm tra cùng cỡ → nhân số ngoài vào từng ô → cộng/trừ từng ô cùng vị trí.' },
      { signal: 'Tính tích A · B', action: 'Kiểm tra số cột của A = số hàng của B → ghép Hàng i của A với Cột j của B, nhân từng đôi rồi cộng lại.' },
      { signal: 'Tính A^2, A^3 hoặc đa thức f(A) = A^2 − 3A + 2', action: 'Tính A^2 = A·A. Lưu ý cực quan trọng: số tự do 2 phải viết thành 2I (nhân với ma trận đơn vị I)!' },
      { signal: 'Tính lũy thừa lớn A^n hoặc A^{2013}', action: 'Tính thử A^2, A^3 để tìm quy luật nhân hệ số (ví dụ A^2 = k·A) rồi suy ra A^n.' },
      { signal: 'Tính định thức cấp 2, 3, 4 hoặc tìm m để det(A) > 0', action: 'Cấp 2: ad − bc. Cấp 3: quy tắc Sarrus. Cấp 4: chọn hàng/cột nhiều số 0 nhất để khai triển phần bù đại số, hoặc cộng bội hàng để tạo số 0 đưa về ma trận tam giác.' }
    ],
    concepts: [
      {
        title: '1. Phép nhân hai ma trận (Hàng ghép Cột)',
        body: 'Bảng A cỡ $m \\times p$ nhân bảng B cỡ $p \\times n$ cho kết quả cỡ $m \\times n$. Hai số ở giữa ($p$ và $p$) phải bằng nhau. Phép nhân ma trận KHÔNG giao hoán (thường $AB \\neq BA$).',
        formula: '$$c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\dots + a_{ip}b_{pj}$$'
      },
      {
        title: '2. Định thức cấp 2 và cấp 3 (Quy tắc Sarrus)',
        body: 'Định thức cấp 2 bằng tích đường chéo chính trừ tích đường chéo phụ. Cấp 3 lấy tổng 3 đường chéo xuôi trừ tổng 3 đường chéo ngược.',
        formula: '$$\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = a \\cdot d - b \\cdot c$$'
      },
      {
        title: '3. Khai triển phần bù đại số (dùng cho cấp 3, 4 trở lên)',
        body: 'Chọn hàng (hoặc cột) có nhiều số $0$ nhất để tính ngắn nhất. Mỗi phần tử nhân với dấu $(-1)^{i+j}$ rồi nhân định thức con còn lại sau khi gạch bỏ hàng và cột của nó.',
        formula: '$$\\det(A) = \\sum_{j=1}^{n} a_{ij} (-1)^{i+j} \\det(M_{ij})$$'
      },
      {
        title: '4. 4 tính chất vàng biến đổi định thức',
        body: '(1) Đổi chỗ 2 hàng (hoặc 2 cột) $\\Rightarrow$ định thức ĐỔI DẤU. (2) Cộng vào 1 hàng một bội số của hàng khác $\\Rightarrow$ định thức KHÔNG ĐỔI. (3) Có 1 hàng toàn 0 hoặc 2 hàng tỉ lệ nhau $\\Rightarrow \\det(A) = 0$. (4) Ma trận tam giác (mọi số dưới đường chéo chính đều bằng 0) có định thức bằng TÍCH các số trên đường chéo chính.',
        formula: '$$\\det\\begin{pmatrix} d_1 & * & * \\\\ 0 & d_2 & * \\\\ 0 & 0 & d_3 \\end{pmatrix} = d_1 \\cdot d_2 \\cdot d_3$$'
      }
    ],
    labId: 'lab-4a',
    examples: [
      {
        title: 'Ví dụ 1: Tính lũy thừa A^2 và A^3 (Bài 1a — Baitap_Phan5.1)',
        problem: 'Cho $A = \\begin{bmatrix} 3 & -2 \\\\ 1 & 4 \\end{bmatrix}$. Tính $A^2$ và $A^3$.',
        steps: [
          {
            label: 'Tính A^2 = A · A (từng ô một)',
            math: '$$A^2 = \\begin{bmatrix} 3 & -2 \\\\ 1 & 4 \\end{bmatrix}\\begin{bmatrix} 3 & -2 \\\\ 1 & 4 \\end{bmatrix} = \\begin{bmatrix} 3\\cdot 3 + (-2)\\cdot 1 & 3\\cdot(-2) + (-2)\\cdot 4 \\\\ 1\\cdot 3 + 4\\cdot 1 & 1\\cdot(-2) + 4\\cdot 4 \\end{bmatrix}$$',
            note: 'Tính từng ô: Hàng 1 Cột 1 = 9 − 2 = 7; Hàng 1 Cột 2 = −6 − 8 = −14; Hàng 2 Cột 1 = 3 + 4 = 7; Hàng 2 Cột 2 = −2 + 16 = 14.'
          },
          {
            label: 'Chốt kết quả A^2',
            math: '$$A^2 = \\begin{bmatrix} 7 & -14 \\\\ 7 & 14 \\end{bmatrix}$$',
            note: 'Kiểm tra lại bằng Casio trước khi tính tiếp A^3 để không bị sai dây chuyền!'
          },
          {
            label: 'Tính A^3 = A^2 · A',
            math: '$$A^3 = \\begin{bmatrix} 7 & -14 \\\\ 7 & 14 \\end{bmatrix}\\begin{bmatrix} 3 & -2 \\\\ 1 & 4 \\end{bmatrix} = \\begin{bmatrix} 7\\cdot 3 + (-14)\\cdot 1 & 7\\cdot(-2) + (-14)\\cdot 4 \\\\ 7\\cdot 3 + 14\\cdot 1 & 7\\cdot(-2) + 14\\cdot 4 \\end{bmatrix} = \\begin{bmatrix} 7 & -70 \\\\ 35 & 42 \\end{bmatrix}$$',
            note: 'Từng ô: 21 − 14 = 7; −14 − 56 = −70; 21 + 14 = 35; −14 + 56 = 42.'
          }
        ],
        examTip: 'Luôn viết rõ bước nhân từng đôi rồi mới ghi kết quả cuối. Nếu tính A^2 đúng mà lỡ nhầm 1 số ở A^3 vẫn được điểm phần A^2.'
      },
      {
        title: 'Ví dụ 2: Tính định thức cấp 4 bằng phần bù đại số (Bài 2 — Baitap_Phan5.1)',
        problem: 'Tính định thức $\\Delta_1 = \\begin{vmatrix} 0 & 1 & 2 & 0 \\\\ 2 & 2 & 7 & 0 \\\\ 7 & 3 & 4 & 1 \\\\ 0 & 4 & 4 & 0 \\end{vmatrix}$.',
        steps: [
          {
            label: 'Chọn hàng/cột nhiều số 0 nhất',
            math: '$$\\text{Cột 4 có đến ba số } 0: \\ (0, 0, 1, 0)$$',
            note: 'Khai triển theo Cột 4 thì 3 số hạng nhân với 0 đều biến mất, chỉ còn duy nhất ô Hàng 3, Cột 4 (giá trị bằng 1)!'
          },
          {
            label: 'Khai triển theo Cột 4',
            math: '$$\\Delta_1 = 1 \\cdot (-1)^{3+4} \\begin{vmatrix} 0 & 1 & 2 \\\\ 2 & 2 & 7 \\\\ 0 & 4 & 4 \\end{vmatrix} = (-1) \\cdot \\begin{vmatrix} 0 & 1 & 2 \\\\ 2 & 2 & 7 \\\\ 0 & 4 & 4 \\end{vmatrix}$$',
            note: 'Vì 3 + 4 = 7 (số lẻ) nên (-1)^7 = -1. Bảng 3×3 còn lại là sau khi gạch bỏ Hàng 3 và Cột 4.'
          },
          {
            label: 'Khai triển tiếp định thức cấp 3 theo Cột 1 (có hai số 0)',
            math: '$$\\Delta_1 = (-1) \\cdot \\left[ 2 \\cdot (-1)^{2+1} \\begin{vmatrix} 1 & 2 \\\\ 4 & 4 \\end{vmatrix} \\right] = (-1) \\cdot (-2) \\cdot (1\\cdot 4 - 2\\cdot 4)$$',
            note: 'Ô số 2 nằm ở Hàng 2, Cột 1 nên dấu là (-1)^(2+1) = (-1)^3 = -1. (-1) · (-2) = +2.'
          },
          {
            label: 'Tính gọn kết quả cuối',
            math: '$$\\Delta_1 = 2 \\cdot (4 - 8) = 2 \\cdot (-4) = -8$$',
            note: 'Xong! Nhờ chọn cột nhiều số 0, cả bài cấp 4 giải trong đúng 4 dòng.'
          }
        ],
        examTip: 'Khi khai triển định thức trong giấy thi, luôn ghi câu: "Khai triển định thức theo cột 4 (hoặc hàng i):" để giám khảo theo dõi cực dễ.'
      }
    ],
    traps: [
      'Tuyệt đối KHÔNG tính A^2 bằng cách bình phương từng ô riêng lẻ! Phải lấy A nhân A theo quy tắc Hàng ghép Cột.',
      'Trong đa thức ma trận f(A) = A^2 − 3A + 5, số 5 đứng một mình phải nhân với ma trận đơn vị I: f(A) = A^2 − 3A + 5I.',
      'Quên dấu (-1)^{i+j} khi khai triển phần bù đại số (mẹo nhớ: i+j chẵn là +, i+j lẻ là −).'
    ],
    casio: [
      'Nhân ma trận: MENU → 4 → nhập MatA, MatB → AC → OPTN → 3 (MatA) × OPTN → 4 (MatB) =.',
      'Tính A^2, A^3: nhập MatA → bấm MatA x^2 = hoặc MatA x^3 =.',
      'Tính định thức cấp 2, 3, 4: nhập MatA → AC → OPTN → phím mũi tên xuống ↓ → 2 (Determinant) → OPTN → 3 (MatA) → ) → =.'
    ],
    quiz: [
      {
        q: 'Cho ma trận $A$ cỡ $2 \\times 3$ và $B$ cỡ $3 \\times 2$. Tích $A \\cdot B$ có cỡ mấy?',
        options: ['$2 \\times 2$', '$3 \\times 3$', '$2 \\times 3$', 'Không nhân được'],
        answer: 0,
        explain: 'Viết sát nhau: (2 × 3) · (3 × 2). Hai số giữa cùng là 3 (khớp nối!) → hai số ngoài là 2 và 2 → kết quả cỡ 2 × 2.'
      },
      {
        q: 'Định thức $\\begin{vmatrix} 3 & -2 \\\\ 1 & 4 \\end{vmatrix}$ bằng bao nhiêu?',
        options: ['$10$', '$14$', '$-14$', '$12$'],
        answer: 1,
        explain: 'Áp dụng ad − bc = 3·4 − (−2)·1 = 12 − (−2) = 12 + 2 = 14.'
      },
      {
        q: 'Khi đổi chỗ 2 hàng bất kỳ của một ma trận vuông, định thức của nó sẽ thay đổi thế nào?',
        options: ['Không đổi', 'Đổi dấu', 'Bằng 0', 'Nhân đôi'],
        answer: 1,
        explain: 'Theo tính chất định thức: đổi chỗ 2 hàng (hoặc 2 cột) bất kỳ thì định thức đổi dấu (từ + thành − hoặc từ − thành +).'
      }
    ]
  },
  {
    id: '4b',
    short: '4B',
    title: 'Ma trận nghịch đảo, Hạng & Hệ phương trình tuyến tính',
    subtitle: 'Buổi 10, 11 & 12 · Bài tập Phần 5.2',
    time: '35 phút',
    priority: 'high',
    clo: 'CLO 4',
    glossary: [
      { term: 'Ma trận khả nghịch & Nghịch đảo (A^{-1})', desc: 'Ma trận không có phép chia. Ma trận vuông A gọi là khả nghịch nếu tồn tại ma trận A^{-1} sao cho A · A^{-1} = A^{-1} · A = I (ma trận đơn vị).' },
      { term: 'Ma trận phụ hợp (P_A)', desc: 'Lập bảng gồm tất cả các phần bù đại số A_ij của A, sau đó CHUYỂN VỊ (lật hàng thành cột) bảng đó lại.' },
      { term: 'Phép biến đổi sơ cấp trên hàng', desc: '3 thao tác hợp lệ trên hàng không làm thay đổi hạng hay nghiệm của hệ: (1) Đổi chỗ 2 hàng; (2) Nhân 1 hàng với số khác 0; (3) Cộng vào 1 hàng bội số của hàng khác.' },
      { term: 'Ma trận hình thang & Hạng r(A)', desc: 'Ma trận hình thang có các hàng toàn 0 ở đáy, và số khác 0 đầu tiên của hàng dưới luôn thụt sang phải so với hàng trên. Hạng r(A) chính là SỐ HÀNG KHÁC 0 của ma trận hình thang đó.' },
      { term: 'Hệ phương trình tuyến tính (AX = B)', desc: 'Hệ nhiều phương trình mà các ẩn x, y, z chỉ có bậc 1 (không có x^2, căn, hay xy). Ghép bảng hệ số A và cột vế phải B ta được ma trận bổ sung [A | B].' },
      { term: 'Hệ thuần nhất (AX = 0) & Nghiệm tầm thường', desc: 'Là hệ có vế phải toàn số 0. Nó LUÔN có nghiệm (0, 0, ..., 0) gọi là nghiệm tầm thường. Nghiệm khác (0, 0, ..., 0) gọi là nghiệm không tầm thường.' }
    ],
    recognize: [
      { signal: 'Tìm m để A khả nghịch', action: 'Tính det(A) theo m → giải điều kiện det(A) ≠ 0.' },
      { signal: 'Tìm ma trận nghịch đảo A^{-1}', action: 'Bước 1: Tính det(A), kiểm tra ≠ 0. Bước 2: Dùng công thức A^{-1} = (1/det A)·P_A (hoặc khử Gauss [A | I] → [I | A^{-1}]).' },
      { signal: 'Tìm ma trận X thỏa AX = B hoặc XA = B', action: 'Nhân đúng bên! AX = B ⇒ X = A^{-1}B (nhân trái); XA = B ⇒ X = BA^{-1} (nhân phải).' },
      { signal: 'Tìm hạng hoặc biện luận hạng theo m', action: 'Dùng phép biến đổi sơ cấp trên hàng đưa về ma trận hình thang → xét giá trị m làm hàng cuối bằng 0 hay khác 0.' },
      { signal: 'Giải hoặc biện luận hệ phương trình tuyến tính', action: 'Đưa [A | B] về hình thang bằng Gauss → so sánh r(A), r([A|B]) và số ẩn n. Nếu là hệ thuần nhất vuông n×n hỏi "nghiệm không tầm thường" → giải ngay det(A) = 0!' }
    ],
    concepts: [
      {
        title: '1. Điều kiện & công thức ma trận nghịch đảo',
        body: 'Ma trận vuông $A$ khả nghịch khi và chỉ khi $\\det(A) \\neq 0$. Riêng cấp 2 có công thức siêu nhanh: đổi chỗ hai số đường chéo chính, đổi dấu hai số đường chéo phụ, rồi chia cho $\\det(A)$.',
        formula: '$$A^{-1} = \\frac{1}{\\det(A)} P_A \\qquad \\text{Cấp 2: } \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = \\frac{1}{ad-bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$$'
      },
      {
        title: '2. Biện luận số nghiệm hệ AX = B (Định lý Kronecker–Capelli)',
        body: 'Sau khi đưa ma trận bổ sung $\\bar{A} = [A \\mid B]$ về dạng hình thang, ta đếm số hàng khác 0 của $A$ (gọi là $r(A)$) và của cả bảng $\\bar{A}$ (gọi là $r(\\bar{A})$), với $n$ là số ẩn:',
        formula: '$$\\begin{cases} r(A) < r(\\bar{A}) &\\Rightarrow \\text{Vô nghiệm} \\\\ r(A) = r(\\bar{A}) = n &\\Rightarrow \\text{Nghiệm duy nhất} \\\\ r(A) = r(\\bar{A}) < n &\\Rightarrow \\text{Vô số nghiệm (phụ thuộc } n-r \\text{ tham số)} \\end{cases}$$'
      },
      {
        title: '3. Quy tắc Cramer (cho hệ n phương trình, n ẩn, det(A) ≠ 0)',
        body: 'Thay cột thứ $i$ của $A$ bằng cột vế phải $B$ để được ma trận $A_i$. Nghiệm duy nhất là:',
        formula: '$$x_1 = \\frac{\\det(A_1)}{\\det(A)}, \\quad x_2 = \\frac{\\det(A_2)}{\\det(A)}, \\quad \\dots, \\quad x_n = \\frac{\\det(A_n)}{\\det(A)}$$'
      }
    ],
    labId: 'lab-4b',
    examples: [
      {
        title: 'Ví dụ 1: Tìm m để ma trận khả nghịch & tìm nghịch đảo cấp 2',
        problem: 'Cho $A = \\begin{bmatrix} 2 & 1 \\\\ 3 & m \\end{bmatrix}$. Tìm $m$ để $A$ khả nghịch và tìm $A^{-1}$ khi $m = 2$.',
        steps: [
          {
            label: 'Tính định thức det(A)',
            math: '$$\\det(A) = 2 \\cdot m - 1 \\cdot 3 = 2m - 3$$',
            note: 'Nhân đường chéo chính (2·m) trừ tích đường chéo phụ (1·3).'
          },
          {
            label: 'Đặt điều kiện khả nghịch det(A) ≠ 0',
            math: '$$2m - 3 \\neq 0 \\iff m \\neq \\frac{3}{2}$$',
            note: 'Vậy với mọi m khác 3/2 thì ma trận A khả nghịch.'
          },
          {
            label: 'Thay m = 2 và áp dụng công thức nghịch đảo cấp 2',
            math: '$$\\det(A) = 2\\cdot 2 - 3 = 1 \\neq 0 \\implies A^{-1} = \\frac{1}{1}\\begin{bmatrix} 2 & -1 \\\\ -3 & 2 \\end{bmatrix} = \\begin{bmatrix} 2 & -1 \\\\ -3 & 2 \\end{bmatrix}$$',
            note: 'Đổi chỗ hai số trên đường chéo chính (2 và 2), đổi dấu hai số trên đường chéo phụ (1 thành −1, 3 thành −3). Kiểm tra nhanh: A · A^{-1} = [[2·2+1·(-3), 2·(-1)+1·2], [3·2+2·(-3), 3·(-1)+2·2]] = [[1,0],[0,1]] = I. Đúng 100%!'
          }
        ],
        examTip: 'Sau khi tìm xong A^{-1}, luôn nhân thử lại 1–2 ô của A · A^{-1} (hoặc bấm Casio) xem có ra ma trận đơn vị I không!'
      },
      {
        title: 'Ví dụ 2: Biện luận số nghiệm hệ phương trình tuyến tính bằng Gauss',
        problem: 'Biện luận theo $m$ số nghiệm của hệ $\\begin{cases} x + 2y = 3 \\\\ 2x + my = 6 \\end{cases}$.',
        steps: [
          {
            label: 'Lập ma trận bổ sung [A | B]',
            math: '$$\\bar{A} = \\left[\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 2 & m & 6 \\end{array}\\right]$$',
            note: 'Ghi đúng hệ số đứng trước x ở cột 1, hệ số của y ở cột 2, số bên phải dấu = ở cột sau vạch đứng.'
          },
          {
            label: 'Khử số 2 ở Hàng 2, Cột 1 (lấy H2 − 2·H1 → H2)',
            math: '$$\\bar{A} \\xrightarrow{H_2 - 2H_1 \\to H_2} \\left[\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 0 & m - 4 & 0 \\end{array}\\right]$$',
            note: 'Tính từng ô Hàng 2 mới: 2 − 2·1 = 0; m − 2·2 = m − 4; 6 − 2·3 = 0.'
          },
          {
            label: 'Biện luận 2 trường hợp của m − 4',
            math: '$$\\bullet\\ m \\neq 4: r(A) = r(\\bar{A}) = 2 = n \\implies \\text{Nghiệm duy nhất } (x, y) = (3, 0)$$',
            note: 'Khi m ≠ 4, từ (m − 4)y = 0 suy ra y = 0; thay lên hàng 1 được x + 2·0 = 3 ⇒ x = 3.'
          },
          {
            label: 'Trường hợp m = 4',
            math: '$$\\bullet\\ m = 4: r(A) = r(\\bar{A}) = 1 < 2 \\implies \\text{Vô số nghiệm } (x, y) = (3 - 2t,\\ t),\\ t \\in \\mathbb{R}$$',
            note: 'Khi m = 4, hàng 2 toàn số 0. Ta đặt ẩn tự do y = t, rút từ hàng 1 được x = 3 − 2t.'
          }
        ],
        examTip: 'Trong bước biến đổi sơ cấp, LUÔN ghi rõ mũi tên phép biến đổi (như H2 − 2H1 → H2) để thầy cô dễ chấm.'
      }
    ],
    traps: [
      'Lập ma trận phụ hợp P_A xong QUÊN CHUYỂN VỊ (lật hàng thành cột) trước khi nhân với 1/det(A).',
      'Giải XA = B lại bấm nhầm A^{-1}B thay vì BA^{-1} (nhớ: A đứng bên nào của X thì nhân A^{-1} vào đúng bên đó!).',
      'Hệ thuần nhất AX = 0 KHÔNG BAO GIỜ vô nghiệm — chỉ có 2 trường hợp: duy nhất nghiệm (0,0,...,0) hoặc vô số nghiệm.'
    ],
    casio: [
      'Tìm A^{-1}: nhập MatA → AC → OPTN → 3 (MatA) → bấm phím x^{-1} → =.',
      'Giải hệ 2, 3, 4 ẩn: MENU → 9 (Equation) → 1 (Simul Equation) → chọn số ẩn (2..4) → nhập hệ số → =.'
    ],
    quiz: [
      {
        q: 'Để tìm ma trận $X$ thỏa mãn $X \\cdot A = B$ (với $A$ khả nghịch), công thức đúng là:',
        options: ['$X = A^{-1}B$', '$X = BA^{-1}$', '$X = B/A$', '$X = A B^{-1}$'],
        answer: 1,
        explain: 'A đứng bên PHẢI của X nên ta nhân A^{-1} vào bên PHẢI hai vế: X · A · A^{-1} = B · A^{-1} ⇒ X = BA^{-1}.'
      },
      {
        q: 'Cho hệ thuần nhất $AX = 0$ gồm 3 phương trình và 3 ẩn. Hệ có nghiệm KHÔNG tầm thường khi và chỉ khi:',
        options: ['$\\det(A) \\neq 0$', '$\\det(A) = 0$', '$r(A) = 3$', 'Hệ vô nghiệm'],
        answer: 1,
        explain: 'Hệ vuông thuần nhất có nghiệm khác (0,0,0) khi r(A) < 3, tương đương det(A) = 0.'
      }
    ]
  }
];
