window.STAGES_PART2 = [
  {
    id: '1',
    short: '1',
    title: 'Kiến thức cơ bản, Dãy số, Giới hạn & Liên tục',
    subtitle: 'Buổi 1, 2 & 3 · Ôn gọn (CLO 1)',
    time: '20 phút',
    priority: 'medium',
    clo: 'CLO 1',
    glossary: [
      { term: 'Tập hợp & Tập lũy thừa 2^X', desc: 'Tập hợp là cái túi đựng các phần tử không trùng nhau. Tập lũy thừa 2^X là tập chứa TẤT CẢ các tập con của X (nếu X có n phần tử thì 2^X có 2^n tập con).' },
      { term: 'Đếm được vs. Không đếm được', desc: 'Tập vô hạn đếm được là đánh số thứ tự 1, 2, 3... được (như số tự nhiên N, số nguyên Z). Tập số thực R là vô hạn KHÔNG đếm được vì các số thập phân dày đặc.' },
      { term: 'Ánh xạ: Đơn ánh, Toàn ánh, Song ánh', desc: 'Ánh xạ nối mỗi phần tử ở nguồn A sang đúng 1 phần tử ở đích B. Đơn ánh: không có 2 đầu vào cho cùng 1 kết quả. Toàn ánh: mọi phần tử ở B đều có ít nhất 1 mũi tên trỏ tới. Song ánh: vừa đơn ánh vừa toàn ánh.' },
      { term: 'Phản chứng & Quy nạp (Truy chứng)', desc: 'Phản chứng: muốn chứng minh P ⇒ Q, ta giả sử P đúng và Q sai rồi suy ra điều vô lý. Quy nạp: chứng minh đúng với n=1 (bước cơ sở), rồi giả sử đúng với n để chứng minh đúng với n+1.' },
      { term: 'Giới hạn (lim) & Dạng vô định', desc: 'Giới hạn là giá trị mà biểu thức tiến sát nút tới (khi x tiến gần x_0 hoặc n tiến ra vô cực ∞). Dạng vô định là các biểu thức chưa chốt được giá trị ngay như 0/0, ∞/∞, 1^∞.' },
      { term: 'Vô cùng bé (VCB) tương đương', desc: 'VCB là biểu thức tiến về 0. Khi u → 0, các hàm sin(u), tan(u), ln(1+u), e^u − 1 đều có tỉ số với u tiến về 1 nên được phép thay bằng u trong phép NHÂN hoặc CHIA.' },
      { term: 'Hàm liên tục tại x_0', desc: 'Đồ thị đi qua x_0 liền mạch không bị đứt khúc: giới hạn bên trái = giới hạn bên phải = giá trị hàm tại đúng x_0.' }
    ],
    recognize: [
      { signal: 'Hỏi tập N, R đếm được không / số tập con / đơn–toàn–song ánh', action: 'Nhớ nhanh: N đếm được, R không đếm được; n phần tử có 2^n tập con; f(x)=x^2 trên R không đơn ánh vì f(−2)=f(2)=4.' },
      { signal: 'Tính lim khi x → 0 có sin, tan, ln(1+...), e^... − 1 nhân/chia nhau', action: 'Thay ngay bằng VCB tương đương (trong phép nhân/chia) để rút gọn siêu nhanh.' },
      { signal: 'Tính lim dạng 1^∞ như (1 + a/n)^{bn}', action: 'Đưa về công thức số e: lim (1 + u)^{1/u} = e khi u → 0.' },
      { signal: 'Xét tính liên tục / Tìm m để hàm số liên tục tại x_0', action: 'Tính 3 thứ: lim trái (x → x_0^-), lim phải (x → x_0^+), và f(x_0), rồi cho cả 3 bằng nhau để giải tìm m.' }
    ],
    concepts: [
      {
        title: '1. Bảng Vô cùng bé (VCB) tương đương khi u → 0',
        body: 'Chỉ được thay thế trong phép NHÂN hoặc CHIA (tuyệt đối không thay trong phép cộng/trừ làm triệt tiêu nhau!):',
        formula: '$$\\sin u \\sim \\tan u \\sim \\ln(1+u) \\sim e^u - 1 \\sim u, \\qquad 1 - \\cos u \\sim \\frac{u^2}{2}$$'
      },
      {
        title: '2. Điều kiện liên tục tại x_0',
        body: 'Hàm số $f(x)$ liên tục tại $x_0$ khi và chỉ khi:',
        formula: '$$\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = f(x_0)$$'
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1: Tính giới hạn bằng VCB tương đương',
        problem: 'Tính $L = \\lim_{x \\to 0} \\dfrac{\\sin(3x)}{\\ln(1 + 2x)}$.',
        steps: [
          {
            label: 'Nhận dạng dạng vô định',
            math: '$$\\text{Thay } x = 0: \\ \\frac{\\sin 0}{\\ln 1} = \\frac{0}{0}$$',
            note: 'Đây là dạng 0/0 và là phép chia giữa hai VCB khi x → 0.'
          },
          {
            label: 'Thay VCB tương đương',
            math: '$$\\text{Khi } x \\to 0: \\ \\sin(3x) \\sim 3x \\quad \\text{và} \\quad \\ln(1 + 2x) \\sim 2x$$',
            note: 'Áp dụng đúng công thức sin(u) ~ u (với u = 3x) và ln(1+u) ~ u (với u = 2x).'
          },
          {
            label: 'Rút gọn x và chốt đáp án',
            math: '$$L = \\lim_{x \\to 0} \\frac{3x}{2x} = \\frac{3}{2}$$',
            note: 'Chia cả tử và mẫu cho x (vì x tiến gần 0 nhưng khác 0) còn đúng 3/2.'
          }
        ],
        examTip: 'Nhớ ghi câu "Khi x → 0, ta có các VCB tương đương: ..." trước khi thay.'
      },
      {
        title: 'Ví dụ 2: Tìm m để hàm số liên tục tại x = 0',
        problem: 'Tìm $m$ để hàm số $f(x) = \\begin{cases} \\dfrac{\\sin(4x)}{x} & \\text{nếu } x \\neq 0 \\\\ 2m - 1 & \\text{nếu } x = 0 \\end{cases}$ liên tục tại $x = 0$.',
        steps: [
          {
            label: 'Tính giá trị hàm tại đúng x = 0',
            math: '$$f(0) = 2m - 1$$',
            note: 'Nhìn vào nhánh "nếu x = 0".'
          },
          {
            label: 'Tính giới hạn khi x → 0',
            math: '$$\\lim_{x \\to 0} f(x) = \\lim_{x \\to 0} \\frac{\\sin(4x)}{x} = \\lim_{x \\to 0} \\frac{4x}{x} = 4$$',
            note: 'Dùng VCB tương đương sin(4x) ~ 4x khi x → 0.'
          },
          {
            label: 'Cho giới hạn bằng f(0) để tìm m',
            math: '$$2m - 1 = 4 \\iff 2m = 5 \\iff m = \\frac{5}{2}$$',
            note: 'Chuyển −1 sang vế phải đổi dấu thành +1 (4 + 1 = 5), rồi chia 2.'
          }
        ],
        examTip: 'Luôn kết luận rõ một câu: "Vậy với m = 5/2 thì hàm số liên tục tại x = 0."'
      }
    ],
    traps: [
      'KHÔNG thay VCB tương đương trong phép trừ làm triệt tiêu (ví dụ tan(x) − sin(x) không được thay thành x − x = 0).',
      'Khi thay x → 0 bằng Casio: bấm CALC với x = 0.00001 (hoặc 10^{-6}) để kiểm tra kết quả giới hạn!'
    ],
    casio: [
      'Kiểm tra giới hạn lim khi x → x_0: nhập biểu thức vào máy → bấm CALC → nhập x_0 + 0.00001 → bấm = (nhớ chuyển đơn vị góc sang Radian: SHIFT → MENU → 2 → 2 nếu có sin/cos/tan!).'
    ],
    quiz: [
      {
        q: 'Tập hợp số thực $\\mathbb{R}$ có tính chất nào sau đây?',
        options: ['Hữu hạn', 'Vô hạn đếm được', 'Vô hạn không đếm được', 'Tập rỗng'],
        answer: 2,
        explain: 'Tập số thực R dày đặc trên trục số nên là tập vô hạn không đếm được (còn N và Z là vô hạn đếm được).'
      },
      {
        q: 'Giới hạn $\\lim_{x \\to 0} \\dfrac{1 - \\cos x}{x^2}$ bằng bao nhiêu?',
        options: ['$0$', '$\\frac{1}{2}$', '$1$', '$2$'],
        answer: 1,
        explain: 'Khi x → 0, ta có VCB tương đương 1 − cos(x) ~ x^2 / 2. Chia cho x^2 được (x^2 / 2) / x^2 = 1/2.'
      }
    ]
  },
  {
    id: '2',
    short: '2',
    title: 'Đạo hàm, Vi phân, L’Hôpital & Khai triển Taylor',
    subtitle: 'Buổi 4 · Bài tập Phần 1+2 (CLO 2 — Trọng tâm cuối kì)',
    time: '30 phút',
    priority: 'high',
    clo: 'CLO 2',
    glossary: [
      { term: 'Biến số, Hệ số & Số mũ', desc: 'Trong 5x^3: chữ x (thay đổi được) là biến số; số 5 nhân đứng trước là hệ số; số 3 viết nhỏ ở trên là số mũ (nghĩa là x·x·x).' },
      { term: 'Đạo hàm f\'(x)', desc: 'Đo tốc độ thay đổi tức thời của hàm số (giống đồng hồ tốc độ trên xe tại đúng một giây cụ thể).' },
      { term: 'Vi phân cấp 1 (dy)', desc: 'Nếu x nhích một đoạn siêu nhỏ dx, thì y đổi một đoạn xấp xỉ gọi là vi phân: dy = f\'(x)·dx.' },
      { term: 'Hàm ẩn & Hàm tham số', desc: 'Hàm ẩn: phương trình trộn x và y (như x^2 + y^2 = 1). Hàm tham số: cả x và y cùng tính qua biến trung gian t (gọi là tham số).' },
      { term: 'Đa thức & Giai thừa (n!)', desc: 'Đa thức là biểu thức cộng trừ các lũy thừa của x (như 1 + 2x + 3x^2). Giai thừa n! = 1·2·3·...·n (ví dụ 3! = 1·2·3 = 6; 4! = 24; 0! = 1).' },
      { term: 'Khai triển Taylor / Maclaurin', desc: 'Cách biến một hàm cong phức tạp (e^x, sin x, ln(1+x)) thành một đa thức gần đúng quanh x_0 (Taylor) hoặc quanh 0 (Maclaurin).' }
    ],
    recognize: [
      { signal: 'Tính vi phân cấp 1 dy của hàm y = f(x)', action: 'Tính đạo hàm y\' trước, rồi nhân thêm dx ở cuối: dy = y\'·dx.' },
      { signal: 'Tính y\'_x và y\'\'_{xx} của hàm tham số x = x(t), y = y(t)', action: 'Tính x\'_t và y\'_t theo biến t. Rồi y\'_x = y\'_t / x\'_t. Cấp 2: lấy đạo hàm của (y\'_x) theo t rồi chia tiếp cho x\'_t!' },
      { signal: 'Tính giới hạn bị kẹt dạng 0/0 hoặc ∞/∞', action: 'Dùng quy tắc L\'Hôpital: đạo hàm RIÊNG tử số, đạo hàm RIÊNG mẫu số rồi thay số kiểm tra.' },
      { signal: 'Viết khai triển Maclaurin đến cấp n (ví dụ cấp 5)', action: 'Dùng bảng 5 công thức Maclaurin có sẵn rồi thay biểu thức vào (nhanh gấp 10 lần tự đạo hàm 5 lần!).' }
    ],
    concepts: [
      {
        title: '1. Bảng đạo hàm cơ bản (Ôn lại từ gốc cấp 3)',
        body: 'Hằng số $C$ đạo hàm bằng $0$. Với hàm hợp $u = u(x)$, nhớ nhân thêm $u\'$ ở cuối:',
        formula: '$$(x^n)\' = n x^{n-1}, \\quad (e^x)\' = e^x, \\quad (\\ln x)\' = \\frac{1}{x}, \\quad (\\sin x)\' = \\cos x, \\quad (\\cos x)\' = -\\sin x, \\quad (\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}$$'
      },
      {
        title: '2. Đạo hàm hàm tham số cấp 1 & cấp 2',
        body: 'Cực hay ra trong đề thi tự luận (Bài 2 — Baitap_Phan1+2):',
        formula: '$$y\'_x = \\frac{y\'_t}{x\'_t}, \\qquad y\'\'_{xx} = \\frac{(y\'_x)\'_t}{x\'_t}$$'
      },
      {
        title: '3. Quy tắc L’Hôpital & 5 công thức Maclaurin phải thuộc',
        body: 'L\'Hôpital: $\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)}$ khi có dạng $\\frac{0}{0}$ hoặc $\\frac{\\infty}{\\infty}$. Bảng Maclaurin quanh $x = 0$:',
        formula: '$$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots + o(x^n) \\qquad \\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} + o(x^5)$$ $$\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} + o(x^4) \\qquad \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots + o(x^n) \\qquad \\frac{1}{1-x} = 1 + x + x^2 + \\dots + o(x^n)$$'
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1: Đạo hàm cấp 1 & cấp 2 của hàm tham số',
        problem: 'Cho hàm số $y(x)$ xác định bởi $\\begin{cases} x = t^2 + 1 \\\\ y = t^3 - 3t \\end{cases}$. Tính $y\'_x$ và $y\'\'_{xx}$.',
        steps: [
          {
            label: 'Đạo hàm x và y theo biến t',
            math: '$$x\'_t = (t^2 + 1)\' = 2t, \\qquad y\'_t = (t^3 - 3t)\' = 3t^2 - 3$$',
            note: 'Áp dụng (t^n)\' = n·t^{n-1}: (t^2)\' = 2t, hằng số 1 đạo hàm bằng 0; (t^3)\' = 3t^2, (3t)\' = 3.'
          },
          {
            label: 'Tính đạo hàm cấp 1: y\'_x = y\'_t / x\'_t',
            math: '$$y\'_x = \\frac{3t^2 - 3}{2t} = \\frac{3}{2}t - \\frac{3}{2t}$$',
            note: 'Tách thành 2 phân số để bước đạo hàm tiếp theo cực dễ tính.'
          },
          {
            label: 'Tính đạo hàm cấp 2: đạo hàm (y\'_x) theo t rồi chia cho x\'_t',
            math: '$$(y\'_x)\'_t = \\frac{3}{2} - \\frac{3}{2}\\left(-\\frac{1}{t^2}\\right) = \\frac{3}{2} + \\frac{3}{2t^2} = \\frac{3(t^2 + 1)}{2t^2}$$',
            note: 'Nhớ (1/t)\' = −1/t^2, và dấu trừ gặp dấu trừ thành dấu cộng.'
          },
          {
            label: 'Chia cho x\'_t = 2t để chốt y\'\'_{xx}',
            math: '$$y\'\'_{xx} = \\frac{(y\'_x)\'_t}{x\'_t} = \\frac{\\frac{3(t^2+1)}{2t^2}}{2t} = \\frac{3(t^2 + 1)}{4t^3}$$',
            note: 'Nhân 2t xuống mẫu số: 2t^2 · 2t = 4t^3.'
          }
        ],
        examTip: 'Lỗi phổ biến nhất ở câu hàm tham số là quên chia cho x\'_t ở bước tính y\'\'_{xx}! Luôn viết công thức y\'\'_{xx} = (y\'_x)\'_t / x\'_t ra giấy trước.'
      },
      {
        title: 'Ví dụ 2: Khai triển Maclaurin đến cấp 3',
        problem: 'Viết khai triển Maclaurin của $f(x) = e^{2x}$ đến cấp 3.',
        steps: [
          {
            label: 'Viết công thức Maclaurin gốc của e^u đến cấp 3',
            math: '$$e^u = 1 + u + \\frac{u^2}{2!} + \\frac{u^3}{3!} + o(u^3)$$',
            note: 'Với 2! = 1·2 = 2 và 3! = 1·2·3 = 6.'
          },
          {
            label: 'Thay u = 2x vào từng vị trí',
            math: '$$e^{2x} = 1 + (2x) + \\frac{(2x)^2}{2} + \\frac{(2x)^3}{6} + o(x^3)$$',
            note: 'Tính lũy thừa cẩn thận: (2x)^2 = 4x^2; (2x)^3 = 8x^3.'
          },
          {
            label: 'Rút gọn phân số để chốt đáp số',
            math: '$$e^{2x} = 1 + 2x + 2x^2 + \\frac{4}{3}x^3 + o(x^3)$$',
            note: '4/2 = 2 và 8/6 rút gọn chia 2 được 4/3. Đừng quên phần đuôi + o(x^3)!'
          }
        ],
        examTip: 'Nếu quên viết phần dư + o(x^n) ở cuối khai triển Maclaurin, bài tự luận rất dễ bị trừ 0.25 điểm.'
      }
    ],
    traps: [
      'Dùng L\'Hôpital mà lại dùng công thức đạo hàm thương (u/v)\' — SAI! Phải đạo hàm tử riêng, mẫu riêng.',
      'Tính đạo hàm cấp 2 hàm tham số nhưng quên chia thêm một lần cho x\'_t.',
      'Tính vi phân dy = f\'(x)dx nhưng quên viết chữ dx ở cuối.'
    ],
    casio: [
      'Kiểm tra giá trị đạo hàm tại 1 điểm x = a: bấm SHIFT → phím tích phân ∫ (hiện d/dx) → nhập hàm và x = a → bấm =, rồi so sánh với công thức f\'(x) em vừa tính tay!'
    ],
    quiz: [
      {
        q: 'Vi phân cấp 1 của hàm số $y = \\sin(3x)$ là:',
        options: ['$dy = \\cos(3x)\\,dx$', '$dy = 3\\cos(3x)\\,dx$', '$dy = -3\\cos(3x)\\,dx$', '$dy = 3\\cos(3x)$'],
        answer: 1,
        explain: 'Đạo hàm hàm hợp: (sin(3x))\' = cos(3x) · (3x)\' = 3cos(3x). Vi phân là dy = y\'·dx = 3cos(3x)dx.'
      },
      {
        q: 'Dùng L\'Hôpital tính $\\lim_{x \\to 0} \\dfrac{e^x - 1 - x}{x^2}$ bằng:',
        options: ['$0$', '$\\frac{1}{2}$', '$1$', '$2$'],
        answer: 1,
        explain: 'Dạng 0/0. Đạo hàm lần 1: (e^x − 1) / (2x) (vẫn dạng 0/0). Đạo hàm lần 2: e^x / 2 → thay x = 0 được e^0 / 2 = 1/2.'
      }
    ]
  },
  {
    id: '3a',
    short: '3A',
    title: 'Các dạng Tích phân (Bất định, Xác định & Suy rộng)',
    subtitle: 'Buổi 5 & Buổi 6 · Bài tập Phần 3.1 (CLO 2 — Trọng tâm cuối kì)',
    time: '30 phút',
    priority: 'high',
    clo: 'CLO 2',
    glossary: [
      { term: 'Nguyên hàm & Tích phân bất định', desc: 'Phép toán đi ngược của đạo hàm: tìm F(x) sao cho F\'(x) = f(x). Tích phân bất định ký hiệu ∫ f(x)dx = F(x) + C (cộng thêm hằng số C tùy ý).' },
      { term: 'Đổi biến số', desc: 'Đặt một cụm biểu thức phức tạp thành biến mới t (nhớ tính dt và thay cả dx theo dt) để tích phân trở nên đơn giản.' },
      { term: 'Tích phân từng phần', desc: 'Dùng khi tích phân là tích của hai loại hàm khác nhau (ví dụ đa thức nhân e^x hoặc nhân ln x). Công thức: ∫ u dv = u·v − ∫ v du.' },
      { term: 'Hàm phân thức hữu tỷ', desc: 'Phân số có cả tử số và mẫu số là đa thức, ví dụ (x+1)/(x^2 − 4). Cách giải: tách thành tổng các phân số đơn giản bằng hệ số bất định A, B.' },
      { term: 'Tích phân xác định ∫_a^b', desc: 'Tính ra 1 con số cụ thể bằng công thức Newton–Leibniz: tìm nguyên hàm F(x), rồi lấy F(b) − F(a).' },
      { term: 'Tích phân suy rộng & Điểm kỳ dị', desc: 'Tích phân có cận tiến ra ∞ (Loại 1), hoặc hàm bị nổ tung lên ∞ tại 1 điểm c làm mẫu bằng 0 (Loại 2 — điểm c gọi là điểm kỳ dị). Nếu giới hạn ra số hữu hạn gọi là HỘI TỤ, ngược lại gọi là PHÂN KỲ.' }
    ],
    recognize: [
      { signal: '∫ P(x)·ln(x)dx, ∫ P(x)·sin(x)dx, ∫ P(x)·e^x dx', action: 'Dùng Tích phân từng phần! Thứ tự ưu tiên đặt u: "Nhất Lô (ln) – Nhì Đa (x^n) – Tam Lượng (sin, cos) – Tứ Mũ (e^x)".' },
      { signal: 'Trong tích phân có cụm g(x) đi kèm đạo hàm g\'(x)dx', action: 'Dùng Đổi biến số: đặt t = g(x) → dt = g\'(x)dx.' },
      { signal: 'Phân số đa thức / đa thức (mẫu phân tích được nhân tử)', action: 'Nếu bậc tử ≥ bậc mẫu thì chia đa thức trước → tách thành A/(x−a) + B/(x−b) rồi lấy ln.' },
      { signal: 'Tích phân có cận +∞ (Loại 1)', action: 'Thay +∞ bằng b, tính tích phân trên [a, b] rồi lấy lim khi b → +∞. Hoặc so sánh với mốc ∫_1^{+∞} dx/x^α (hội tụ khi α > 1).' },
      { signal: 'Tích phân trên [a, b] nhưng mẫu số bằng 0 tại điểm c ∈ [a, b]', action: 'Tích phân suy rộng Loại 2! Cấm dùng thẳng Newton–Leibniz nếu c nằm giữa [a, b]. Phải tách tại c và so sánh mốc ∫_0^1 dx/x^α (hội tụ khi α < 1).' }
    ],
    concepts: [
      {
        title: '1. Bảng nguyên hàm cơ bản hay thi nhất',
        body: 'Luôn cộng hằng số $+C$ cho tích phân bất định:',
        formula: '$$\\int x^\\alpha\\,dx = \\frac{x^{\\alpha+1}}{\\alpha+1} + C \\ (\\alpha \\neq -1), \\quad \\int \\frac{dx}{x} = \\ln|x| + C, \\quad \\int e^{ax}\\,dx = \\frac{1}{a}e^{ax} + C$$ $$\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\arctan\\frac{x}{a} + C, \\quad \\int \\sin x\\,dx = -\\cos x + C, \\quad \\int \\cos x\\,dx = \\sin x + C$$'
      },
      {
        title: '2. Hai mốc so sánh Tích phân suy rộng (NGƯỢC NHAU!)',
        body: 'Đây là cặp công thức cực dễ nhầm trong phòng thi — hãy học thuộc đối chiếu:',
        formula: '$$\\text{Loại 1: } \\int_1^{+\\infty} \\frac{dx}{x^\\alpha} \\begin{cases} \\text{Hội tụ} & \\alpha > 1 \\\\ \\text{Phân kỳ} & \\alpha \\le 1 \\end{cases} \\qquad \\text{Loại 2: } \\int_0^{1} \\frac{dx}{x^\\alpha} \\begin{cases} \\text{Hội tụ} & \\alpha < 1 \\\\ \\text{Phân kỳ} & \\alpha \\ge 1 \\end{cases}$$'
      }
    ],
    examples: [
      {
        title: 'Ví dụ 1: Tích phân từng phần (Nhất Lô – Nhì Đa – Tam Lượng – Tứ Mũ)',
        problem: 'Tính $I = \\int x e^x\\,dx$.',
        steps: [
          {
            label: 'Chọn u và dv theo thần chú',
            math: '$$\\text{Đặt } \\begin{cases} u = x \\\\ dv = e^x\\,dx \\end{cases} \\implies \\begin{cases} du = dx \\\\ v = e^x \\end{cases}$$',
            note: 'Đa thức (x) đứng trước Mũ (e^x) trong "Nhất Lô, nhì Đa, tam Lượng, tứ Mũ" nên chọn u = x. Lấy đạo hàm u ra du = dx; lấy nguyên hàm dv ra v = e^x.'
          },
          {
            label: 'Thay vào công thức ∫ u dv = u·v − ∫ v du',
            math: '$$I = x e^x - \\int e^x\\,dx = x e^x - e^x + C = (x - 1)e^x + C$$',
            note: 'Nguyên hàm của e^x là chính e^x. Nhớ cộng +C ở cuối!'
          }
        ],
        examTip: 'Nếu có cận xác định (ví dụ từ 0 đến 1), nhớ đổi cận khi đổi biến và kiểm tra lại đáp số bằng phím tích phân ∫ trên Casio!'
      },
      {
        title: 'Ví dụ 2: Tính tích phân suy rộng Loại 1',
        problem: 'Tính và xét sự hội tụ của $J = \\int_1^{+\\infty} \\dfrac{dx}{x^2}$.',
        steps: [
          {
            label: 'Thay cận +∞ bằng b và lấy giới hạn',
            math: '$$J = \\lim_{b \\to +\\infty} \\int_1^b x^{-2}\\,dx$$',
            note: 'Viết 1/x^2 thành x^{-2} để áp dụng công thức nguyên hàm x^α.'
          },
          {
            label: 'Tìm nguyên hàm và thay cận từ 1 đến b',
            math: '$$J = \\lim_{b \\to +\\infty} \\left. \\left(-\\frac{1}{x}\\right) \\right|_1^b = \\lim_{b \\to +\\infty} \\left(-\\frac{1}{b} - \\left(-\\frac{1}{1}\\right)\\right) = \\lim_{b \\to +\\infty} \\left(1 - \\frac{1}{b}\\right)$$',
            note: 'Vì (-2 + 1) = -1 nên nguyên hàm là x^{-1}/(-1) = -1/x. Trừ (-1) thành +1.'
          },
          {
            label: 'Cho b → +∞ và kết luận',
            math: '$$J = 1 - 0 = 1 \\implies \\text{Tích phân hội tụ và bằng } 1$$',
            note: 'Khi b lớn vô cùng thì 1/b tiến về 0. Kết quả hữu hạn nên kết luận Hội tụ.'
          }
        ],
        examTip: 'Với tích phân suy rộng, BẮT BUỘC phải viết ký hiệu lim (không được thay thẳng ∞ vào dấu ngoặc như số thường).'
      }
    ],
    traps: [
      'BẪY KINH ĐIỂN: Tính ∫_{-1}^{1} (1/x^2) dx bằng cách thay thẳng cận vào (-1/x) ra -2 là SAI HOÀN TOÀN! Vì x = 0 là điểm kỳ dị nằm giữa [-1, 1], tích phân này thực tế PHÂN KỲ (bằng +∞).',
      'Quên đổi cận khi dùng phương pháp đổi biến cho tích phân xác định.',
      'Quên cộng hằng số +C trong tích phân bất định.'
    ],
    casio: [
      'Kiểm tra mọi tích phân xác định: bấm phím ∫ (trên máy fx-580VN X và 570VN PLUS đều có sẵn) → nhập hàm và 2 cận → bấm = để đối chiếu kết quả tính tay.'
    ],
    quiz: [
      {
        q: 'Tích phân suy rộng $\\int_1^{+\\infty} \\dfrac{dx}{x^{3/2}}$ hội tụ hay phân kỳ?',
        options: ['Hội tụ (vì $\\alpha = 3/2 > 1$)', 'Phân kỳ (vì $\\alpha = 3/2 > 1$)', 'Hội tụ (vì $\\alpha < 1$)', 'Không xác định'],
        answer: 0,
        explain: 'Đây là tích phân suy rộng Loại 1 (cận +∞). Mốc chuẩn: hội tụ khi α > 1. Ở đây α = 3/2 = 1.5 > 1 nên Hội tụ.'
      },
      {
        q: 'Khi tính $\\int x \\ln x\\,dx$ bằng tích phân từng phần, ta nên đặt $u$ bằng gì?',
        options: ['$u = x$', '$u = \\ln x$', '$u = x \\ln x$', '$u = 1$'],
        answer: 1,
        explain: 'Theo thứ tự ưu tiên "Nhất Lô – Nhì Đa – Tam Lượng – Tứ Mũ", hàm Logarit (ln x) đứng số 1 nên đặt u = ln x, dv = x dx.'
      }
    ]
  }
];
