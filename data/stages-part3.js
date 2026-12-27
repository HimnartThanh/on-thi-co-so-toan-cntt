window.STAGES_PART3 = [
  {
    id: '5',
    short: '5',
    title: 'Không gian Vectơ & Không gian Euclid',
    subtitle: 'Buổi 13 & Buổi 14 · Bài tập Phần cơ sở BH13 (CLO 4 — Trọng tâm cuối kì)',
    time: '35 phút',
    priority: 'high',
    clo: 'CLO 4',
    glossary: [
      { term: 'Vectơ & Vô hướng', desc: 'Trong R^n, vectơ là một bộ n con số có thứ tự như u = (1, −2, 3). Vô hướng chỉ là tên gọi của một con số thực bình thường (như 2, −5) để phân biệt với vectơ.' },
      { term: 'Không gian vectơ con (W)', desc: 'Một tập con khác rỗng của V mà tự "khép kín": chứa vectơ 0, lấy 2 vectơ trong W cộng lại hoặc nhân với số thực vẫn nằm gọn trong W.' },
      { term: 'Tổ hợp tuyến tính', desc: 'Pha chế vectơ mới bằng cách nhân các vectơ cho trước với các số thực rồi cộng lại: c_1·v_1 + c_2·v_2 + ... + c_k·v_k.' },
      { term: 'Độc lập tuyến tính (ĐLTT) vs. Phụ thuộc (PTTT)', desc: 'Hệ ĐLTT là hệ KHÔNG có vectơ nào bị dư thừa (cách duy nhất để c_1 v_1 + ... + c_k v_k = 0 là mọi c_i = 0). Ngược lại là PTTT.' },
      { term: 'Cơ sở & Số chiều (dim V)', desc: 'Cơ sở là bộ vectơ vừa đủ đẹp (vừa sinh ra cả không gian, vừa ĐLTT). Số vectơ trong cơ sở gọi là số chiều dim V (ví dụ dim R^3 = 3).' },
      { term: 'Tọa độ [x]_B & Ma trận chuyển cơ sở P', desc: 'Nếu x = α_1 b_1 + ... + α_n b_n thì cột [α_1, ..., α_n]^T là tọa độ của x trong cơ sở B. Ma trận P chuyển từ A sang B có các CỘT là tọa độ của các vectơ thuộc B viết theo A.' },
      { term: 'Tích vô hướng <u, v> & Chuẩn ||u||', desc: 'Tích vô hướng lấy 2 vectơ ra 1 số thực (chính tắc trong R^n: u_1 v_1 + u_2 v_2 + ...). Chuẩn (độ dài) ||u|| = căn bậc hai của <u, u>. Chia u cho ||u|| gọi là chuẩn hóa (ra độ dài 1).' },
      { term: 'Trực giao, Trực chuẩn & Bù vuông góc F^⊥', desc: 'Hai vectơ trực giao (vuông góc) khi <u, v> = 0. Họ trực chuẩn: đôi một vuông góc và mọi vectơ có độ dài 1. Bù vuông góc F^⊥ gồm tất cả vectơ vuông góc với mọi vectơ trong F.' }
    ],
    recognize: [
      { signal: 'Kiểm tra W có là không gian vectơ con không', action: 'Kiểm tra nhanh 3 ý: (1) Vectơ 0 có thuộc W không? (nếu không → kết luận NGAY không phải!); (2) u, v ∈ W ⇒ u+v ∈ W; (3) k·u ∈ W.' },
      { signal: 'Chứng minh hệ n vectơ trong R^n là cơ sở (hoặc tìm m để là cơ sở)', action: 'Xếp n vectơ thành n dòng (hoặc n cột) của ma trận vuông A → tính det(A). Hệ là cơ sở ⇔ det(A) ≠ 0!' },
      { signal: 'Tìm tọa độ [x]_B của vectơ x đối với cơ sở B = {b_1, b_2, b_3}', action: 'Giải hệ phương trình tuyến tính α_1 b_1 + α_2 b_2 + α_3 b_3 = x (xếp các vectơ b_i thành CỘT của ma trận hệ số!).' },
      { signal: 'Tìm cơ sở và số chiều của bù vuông góc F^⊥', action: 'Tìm tập sinh {v_1, ..., v_k} của F → giải hệ thuần nhất <y, v_1> = 0, ..., <y, v_k> = 0.' },
      { signal: 'Dùng Gram–Schmidt tìm cơ sở trực giao / trực chuẩn', action: 'Đặt f_1 = u_1; tính f_2 = u_2 − (<u_2,f_1>/<f_1,f_1>)·f_1; tiếp tục với f_3... Cuối cùng chia từng f_i cho ||f_i|| để ra cơ sở trực chuẩn.' }
    ],
    concepts: [
      {
        title: '1. Công thức đổi tọa độ & Ma trận chuyển cơ sở',
        body: 'Nếu $P$ là ma trận chuyển cơ sở từ $A$ sang $B$ (các cột của $P$ là tọa độ của cơ sở mới $B$ trong cơ sở cũ $A$):',
        formula: '$$[x]_A = P \\cdot [x]_B \\iff [x]_B = P^{-1} \\cdot [x]_A$$'
      },
      {
        title: '2. Độ dài, Khoảng cách & Góc trong Không gian Euclid',
        body: 'Mọi phép đo đều đi qua tích vô hướng $\\langle u, v \\rangle$ (chú ý đọc kỹ đề xem tích vô hướng có phải chính tắc không!):',
        formula: '$$\\|u\\| = \\sqrt{\\langle u, u \\rangle}, \\qquad d(u,v) = \\|u - v\\|, \\qquad \\cos \\varphi = \\frac{\\langle u, v \\rangle}{\\|u\\|\\cdot\\|v\\|}$$'
      },
      {
        title: '3. Thuật toán trực giao hóa Gram–Schmidt',
        body: 'Từ hệ độc lập tuyến tính $\\{u_1, u_2, u_3\\}$ tạo ra hệ trực giao $\\{f_1, f_2, f_3\\}$:',
        formula: '$$f_1 = u_1, \\qquad f_2 = u_2 - \\frac{\\langle u_2, f_1 \\rangle}{\\langle f_1, f_1 \\rangle} f_1, \\qquad f_3 = u_3 - \\frac{\\langle u_3, f_1 \\rangle}{\\langle f_1, f_1 \\rangle} f_1 - \\frac{\\langle u_3, f_2 \\rangle}{\\langle f_2, f_2 \\rangle} f_2$$'
      }
    ],
    labId: 'lab-5',
    examples: [
      {
        title: 'Ví dụ 1: Chứng minh cơ sở & tìm tọa độ (Dạng Bài 2 — Baitap_Phancoso BH13)',
        problem: 'Trong $\\mathbb{R}^2$, cho $b_1 = (1, 1)$, $b_2 = (1, -1)$ và $x = (5, 1)$. Chứng minh $B = \\{b_1, b_2\\}$ là cơ sở và tìm $[x]_B$.',
        steps: [
          {
            label: 'Chứng minh B là cơ sở bằng định thức',
            math: '$$\\det\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix} = 1\\cdot(-1) - 1\\cdot 1 = -2 \\neq 0$$',
            note: 'Trong không gian 2 chiều R^2, có đúng 2 vectơ với định thức khác 0 ⇒ hệ ĐLTT ⇒ B là cơ sở của R^2.'
          },
          {
            label: 'Lập hệ phương trình tìm tọa độ [x]_B = (α_1, α_2)^T',
            math: '$$\\alpha_1 (1, 1) + \\alpha_2 (1, -1) = (5, 1) \\iff \\begin{cases} \\alpha_1 + \\alpha_2 = 5 \\\\ \\alpha_1 - \\alpha_2 = 1 \\end{cases}$$',
            note: 'Cộng từng tọa độ tương ứng: tọa độ thứ nhất bằng 5, tọa độ thứ hai bằng 1.'
          },
          {
            label: 'Giải hệ và kết luận',
            math: '$$\\text{Cộng 2 phương trình: } 2\\alpha_1 = 6 \\implies \\alpha_1 = 3 \\implies \\alpha_2 = 5 - 3 = 2$$ $$\\text{Vậy } [x]_B = \\begin{bmatrix} 3 \\\\ 2 \\end{bmatrix}$$',
            note: 'Kiểm tra ngược: 3·(1,1) + 2·(1,-1) = (3+2, 3-2) = (5,1) = x. Chính xác!'
          }
        ],
        examTip: 'Tọa độ [x]_B thường viết dưới dạng cột. Luôn kiểm tra lại bằng cách nhân ngược α_1 b_1 + α_2 b_2 xem có ra đúng x không!'
      },
      {
        title: 'Ví dụ 2: Trực giao hóa Gram–Schmidt (Dạng slide Buổi 14)',
        problem: 'Trong $\\mathbb{R}^3$ với tích vô hướng chính tắc, trực giao hóa và trực chuẩn hóa hệ $u_1 = (1, 1, 0)$, $u_2 = (1, 0, 1)$.',
        steps: [
          {
            label: 'Chọn f_1 = u_1 và tính <f_1, f_1>',
            math: '$$f_1 = (1, 1, 0), \\qquad \\langle f_1, f_1 \\rangle = 1^2 + 1^2 + 0^2 = 2$$',
            note: 'Tích vô hướng chính tắc là lấy từng tọa độ tương ứng nhân nhau rồi cộng lại.'
          },
          {
            label: 'Tính <u_2, f_1> và tìm f_2',
            math: '$$\\langle u_2, f_1 \\rangle = 1\\cdot 1 + 0\\cdot 1 + 1\\cdot 0 = 1$$ $$f_2 = u_2 - \\frac{1}{2}f_1 = (1, 0, 1) - \\left(\\frac{1}{2}, \\frac{1}{2}, 0\\right) = \\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)$$',
            note: 'Kiểm tra trực giao: <f_1, f_2> = 1·(1/2) + 1·(-1/2) + 0·1 = 0. Chuẩn!'
          },
          {
            label: 'Chuẩn hóa (chia mỗi vectơ cho độ dài của nó) để ra cơ sở trực chuẩn',
            math: '$$\\|f_1\\| = \\sqrt{2} \\implies e_1 = \\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}, 0\\right)$$ $$\\|f_2\\| = \\sqrt{\\frac{1}{4} + \\frac{1}{4} + 1} = \\sqrt{\\frac{3}{2}} \\implies e_2 = \\frac{f_2}{\\|f_2\\|} = \\left(\\frac{1}{\\sqrt{6}}, -\\frac{1}{\\sqrt{6}}, \\frac{2}{\\sqrt{6}}\\right)$$',
            note: 'Mẹo gọn phân số: ta có thể nhân f_2 với 2 thành (1, −1, 2) (vẫn vuông góc với f_1!), độ dài là √(1+1+4) = √6, rồi chia √6 sẽ ra ngay e_2 cực đẹp!'
          }
        ],
        examTip: 'Nhớ kiểm tra <f_1, f_2> = 0 ngay sau khi tính f_2. Nếu khác 0 là đã tính nhầm đâu đó!'
      }
    ],
    traps: [
      'Khi đề cho tích vô hướng KHÔNG chính tắc (ví dụ <x, y> = 2x_1 y_1 + 3x_2 y_2), mọi bước tính độ dài, góc và Gram–Schmidt đều phải dùng đúng công thức mới đó!',
      'Đề hỏi "cơ sở trực chuẩn" nhưng làm xong Gram–Schmidt (mới chỉ trực giao) lại quên bước cuối CHIA CHO ĐỘ DÀI ||f_i||.'
    ],
    casio: [
      'Kiểm tra hệ 3 vectơ trong R^3 có là cơ sở không: nhập 3 vectơ làm 3 dòng của MatA → bấm Det(MatA) → nếu khác 0 là cơ sở!',
      'Tìm tọa độ [x]_B: bấm MENU → 9 → 1 giải hệ phương trình tuyến tính ngay trên Casio để đối chiếu.'
    ],
    quiz: [
      {
        q: 'Tập $W = \\{(x, y) \\in \\mathbb{R}^2 \\mid x + y = 1\\}$ có phải là không gian vectơ con của $\\mathbb{R}^2$ không?',
        options: ['Có, vì là phương trình bậc nhất', 'Không, vì vectơ không $(0, 0)$ không thuộc $W$', 'Có, vì đóng với phép cộng', 'Còn tùy chọn cơ sở'],
        answer: 1,
        explain: 'Thay (0, 0) vào x + y = 1 được 0 + 0 = 0 ≠ 1. Vì không chứa vectơ 0 nên W KHÔNG phải không gian vectơ con!'
      },
      {
        q: 'Trong $\\mathbb{R}^3$ với tích vô hướng chính tắc, $u = (1, 2, m)$ vuông góc với $v = (2, -3, 1)$ khi $m$ bằng:',
        options: ['$4$', '$-4$', '$8$', '$0$'],
        answer: 0,
        explain: 'Hai vectơ vuông góc ⇔ <u, v> = 0 ⇔ 1·2 + 2·(−3) + m·1 = 0 ⇔ 2 − 6 + m = 0 ⇔ m = 4.'
      }
    ]
  },
  {
    id: '6',
    short: '6',
    title: 'Ánh xạ tuyến tính, Trị riêng – Vectơ riêng & Chéo hóa',
    subtitle: 'Buổi 15 (Phần 1 & Phần 2) · CLO 5 — Câu chốt điểm cuối kì',
    time: '30 phút',
    priority: 'high',
    clo: 'CLO 5',
    glossary: [
      { term: 'Ánh xạ tuyến tính f: V → W', desc: 'Phép biến đổi giữa hai không gian vectơ giữ nguyên phép cộng và phép nhân số: f(u+v) = f(u)+f(v) và f(ku) = k·f(u).' },
      { term: 'Nhân (ker f) & Ảnh (Im f)', desc: 'ker f là tập các vectơ ở V bị f biến thành vectơ 0 (giải f(x) = 0). Im f là tập mọi kết quả đầu ra y = f(x) nằm trong W.' },
      { term: 'Ma trận của ánh xạ tuyến tính [f]_{E,F}', desc: 'Bảng số đại diện cho f: các CỘT của nó chính là tọa độ của f(e_1), f(e_2), ..., f(e_n) viết theo cơ sở F.' },
      { term: 'Trị riêng (λ) & Vectơ riêng (x)', desc: 'Với ma trận vuông A, nếu có vectơ x KHÁC 0 sao cho A·x = λ·x (nhân A chỉ kéo dài/co ngắn x đi λ lần mà không đổi phương) thì λ là trị riêng, x là vectơ riêng.' },
      { term: 'Phương trình đặc trưng', desc: 'Phương trình det(A − λI) = 0 dùng để giải tìm tất cả các trị riêng λ của ma trận vuông A.' },
      { term: 'Chéo hóa ma trận (P^{-1}AP = D)', desc: 'Tìm ma trận P (gồm n cột là n vectơ riêng ĐLTT) để biến A thành ma trận chéo D (đường chéo chính chứa đúng các trị riêng λ_1, ..., λ_n).' },
      { term: 'Chéo hóa trực giao (P^T A P = D)', desc: 'Dành cho ma trận đối xứng thực (A = A^T): các cột của P vừa là vectơ riêng, vừa đôi một vuông góc và có độ dài 1 (khi đó P^{-1} = P^T).' }
    ],
    recognize: [
      { signal: 'Tìm cơ sở và số chiều của ker f, Im f', action: 'ker f: giải hệ thuần nhất f(x) = 0. Im f: lấy f của cơ sở chính tắc e_1, e_2, ... rồi đưa ma trận về hình thang tìm các dòng khác 0. Kiểm tra lại bằng dim(ker f) + dim(Im f) = dim V!' },
      { signal: 'Tìm ma trận của f trong cơ sở chính tắc', action: 'Nhìn thẳng các hệ số của x_1, x_2, x_3 trong từng tọa độ của f(x) và xếp theo từng hàng!' },
      { signal: 'Tìm trị riêng & vectơ riêng của ma trận A', action: 'Bước 1: Giải det(A − λI) = 0 tìm λ. Bước 2: Với từng λ, giải hệ thuần nhất (A − λI)x = 0 tìm nghiệm khác 0.' },
      { signal: 'Chéo hóa ma trận A (tìm P và D)', action: 'Tìm đủ n vectơ riêng ĐLTT → xếp làm n cột của P; xếp các trị riêng tương ứng đúng thứ tự lên đường chéo chính của D.' },
      { signal: 'Chéo hóa trực giao ma trận đối xứng A', action: 'Làm y hệt chéo hóa thường, nhưng thêm 1 bước: trực giao hóa (nếu trị riêng bội ≥ 2) và CHUẨN HÓA (chia độ dài) từng vectơ riêng trước khi xếp vào cột của P!' }
    ],
    concepts: [
      {
        title: '1. Định lý số chiều cho Ánh xạ tuyến tính',
        body: 'Công thức kiểm tra chéo siêu hữu ích sau khi tìm $\\ker f$ và $\\operatorname{Im} f$:',
        formula: '$$\\dim(\\ker f) + \\dim(\\operatorname{Im} f) = \\dim V$$'
      },
      {
        title: '2. Quy trình 3 bước Chéo hóa ma trận vuông cấp n',
        body: 'Bước 1: Giải $\\det(A - \\lambda I) = 0$ tìm các trị riêng $\\lambda$. Bước 2: Giải $(A - \\lambda I)x = 0$ tìm các vectơ riêng cơ sở. Bước 3: Nếu tổng số vectơ riêng ĐLTT bằng đúng $n$ thì $A$ chéo hóa được:',
        formula: '$$P = \\begin{bmatrix} | & & | \\\\ v_1 & \\cdots & v_n \\\\ | & & | \\end{bmatrix}, \\qquad D = \\begin{bmatrix} \\lambda_1 & & 0 \\\\ & \\ddots & \\\\ 0 & & \\lambda_n \\end{bmatrix}, \\qquad P^{-1}AP = D$$'
      }
    ],
    labId: 'lab-6',
    examples: [
      {
        title: 'Ví dụ 1: Tìm trị riêng, vectơ riêng và chéo hóa ma trận 2×2',
        problem: 'Chéo hóa ma trận $A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$ (tìm $P$ và $D$ sao cho $P^{-1}AP = D$).',
        steps: [
          {
            label: 'Lập và giải phương trình đặc trưng det(A − λI) = 0',
            math: '$$\\det\\begin{pmatrix} 4-\\lambda & 1 \\\\ 2 & 3-\\lambda \\end{pmatrix} = (4-\\lambda)(3-\\lambda) - 2\\cdot 1 = \\lambda^2 - 7\\lambda + 10 = 0$$',
            note: 'Khai triển: 12 − 4λ − 3λ + λ^2 − 2 = λ^2 − 7λ + 10 = (λ − 2)(λ − 5) = 0 ⇒ hai trị riêng là λ_1 = 2 và λ_2 = 5.'
          },
          {
            label: 'Tìm vectơ riêng ứng với λ_1 = 2: giải (A − 2I)x = 0',
            math: '$$\\begin{bmatrix} 4-2 & 1 \\\\ 2 & 3-2 \\end{bmatrix}\\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix} \\iff \\begin{cases} 2x_1 + x_2 = 0 \\\\ 2x_1 + x_2 = 0 \\end{cases} \\implies x_2 = -2x_1$$',
            note: 'Chọn x_1 = 1 thì x_2 = −2. Ta chọn một vectơ riêng cơ sở là v_1 = (1, −2)^T.'
          },
          {
            label: 'Tìm vectơ riêng ứng với λ_2 = 5: giải (A − 5I)x = 0',
            math: '$$\\begin{bmatrix} 4-5 & 1 \\\\ 2 & 3-5 \\end{bmatrix}\\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix} \\iff \\begin{cases} -x_1 + x_2 = 0 \\\\ 2x_1 - 2x_2 = 0 \\end{cases} \\implies x_2 = x_1$$',
            note: 'Chọn x_1 = 1 thì x_2 = 1. Ta chọn vectơ riêng cơ sở là v_2 = (1, 1)^T.'
          },
          {
            label: 'Lập ma trận P và ma trận chéo D',
            math: '$$P = \\begin{bmatrix} 1 & 1 \\\\ -2 & 1 \\end{bmatrix}, \\qquad D = \\begin{bmatrix} 2 & 0 \\\\ 0 & 5 \\end{bmatrix} \\implies P^{-1}AP = D$$',
            note: 'Cột 1 của P là v_1 (ứng với λ_1 = 2) nên vị trí (1,1) của D phải là 2; cột 2 của P là v_2 (ứng với λ_2 = 5) nên vị trí (2,2) của D phải là 5!'
          }
        ],
        examTip: 'Mẹo kiểm tra cực nhanh phương trình đặc trưng: Tổng các trị riêng luôn bằng tổng đường chéo chính (2 + 5 = 4 + 3 = 7), và tích các trị riêng luôn bằng det(A) (2·5 = 12 − 2 = 10)!'
      }
    ],
    traps: [
      'Vectơ riêng PHẢI khác vectơ 0 (x ≠ 0). Khi giải hệ (A − λI)x = 0 mà chỉ ra nghiệm duy nhất x = 0 nghĩa là em đã giải sai trị riêng λ!',
      'Xếp nhầm thứ tự cột của P so với thứ tự trị riêng trên đường chéo chính của D.',
      'Trong chéo hóa trực giao (A đối xứng), quên chia các vectơ riêng cho độ dài của nó nên P^T · P không ra I.'
    ],
    casio: [
      'Giải phương trình đặc trưng bậc 2 hoặc bậc 3: MENU → 9 → 2 (Polynomial) → chọn bậc 2 hoặc 3 → nhập hệ số → bấm = để ra ngay các trị riêng λ!',
      'Kiểm tra P^{-1}AP = D: nhập MatA và MatP vào Casio → bấm MatP^{-1} × MatA × MatP = xem có ra đúng ma trận chéo D không!'
    ],
    quiz: [
      {
        q: 'Cho ánh xạ tuyến tính $f: \\mathbb{R}^4 \\to \\mathbb{R}^3$ có $\\dim(\\ker f) = 1$. Khi đó $\\dim(\\operatorname{Im} f)$ bằng:',
        options: ['$1$', '$2$', '$3$', '$4$'],
        answer: 2,
        explain: 'Theo định lý số chiều: dim(ker f) + dim(Im f) = dim V = 4 ⇒ dim(Im f) = 4 − 1 = 3.'
      },
      {
        q: 'Ma trận vuông $A = \\begin{bmatrix} 5 & 2 \\\\ 0 & -3 \\end{bmatrix}$ (tam giác trên) có các trị riêng là:',
        options: ['$5$ và $-3$', '$5$ và $2$', '$2$ và $-3$', '$0$ và $5$'],
        answer: 0,
        explain: 'det(A − λI) = (5 − λ)(−3 − λ) = 0 ⇒ λ = 5 và λ = −3. Mẹo nhớ: trị riêng của ma trận tam giác chính là các số trên đường chéo chính!'
      }
    ]
  },
  {
    id: '3b',
    short: '3B',
    title: 'Chuỗi số & Chuỗi lũy thừa',
    subtitle: 'Buổi 7 · Ôn gọn (CLO 3)',
    time: '10 phút',
    priority: 'medium',
    clo: 'CLO 3',
    glossary: [
      { term: 'Chuỗi số (∑ u_n)', desc: 'Phép cộng vô hạn các số hạng u_1 + u_2 + u_3 + ... Nếu tổng tiến về 1 số hữu hạn gọi là HỘI TỤ, ngược lại là PHÂN KỲ.' },
      { term: 'Chuỗi đan dấu', desc: 'Chuỗi có dấu cộng trừ xen kẽ nhau, dạng ∑ (−1)^n · a_n (với a_n > 0).' },
      { term: 'Chuỗi lũy thừa', desc: 'Chuỗi chứa biến x dạng đa thức dài vô tận: ∑ a_n (x − x_0)^n.' },
      { term: 'Bán kính hội tụ (R) & Miền hội tụ', desc: 'R là khoảng cách tối đa từ tâm x_0 để chuỗi còn hội tụ. Khoảng hội tụ là (x_0 − R, x_0 + R). Miền hội tụ là khoảng hội tụ CỘNG THÊM việc kiểm tra 2 đầu mút x_0 − R và x_0 + R.' }
    ],
    recognize: [
      { signal: 'Xét hội tụ chuỗi số ∑ u_n', action: 'Kiểm tra ngay lim u_n: nếu khác 0 → kết luận NGAY PHÂN KỲ! Nếu là chuỗi đan dấu có a_n giảm về 0 → Hội tụ theo tiêu chuẩn Leibniz.' },
      { signal: 'Tìm bán kính hội tụ R và miền hội tụ của ∑ a_n (x − x_0)^n', action: 'Bước 1: Tính R = lim |a_n / a_{n+1}| (D\'Alembert) hoặc 1 / lim căn bậc n của |a_n| (Cauchy). Bước 2: Thay trực tiếp 2 đầu mút x = x_0 − R và x = x_0 + R vào chuỗi để chốt dấu ngoặc vuông [ ] hay tròn ( ).' }
    ],
    concepts: [
      {
        title: 'Công thức tìm Bán kính hội tụ R của chuỗi lũy thừa',
        body: 'Chú ý: công thức bán kính $R$ là NGHỊCH ĐẢO của tỉ số D\'Alembert và Cauchy:',
        formula: '$$R = \\lim_{n \\to \\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| \\qquad \\text{hoặc} \\qquad R = \\frac{1}{\\lim_{n \\to \\infty} \\sqrt[n]{|a_n|}}$$'
      }
    ],
    examples: [
      {
        title: 'Ví dụ: Tìm miền hội tụ của chuỗi lũy thừa (Đúng ví dụ slide Buổi 7)',
        problem: 'Tìm miền hội tụ của chuỗi $\\sum_{n=1}^{\\infty} \\dfrac{x^n}{n}$.',
        steps: [
          {
            label: 'Xác định hệ số a_n và tính bán kính hội tụ R',
            math: '$$a_n = \\frac{1}{n} \\implies R = \\lim_{n \\to \\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n \\to \\infty} \\frac{1/n}{1/(n+1)} = \\lim_{n \\to \\infty} \\frac{n+1}{n} = 1$$',
            note: 'Suy ra khoảng hội tụ là (−1, 1).'
          },
          {
            label: 'Xét đầu mút x = 1',
            math: '$$\\text{Tại } x = 1: \\ \\sum_{n=1}^{\\infty} \\frac{1}{n} \\quad (\\text{chuỗi điều hòa, } \\alpha = 1 \\le 1 \\implies \\text{Phân kỳ})$$',
            note: 'Vậy KHÔNG lấy đầu mút x = 1 (ngoặc tròn).'
          },
          {
            label: 'Xét đầu mút x = −1 và kết luận miền hội tụ',
            math: '$$\\text{Tại } x = -1: \\ \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n} \\quad (\\text{chuỗi đan dấu có } \\frac{1}{n} \\text{ giảm về } 0 \\implies \\text{Hội tụ theo Leibniz})$$ $$\\text{Vậy miền hội tụ là } [-1,\\ 1)$$',
            note: 'Lấy đầu mút −1 (ngoặc vuông [), không lấy 1 (ngoặc tròn )).'
          }
        ],
        examTip: 'Bài tìm miền hội tụ chuỗi lũy thừa mất điểm nhiều nhất là do QUÊN xét 2 đầu mút x_0 − R và x_0 + R!'
      }
    ],
    traps: [
      'Nhầm chiều công thức R: R = lim |a_n / a_{n+1}| (lấy n chia n+1, không phải ngược lại!).',
      'Chuỗi ∑ 1/n (mũ α = 1) PHÂN KỲ, còn chuỗi đan dấu ∑ (−1)^n / n lại HỘI TỤ!'
    ],
    casio: [
      'Kiểm tra điều kiện cần lim u_n: nhập biểu thức u_n rồi bấm CALC với n = 10000 xem có tiến sát 0 không.'
    ],
    quiz: [
      {
        q: 'Chuỗi số $\\sum_{n=1}^{\\infty} \\dfrac{n}{2n + 1}$ hội tụ hay phân kỳ?',
        options: ['Hội tụ', 'Phân kỳ (vì $\\lim u_n = \\frac{1}{2} \\neq 0$)', 'Hội tụ tuyệt đối', 'Chưa kết luận được'],
        answer: 1,
        explain: 'Điều kiện cần để chuỗi hội tụ là lim u_n = 0. Ở đây lim n/(2n+1) = 1/2 ≠ 0 nên kết luận NGAY là Phân kỳ!'
      }
    ]
  }
];
