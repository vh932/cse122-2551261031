/**
 * Vạn Pháp Quy Tông — CSS Tu Tiên Lộ
 * Kho Bí Kíp Tu Luyện: Hệ Thần Thức (Selectors) & Hệ Pháp Quyết (Properties)
 */

window.CULTIVATION_REALMS = [
  {
    id: 'luyen-khi',
    name: 'Luyện Khí Kỳ',
    icon: '🌱',
    minQi: 0,
    desc: 'Bước đầu cảm ứng linh khí thiên địa, khai mở linh căn.'
  },
  {
    id: 'truc-co',
    name: 'Trúc Cơ Kỳ',
    icon: '🎋',
    minQi: 250,
    desc: 'Đặt nền móng vững chắc, thần thức bắt đầu ngưng tụ.'
  },
  {
    id: 'kim-dan',
    name: 'Kim Đan Kỳ',
    icon: '🟡',
    minQi: 600,
    desc: 'Kết thành Kim Đan bất hủ, pháp quyết xuất ra như rồng.'
  },
  {
    id: 'nguyen-anh',
    name: 'Nguyên Anh Kỳ',
    icon: '👶',
    minQi: 1000,
    desc: 'Đan phá anh thành, thần thức bao phủ vạn dặm.'
  },
  {
    id: 'hoa-than',
    name: 'Hóa Thần Kỳ',
    icon: '🔮',
    minQi: 1450,
    desc: 'Ý niệm thông thiên, điều khiển quy luật không gian.'
  },
  {
    id: 'dai-thua',
    name: 'Đại Thừa Kỳ',
    icon: '⚡',
    minQi: 1900,
    desc: 'Vạn pháp dung hợp, nhất niệm thành trận.'
  },
  {
    id: 'do-kiep',
    name: 'Độ Kiếp Kỳ',
    icon: '🌩️',
    minQi: 2300,
    desc: 'Nghịch thiên cải mệnh, vượt qua cửu trọng thiên kiếp.'
  },
  {
    id: 'chan-tien',
    name: 'Chân Tiên Cảnh',
    icon: '👑',
    minQi: 2600,
    desc: 'Vạn Pháp Quy Tông! Đã đạt tới đỉnh cao CSS Tu Tiên Lộ.'
  }
];

window.CSS_LESSONS = {
  selector: [
    {
      id: 'sel-1',
      chapter: 'Chương 1',
      title: 'Linh Căn Sơ Khai — Element Selector',
      reward: 100,
      lore: 'Vạn vật trong Linh Vực đều có bản danh (tên thẻ HTML). Dùng tên thẻ trực tiếp là tầng Thần Thức cơ bản nhất để thu thập Linh Thảo.',
      objective: 'Chọn tất cả các thẻ <code>&lt;linh-thao&gt;</code> trong trận pháp.',
      hint: 'Hãy gõ trực tiếp tên thẻ: <code>linh-thao</code>',
      starterCode: '',
      placeholder: 'Ví dụ: linh-thao',
      html: `<div class="linh-vien">
  <linh-thao data-target="true">🌿 Huyết Liên</linh-thao>
  <da-cuoi>🪨 Đá Cuội</da-cuoi>
  <linh-thao data-target="true">🌿 Tử Chi</linh-thao>
</div>`,
      solution: 'linh-thao'
    },
    {
      id: 'sel-2',
      chapter: 'Chương 2',
      title: 'Phân Biệt Tông Môn — Class Selector',
      reward: 120,
      lore: 'Trong quảng trường tông môn có cả Đệ Tử Nội Môn lẫn Tạp Dịch. Dấu chấm (<code>.</code>) giúp Thần Thức khóa chính xác theo môn phái (class).',
      objective: 'Chọn tất cả phần tử có class <code>noi-mon</code>.',
      hint: 'Class selector bắt đầu bằng dấu chấm: <code>.noi-mon</code>',
      starterCode: '',
      placeholder: 'Ví dụ: .noi-mon',
      html: `<div class="quang-truong">
  <tu-si class="noi-mon" data-target="true">🥋 Nội Môn</tu-si>
  <tu-si class="tap-dich">🧹 Tạp Dịch</tu-si>
  <tu-si class="noi-mon" data-target="true">🥋 Nội Môn</tu-si>
</div>`,
      solution: '.noi-mon'
    },
    {
      id: 'sel-3',
      chapter: 'Chương 3',
      title: 'Ấn Ký Độc Nhất — ID Selector',
      reward: 120,
      lore: 'Mỗi tông môn chỉ có một Chưởng Môn mang lệnh bài <code>id</code> duy nhất. Dùng dấu thăng (<code>#</code>) để triệu hồi đích danh.',
      objective: 'Chọn phần tử có <code>id="chuong-mon"</code>.',
      hint: 'ID selector bắt đầu bằng dấu <code>#</code>: <code>#chuong-mon</code>',
      starterCode: '',
      placeholder: 'Ví dụ: #chuong-mon',
      html: `<div class="dai-dien">
  <tu-si class="truong-lao">👴 Trưởng Lão</tu-si>
  <tu-si id="chuong-mon" data-target="true">👑 Chưởng Môn</tu-si>
  <tu-si class="ho-phap">🛡️ Hộ Pháp</tu-si>
</div>`,
      solution: '#chuong-mon'
    },
    {
      id: 'sel-4',
      chapter: 'Chương 4',
      title: 'Hợp Nhất Tam Tài — Group Selector',
      reward: 140,
      lore: 'Khi luyện đan cần thu thập đồng thời cả Linh Thảo lẫn Đan Dược. Dấu phẩy (<code>,</code>) cho phép Thần Thức phân thân khóa nhiều loại cùng lúc.',
      objective: 'Chọn cả <code>&lt;linh-thao&gt;</code> và <code>&lt;dan-duoc&gt;</code>.',
      hint: 'Ngăn cách các selector bằng dấu phẩy: <code>linh-thao, dan-duoc</code>',
      starterCode: '',
      placeholder: 'linh-thao, dan-duoc',
      html: `<div class="tu-bao-cac">
  <linh-thao data-target="true">🌿 Cửu Diệp</linh-thao>
  <phe-lieu>🪵 Gỗ Mục</phe-lieu>
  <dan-duoc data-target="true">💊 Trúc Cơ Đan</dan-duoc>
</div>`,
      solution: 'linh-thao, dan-duoc'
    },
    {
      id: 'sel-5',
      chapter: 'Chương 5',
      title: 'Truy Tung Huyết Mạch — Descendant Combinator',
      reward: 150,
      lore: 'Kho báu nằm sâu trong Động Phủ. Dùng khoảng trắng giữa hai selector để tìm hậu duệ nằm bên trong một vùng chứa.',
      objective: 'Chỉ chọn các <code>&lt;linh-thach&gt;</code> nằm bên trong <code>.dong-phu</code>.',
      hint: 'Viết selector cha rồi khoảng trắng rồi con cháu: <code>.dong-phu linh-thach</code>',
      starterCode: '',
      placeholder: '.dong-phu linh-thach',
      html: `<div class="ngoai-vien">
  <linh-thach>💎 Đá Thô</linh-thach>
  <div class="dong-phu">
    <linh-thach data-target="true">💎 Cực Phẩm</linh-thach>
    <div class="mat-that">
      <linh-thach data-target="true">💎 Tiên Tinh</linh-thach>
    </div>
  </div>
</div>`,
      solution: '.dong-phu linh-thach'
    },
    {
      id: 'sel-6',
      chapter: 'Chương 6',
      title: 'Trực Hệ Truyền Thừa — Child Combinator (>)',
      reward: 160,
      lore: 'Đệ tử chân truyền phải là con trực tiếp của Sư Tôn, không tính đồ tôn đời sau. Toán tử <code>&gt;</code> chỉ chọn phần tử con cấp 1.',
      objective: 'Chọn các <code>.de-tu</code> là con trực tiếp của <code>.su-ton</code>.',
      hint: 'Dùng toán tử con trực tiếp: <code>.su-ton > .de-tu</code>',
      starterCode: '',
      placeholder: '.su-ton > .de-tu',
      html: `<div class="su-ton">
  <tu-si class="de-tu" data-target="true">⚔️ Chân Truyền</tu-si>
  <div class="nhanh-phu">
    <tu-si class="de-tu">🗡️ Đồ Tôn</tu-si>
  </div>
  <tu-si class="de-tu" data-target="true">⚔️ Chân Truyền</tu-si>
</div>`,
      solution: '.su-ton > .de-tu'
    },
    {
      id: 'sel-7',
      chapter: 'Chương 7',
      title: 'Tương Sinh Liền Kề — Adjacent Sibling (+)',
      reward: 170,
      lore: 'Trong ngũ hành trận, linh thạch đặt ngay sát sau Đan Lô sẽ hấp thụ hỏa khí tinh thuần nhất. Dùng dấu <code>+</code> để chọn huynh đệ liền kề phía sau.',
      objective: 'Chọn <code>&lt;linh-thach&gt;</code> đứng ngay sau <code>.dan-lo</code>.',
      hint: 'Dùng toán tử anh em liền kề: <code>.dan-lo + linh-thach</code>',
      starterCode: '',
      placeholder: '.dan-lo + linh-thach',
      html: `<div class="luyen-dan-phong">
  <linh-thach>💎 Phàm Phẩm</linh-thach>
  <div class="dan-lo">🔥 Đan Lô</div>
  <linh-thach data-target="true">💎 Hỏa Linh Thạch</linh-thach>
  <linh-thach>💎 Phàm Phẩm</linh-thach>
</div>`,
      solution: '.dan-lo + linh-thach'
    },
    {
      id: 'sel-8',
      chapter: 'Chương 8',
      title: 'Linh Khí Phẩm Giai — Attribute Selector',
      reward: 180,
      lore: 'Pháp bảo được khắc thuộc tính <code>pham-chat</code>. Dùng ngoặc vuông <code>[...]</code> để giám định chính xác phẩm giai.',
      objective: 'Chọn các pháp bảo có thuộc tính <code>pham-chat="tien-pham"</code>.',
      hint: 'Cú pháp attribute selector: <code>[pham-chat="tien-pham"]</code>',
      starterCode: '',
      placeholder: '[pham-chat="tien-pham"]',
      html: `<div class="tang-bao-cac">
  <phap-bao pham-chat="pham-pham">🗡️ Thiết Kiếm</phap-bao>
  <phap-bao pham-chat="tien-pham" data-target="true">✨ Tru Tiên Kiếm</phap-bao>
  <phap-bao pham-chat="tien-pham" data-target="true">✨ Hỗn Độn Chung</phap-bao>
</div>`,
      solution: '[pham-chat="tien-pham"]'
    },
    {
      id: 'sel-9',
      chapter: 'Chương 9',
      title: 'Thứ Tự Tọa Vị — Pseudo-class (:nth-child)',
      reward: 190,
      lore: 'Trên bồ đoàn tĩnh tọa, vị trí thứ hai luôn là nơi linh khí tụ hội mạnh nhất. Dùng lớp giả <code>:nth-child(n)</code> để điểm huyệt theo thứ tự.',
      objective: 'Chọn <code>&lt;bo-doan&gt;</code> ở vị trí thứ 2 trong <code>.tinh-that</code>.',
      hint: 'Kết hợp thẻ và pseudo-class: <code>bo-doan:nth-child(2)</code>',
      starterCode: '',
      placeholder: 'bo-doan:nth-child(2)',
      html: `<div class="tinh-that">
  <bo-doan>🪷 Tọa Vị 1</bo-doan>
  <bo-doan data-target="true">🪷 Tọa Vị 2</bo-doan>
  <bo-doan>🪷 Tọa Vị 3</bo-doan>
</div>`,
      solution: 'bo-doan:nth-child(2)'
    },
    {
      id: 'sel-10',
      chapter: 'Chương 10',
      title: 'Trừ Tà Giữ Đạo — Negation (:not)',
      reward: 220,
      lore: 'Trong tông môn xuất hiện Tâm Ma trà trộn! Dùng thần thông <code>:not(...)</code> để chọn tất cả <code>&lt;tu-si&gt;</code> ngoại trừ kẻ mang ấn <code>.tam-ma</code>.',
      objective: 'Chọn mọi <code>&lt;tu-si&gt;</code> không có class <code>tam-ma</code>.',
      hint: 'Sử dụng pseudo-class phủ định: <code>tu-si:not(.tam-ma)</code>',
      starterCode: '',
      placeholder: 'tu-si:not(.tam-ma)',
      html: `<div class="ho-tong-doi">
  <tu-si data-target="true">🧘 Thanh Vân</tu-si>
  <tu-si class="tam-ma">😈 Tâm Ma</tu-si>
  <tu-si data-target="true">🧘 Bạch Hạc</tu-si>
</div>`,
      solution: 'tu-si:not(.tam-ma)'
    }
  ],

  property: [
    {
      id: 'prop-1',
      chapter: 'Chương 1',
      title: 'Sắc Thái Linh Khí — Color & Background',
      reward: 100,
      lore: 'Pháp quyết đầu tiên là điều khiển sắc thái của Linh Ngọc. Dùng <code>color</code> cho văn tự và <code>background-color</code> cho nền ngọc.',
      objective: 'Đặt <code>color: #fde68a;</code> và <code>background-color: #064e3b;</code> cho <code>.linh-ngoc</code>.',
      hint: 'Viết hai dòng thuộc tính:<br><code>color: #fde68a;</code><br><code>background-color: #064e3b;</code>',
      targetSelector: '.linh-ngoc',
      codePrefix: '.linh-ngoc {',
      codeSuffix: '}',
      starterCode: 'color: ;\nbackground-color: ;',
      html: `<div class="linh-ngoc">💠 Thái Cổ Linh Ngọc</div>`,
      baseCss: `.linh-ngoc { padding: 14px 20px; border-radius: 10px; font-weight: 700; text-align: center; border: 1px solid rgba(45,212,191,0.35); }`,
      checks: [
        { prop: 'color', expected: 'rgb(253, 230, 138)', label: 'color phải là #fde68a' },
        { prop: 'backgroundColor', expected: 'rgb(6, 78, 59)', label: 'background-color phải là #064e3b' }
      ],
      solution: 'color: #fde68a;\nbackground-color: #064e3b;'
    },
    {
      id: 'prop-2',
      chapter: 'Chương 2',
      title: 'Khoảng Không Tĩnh Tâm — Padding & Margin',
      reward: 120,
      lore: 'Đạo trường chật hẹp khiến linh khí xung đột. <code>padding</code> mở rộng nội tâm bên trong, còn <code>margin</code> giữ khoảng cách với ngoại cảnh.',
      objective: 'Đặt <code>padding: 20px;</code> và <code>margin: 16px;</code> cho <code>.dao-truong</code>.',
      hint: '<code>padding: 20px;</code><br><code>margin: 16px;</code>',
      targetSelector: '.dao-truong',
      codePrefix: '.dao-truong {',
      codeSuffix: '}',
      starterCode: 'padding: 4px;\nmargin: 0px;',
      html: `<div class="khung-vien"><div class="dao-truong">⛩️ Tĩnh Tâm Đạo Trường</div></div>`,
      baseCss: `.khung-vien { border: 1px dashed rgba(251,191,36,0.4); border-radius: 10px; }
.dao-truong { background: rgba(20,184,166,0.2); border: 1px solid #2dd4bf; border-radius: 8px; text-align: center; font-weight: 600; color: #f0fdfa; }`,
      checks: [
        { prop: 'paddingTop', expected: '20px', label: 'padding phải là 20px' },
        { prop: 'marginTop', expected: '16px', label: 'margin phải là 16px' }
      ],
      solution: 'padding: 20px;\nmargin: 16px;'
    },
    {
      id: 'prop-3',
      chapter: 'Chương 3',
      title: 'Kết Giới Hộ Thân — Border & Radius',
      reward: 130,
      lore: 'Dựng kết giới hình tròn hoặc bo góc để hóa giải tà khí. Dùng <code>border</code> tạo màn chắn và <code>border-radius</code> làm tròn linh châu.',
      objective: 'Đặt <code>border: 3px solid #fbbf24;</code> và <code>border-radius: 999px;</code> cho <code>.linh-chau</code>.',
      hint: '<code>border: 3px solid #fbbf24;</code><br><code>border-radius: 999px;</code>',
      targetSelector: '.linh-chau',
      codePrefix: '.linh-chau {',
      codeSuffix: '}',
      starterCode: 'border: 1px solid #475569;\nborder-radius: 4px;',
      html: `<div class="linh-chau">🔮 Tụ Linh Châu</div>`,
      baseCss: `.linh-chau { width: 150px; height: 150px; margin: 0 auto; display: grid; place-items: center; background: radial-gradient(circle, rgba(251,191,36,0.25), rgba(15,23,42,0.9)); color: #fef3c7; font-weight: 700; }`,
      checks: [
        { prop: 'borderTopWidth', expected: '3px', label: 'Độ dày border phải là 3px' },
        { prop: 'borderTopColor', expected: 'rgb(251, 191, 36)', label: 'Màu border phải là #fbbf24' },
        { prop: 'borderTopLeftRadius', expected: '999px', label: 'border-radius phải là 999px' }
      ],
      solution: 'border: 3px solid #fbbf24;\nborder-radius: 999px;'
    },
    {
      id: 'prop-4',
      chapter: 'Chương 4',
      title: 'Tụ Linh Trận: Trục Hoành — Flexbox Justify',
      reward: 150,
      lore: 'Ba viên linh thạch đang dồn về một góc. Khai mở <code>display: flex;</code> và dùng <code>justify-content</code> để dàn đều chúng theo chiều ngang.',
      objective: 'Đặt <code>display: flex;</code> và <code>justify-content: space-between;</code> cho <code>.tran-phap</code>.',
      hint: '<code>display: flex;</code><br><code>justify-content: space-between;</code>',
      targetSelector: '.tran-phap',
      codePrefix: '.tran-phap {',
      codeSuffix: '}',
      starterCode: 'display: flex;\njustify-content: flex-start;',
      html: `<div class="tran-phap">
  <span class="vien">💎</span>
  <span class="vien">💎</span>
  <span class="vien">💎</span>
</div>`,
      baseCss: `.tran-phap { width: 100%; padding: 14px; border: 1px dashed rgba(45,212,191,0.45); border-radius: 10px; background: rgba(15,23,42,0.65); }
.vien { padding: 10px 14px; border-radius: 8px; background: rgba(20,184,166,0.2); border: 1px solid #2dd4bf; font-size: 1.2rem; }`,
      checks: [
        { prop: 'display', expected: 'flex', label: 'display phải là flex' },
        { prop: 'justifyContent', expected: 'space-between', label: 'justify-content phải là space-between' }
      ],
      solution: 'display: flex;\njustify-content: space-between;'
    },
    {
      id: 'prop-5',
      chapter: 'Chương 5',
      title: 'Tụ Linh Trận: Trục Tung — Flexbox Align',
      reward: 150,
      lore: 'Để các đệ tử tọa thiền chính giữa đại điện theo cả hai chiều ngang dọc, cần kết hợp <code>justify-content: center;</code> và <code>align-items: center;</code>.',
      objective: 'Đưa đệ tử vào chính giữa <code>.dai-dien</code> bằng <code>display: flex;</code>, <code>justify-content: center;</code> và <code>align-items: center;</code>.',
      hint: '<code>display: flex;</code><br><code>justify-content: center;</code><br><code>align-items: center;</code>',
      targetSelector: '.dai-dien',
      codePrefix: '.dai-dien {',
      codeSuffix: '}',
      starterCode: 'display: flex;\njustify-content: flex-start;\nalign-items: flex-start;',
      html: `<div class="dai-dien"><span class="de-tu">🧘 Đệ Tử</span></div>`,
      baseCss: `.dai-dien { width: 100%; height: 150px; border: 1px solid rgba(251,191,36,0.35); border-radius: 12px; background: rgba(15,23,42,0.7); }
.de-tu { padding: 10px 16px; border-radius: 8px; background: rgba(251,191,36,0.18); border: 1px solid #fbbf24; color: #fef3c7; font-weight: 600; }`,
      checks: [
        { prop: 'display', expected: 'flex', label: 'display phải là flex' },
        { prop: 'justifyContent', expected: 'center', label: 'justify-content phải là center' },
        { prop: 'alignItems', expected: 'center', label: 'align-items phải là center' }
      ],
      solution: 'display: flex;\njustify-content: center;\nalign-items: center;'
    },
    {
      id: 'prop-6',
      chapter: 'Chương 6',
      title: 'Đảo Ngược Càn Khôn — Flex Direction',
      reward: 160,
      lore: 'Trận pháp bị nghịch chuyển! Dùng <code>flex-direction: column-reverse;</code> để xếp chồng các tầng tháp từ dưới lên trên theo thứ tự đảo ngược.',
      objective: 'Đặt <code>flex-direction: column-reverse;</code> và <code>gap: 10px;</code> cho <code>.thap-linh</code>.',
      hint: '<code>flex-direction: column-reverse;</code><br><code>gap: 10px;</code>',
      targetSelector: '.thap-linh',
      codePrefix: '.thap-linh {',
      codeSuffix: '}',
      starterCode: 'display: flex;\nflex-direction: row;\ngap: 4px;',
      html: `<div class="thap-linh">
  <span class="tang">🏯 Tầng 1 (Đáy)</span>
  <span class="tang">🏯 Tầng 2 (Đỉnh)</span>
</div>`,
      baseCss: `.thap-linh { display: flex; padding: 12px; border: 1px dashed rgba(45,212,191,0.4); border-radius: 10px; }
.tang { padding: 8px 14px; border-radius: 6px; background: rgba(45,212,191,0.16); border: 1px solid #2dd4bf; text-align: center; color: #f0fdfa; font-weight: 600; }`,
      checks: [
        { prop: 'flexDirection', expected: 'column-reverse', label: 'flex-direction phải là column-reverse' },
        { prop: 'rowGap', expected: '10px', label: 'gap phải là 10px' }
      ],
      solution: 'display: flex;\nflex-direction: column-reverse;\ngap: 10px;'
    },
    {
      id: 'prop-7',
      chapter: 'Chương 7',
      title: 'Bát Quái Lưới Trận — CSS Grid',
      reward: 180,
      lore: 'Khi bày binh bố trận theo hàng cột quy củ, <code>display: grid;</code> là tuyệt kỹ tối thượng.',
      objective: 'Chia <code>.luoi-tran</code> thành 2 cột bằng nhau với <code>display: grid;</code>, <code>grid-template-columns: 1fr 1fr;</code> và <code>gap: 12px;</code>.',
      hint: '<code>display: grid;</code><br><code>grid-template-columns: 1fr 1fr;</code><br><code>gap: 12px;</code>',
      targetSelector: '.luoi-tran',
      codePrefix: '.luoi-tran {',
      codeSuffix: '}',
      starterCode: 'display: block;\ngap: 0px;',
      html: `<div class="luoi-tran">
  <span class="o-tran">☯️ Càn</span>
  <span class="o-tran">☯️ Khôn</span>
  <span class="o-tran">☯️ Ly</span>
  <span class="o-tran">☯️ Khảm</span>
</div>`,
      baseCss: `.luoi-tran { width: 100%; }
.o-tran { padding: 10px; text-align: center; border-radius: 8px; background: rgba(251,191,36,0.14); border: 1px solid rgba(251,191,36,0.45); color: #fef3c7; font-weight: 600; }`,
      checks: [
        { prop: 'display', expected: 'grid', label: 'display phải là grid' },
        { prop: 'columnGap', expected: '12px', label: 'gap phải là 12px' },
        {
          custom: (el, cs) => {
            const cols = cs.gridTemplateColumns.trim().split(/\s+/);
            return cols.length === 2;
          },
          label: 'grid-template-columns phải chia đúng 2 cột (ví dụ: 1fr 1fr)'
        }
      ],
      solution: 'display: grid;\ngrid-template-columns: 1fr 1fr;\ngap: 12px;'
    },
    {
      id: 'prop-8',
      chapter: 'Chương 8',
      title: 'Linh Quang Chiếu Rọi — Box Shadow & Opacity',
      reward: 180,
      lore: 'Thần binh xuất thế tất tỏa hào quang. Dùng <code>box-shadow</code> tạo vầng sáng và <code>opacity</code> điều chỉnh độ hiển hiện.',
      objective: 'Đặt <code>box-shadow: 0 0 24px #2dd4bf;</code> và <code>opacity: 1;</code> cho <code>.than-binh</code>.',
      hint: '<code>box-shadow: 0 0 24px #2dd4bf;</code><br><code>opacity: 1;</code>',
      targetSelector: '.than-binh',
      codePrefix: '.than-binh {',
      codeSuffix: '}',
      starterCode: 'box-shadow: none;\nopacity: 0.35;',
      html: `<div class="than-binh">⚔️ Thanh Long Yển Nguyệt Đao</div>`,
      baseCss: `.than-binh { padding: 16px 20px; border-radius: 10px; background: #0f172a; border: 1px solid #2dd4bf; color: #5eead4; text-align: center; font-weight: 700; transition: all 0.3s ease; }`,
      checks: [
        { prop: 'opacity', expected: '1', label: 'opacity phải là 1' },
        {
          custom: (el, cs) => cs.boxShadow !== 'none' && cs.boxShadow.includes('24px'),
          label: 'box-shadow cần có độ mờ 24px (ví dụ: 0 0 24px #2dd4bf)'
        }
      ],
      solution: 'box-shadow: 0 0 24px #2dd4bf;\nopacity: 1;'
    },
    {
      id: 'prop-9',
      chapter: 'Chương 9',
      title: 'Ngự Kiếm Phi Hành — CSS Transform',
      reward: 200,
      lore: 'Dùng thuộc tính <code>transform</code> để phi kiếm bay lên không trung và phóng đại uy lực.',
      objective: 'Đặt <code>transform: translateY(-12px) scale(1.1);</code> cho <code>.phi-kiem</code>.',
      hint: '<code>transform: translateY(-12px) scale(1.1);</code>',
      targetSelector: '.phi-kiem',
      codePrefix: '.phi-kiem {',
      codeSuffix: '}',
      starterCode: 'transform: none;',
      html: `<div class="khong-trung"><div class="phi-kiem">🗡️ Ngự Kiếm</div></div>`,
      baseCss: `.khong-trung { height: 130px; display: grid; place-items: center; }
.phi-kiem { padding: 12px 22px; border-radius: 999px; background: linear-gradient(135deg, #0d9488, #0f766e); border: 1px solid #5eead4; color: #fff; font-weight: 700; transition: transform 0.3s ease; }`,
      checks: [
        {
          custom: (el, cs) => cs.transform !== 'none' && cs.transform.startsWith('matrix('),
          label: 'transform phải dịch chuyển và phóng to (translateY(-12px) scale(1.1))'
        },
        {
          custom: (el, cs) => {
            const m = cs.transform.match(/matrix\(([^)]+)\)/);
            if (!m) return false;
            const vals = m[1].split(',').map((n) => parseFloat(n.trim()));
            // vals[0] is scaleX (~1.1), vals[5] is translateY (~-12)
            return Math.abs(vals[0] - 1.1) < 0.05 && Math.abs(vals[5] - -12) < 1;
          },
          label: 'Cần đúng translateY(-12px) và scale(1.1)'
        }
      ],
      solution: 'transform: translateY(-12px) scale(1.1);'
    },
    {
      id: 'prop-10',
      chapter: 'Chương 10',
      title: 'Vạn Pháp Quy Tông — Tổng Hợp Trận Pháp',
      reward: 250,
      lore: 'Thử thách cuối cùng của Hệ Pháp Quyết! Hãy dung hợp Flexbox, khoảng cách và bo góc để hoàn thành Đại Trận Quy Tông.',
      objective: 'Cho <code>.dai-tran</code>: <code>display: flex;</code>, <code>justify-content: space-around;</code>, <code>align-items: center;</code> và <code>border-radius: 16px;</code>.',
      hint: '<code>display: flex;</code><br><code>justify-content: space-around;</code><br><code>align-items: center;</code><br><code>border-radius: 16px;</code>',
      targetSelector: '.dai-tran',
      codePrefix: '.dai-tran {',
      codeSuffix: '}',
      starterCode: 'display: block;\nborder-radius: 0px;',
      html: `<div class="dai-tran">
  <span class="tru">🔥 Hỏa</span>
  <span class="tru">💧 Thủy</span>
  <span class="tru">⚡ Lôi</span>
</div>`,
      baseCss: `.dai-tran { width: 100%; height: 130px; border: 2px solid #fbbf24; background: radial-gradient(circle, rgba(20,184,166,0.18), rgba(8,13,20,0.95)); }
.tru { padding: 10px 14px; border-radius: 8px; background: rgba(15,23,42,0.85); border: 1px solid #2dd4bf; color: #fef3c7; font-weight: 700; }`,
      checks: [
        { prop: 'display', expected: 'flex', label: 'display phải là flex' },
        { prop: 'justifyContent', expected: 'space-around', label: 'justify-content phải là space-around' },
        { prop: 'alignItems', expected: 'center', label: 'align-items phải là center' },
        { prop: 'borderTopLeftRadius', expected: '16px', label: 'border-radius phải là 16px' }
      ],
      solution: 'display: flex;\njustify-content: space-around;\nalign-items: center;\nborder-radius: 16px;'
    }
  ]
};
