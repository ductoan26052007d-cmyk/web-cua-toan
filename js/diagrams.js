/**
 * GDH Studio — 7 Interactive Pedagogy Diagram Labs ("Phòng Sơ đồ Trực quan")
 * 1. elements     — 6 Thành tố HĐGD & 5 Đặc điểm HĐSP
 * 2. properties   — 4 Tính chất, 3 Chức năng & 5 Nền giáo dục lịch sử
 * 3. school       — Hệ thống GD Quốc dân (2019 vs 2025) & Sơ đồ tổ chức trường PT
 * 4. collective   — 3 Giai đoạn Tập thể HS & 6 Bước kế hoạch chủ nhiệm
 * 5. hdtn         — Biểu đồ Tỷ trọng HĐTN-HN (105 tiết), Loại hình & Phương thức
 * 6. talent       — Tháp Cấu trúc của "Tài" & 4 Yếu tố phát triển nhân cách
 * 7. competencies — Ma trận 5-3-7 CT 2018 & Quy trình 5 bước xử lí tình huống
 */
(function () {
  "use strict";

  const dState = {
    activeTab: "hdtn",
    elemSel: "subject",
    propEra: 0,
    lawVer: "2019",
    orgSel: "principal",
    colStage: 2,
    planStep: 0,
    hdtnLevel: "thpt",
    talentLvl: 3,
    caseStep: 0,
    compSel: "q-0"
  };

  const TABS = [
    { id: "elements", label: "Thành tố HĐGD", ico: "layers" },
    { id: "properties", label: "Tính chất & 5 nền GD", ico: "clock" },
    { id: "school", label: "Hệ thống & Tổ chức", ico: "sitemap" },
    { id: "collective", label: "Tập thể & GVCN", ico: "users" },
    { id: "hdtn", label: "Tỷ trọng HĐTN-HN", ico: "barChart" },
    { id: "talent", label: "Cấu trúc Tài & NC", ico: "target" },
    { id: "competencies", label: "5–3–7 & 5 Bước TH", ico: "clipboard" }
  ];

  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function gamify() { return window.GDH_GAMIFICATION; }
  function ref() { return (window.GDH_DATA && window.GDH_DATA.reference) || {}; }

  // =========================================================================
  // DIAGRAM 1: ELEMENTS & TWO-SIDED STRUCTURE
  // =========================================================================
  const ELEMENTS = [
    { id: "subject", badge: "Chủ thể (Mặt 1)", title: "Nhà giáo dục (Giáo viên)", role: "Giữ vai trò CHỦ ĐẠO: định hướng, tổ chức, hướng dẫn, kiểm tra – điều chỉnh quá trình phát triển nhân cách.", trap: "Trong HĐSP, công cụ quan trọng nhất của GV chính là NHÂN CÁCH CỦA CHÍNH MÌNH." },
    { id: "object", badge: "Đối tượng & Chủ thể (Mặt 2)", title: "Người được giáo dục (Học sinh)", role: "Vừa là ĐỐI TƯỢNG chịu tác động, vừa là CHỦ THỂ tự giác, tích cực, chủ động tự cải biến và tự hoàn thiện.", trap: "Bẫy câu 34 bộ 51 câu: KHÔNG phải giáo viên, mà HỌC SINH mới vừa là đối tượng vừa là chủ thể!" },
    { id: "purpose", badge: "Định hướng", title: "Mục đích, mục tiêu giáo dục", role: "Mô hình nhân cách đáp ứng yêu cầu XH; định hướng toàn bộ hoạt động và là thước đo đánh giá kết quả.", trap: "Tính giai cấp của giáo dục thể hiện tập trung nhất ở MỤC ĐÍCH giáo dục." },
    { id: "content", badge: "Cái được truyền thụ", title: "Nội dung giáo dục", role: "Hệ thống tri thức khoa học, kỹ năng – kỹ xảo, kinh nghiệm sáng tạo và chuẩn mực thái độ.", trap: "Phản ánh tập trung tính giáo dục là hệ thống chuẩn mực, thái độ." },
    { id: "method", badge: "Cầu nối thao tác", title: "Hình thức, Phương pháp & Phương tiện", role: "Con đường, cách thức và công cụ giúp GV và HS tác động qua lại trực tiếp để đạt mục tiêu.", trap: "Câu 113 PDF 153: GV và HS trực tiếp tương tác thông qua phương pháp, phương tiện GD." },
    { id: "result", badge: "Đầu ra & Phản hồi", title: "Kết quả giáo dục", role: "Phản ánh tập trung ở sự hình thành và phát triển một bước các phẩm chất, năng lực nhân cách học sinh.", trap: "“Tiêu chí giáo dục” KHÔNG phải là một thành tố của hoạt động giáo dục!" }
  ];

  function renderElements(box) {
    const sel = ELEMENTS.find((x) => x.id === dState.elemSel) || ELEMENTS[0];
    box.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;">Cấu trúc 6 Thành tố &amp; Tính hai mặt của Hoạt động Giáo dục</h3>
            <p class="muted-sm" style="margin:3px 0 0;">Nhấn từng thành tố để xem vai trò biện chứng và bẫy đề thi hay gặp.</p>
          </div>
          <span class="tag accent">Môi trường trong (NT, GĐ) + ngoài (XH)</span>
        </div>
        <div class="diag-node-grid">
          ${ELEMENTS.map((el) => `
            <button class="diag-node-btn ${el.id === sel.id ? "active" : ""}" data-el-id="${el.id}">
              <span class="diag-node-badge">${el.badge}</span>
              <strong style="font-size:0.95rem;">${el.title}</strong>
            </button>
          `).join("")}
        </div>
        <div class="diag-detail-panel">
          <div class="tag accent" style="margin-bottom:8px;">${sel.badge}</div>
          <h4 style="font-size:1.1rem;margin:0 0 8px;">${sel.title}</h4>
          <p style="margin:0 0 10px;line-height:1.6;"><strong>Vai trò:</strong> ${sel.role}</p>
          <div class="callout callout-warn" style="margin:0;padding:10px 14px;"><strong>Bẫy đề thi:</strong> ${sel.trap}</div>
        </div>
        <div class="muted-sm" style="margin-top:12px;font-size:0.82rem;">
          <strong>Quy luật liên hệ biện chứng:</strong> Khi <em>một</em> thành tố thay đổi (vd: chuyển mục tiêu sang phát triển năng lực CT 2018), toàn bộ nội dung, phương pháp và kiểm tra đánh giá đều phải đổi mới đồng bộ.
        </div>
      </div>
    `;
    box.querySelectorAll("[data-el-id]").forEach((b) => b.addEventListener("click", () => {
      dState.elemSel = b.dataset.elId;
      renderElements(box);
    }));
  }

  // =========================================================================
  // DIAGRAM 2: 4 PROPERTIES & 5 HISTORICAL EDUCATION SYSTEMS
  // =========================================================================
  const ERAS = [
    { name: "1. Công xã nguyên thủy", feature: "Tự phát, hòa lẫn trong lao động săn bắt – hái lượm.", school: "Chưa có trường lớp, thầy cô chuyên nghiệp.", goal: "Truyền kinh nghiệm sinh tồn cho thế hệ sau." },
    { name: "2. Chiếm hữu nô lệ", feature: "Phân hóa giai cấp rõ rệt; tách lao động trí óc & chân tay.", school: "Xuất hiện trường học đầu tiên chỉ dành cho con chủ nô.", goal: "Đào tạo tầng lớp thống trị và quản lý nhà nước." },
    { name: "3. Phong kiến", feature: "Gắn với tôn giáo/Nho học, thi cử khoa cử hà khắc.", school: "Trường tư thục, Quốc Tử Giám, nhà thờ.", goal: "Đào tạo quan lại phục vụ chế độ phong kiến." },
    { name: "4. Tư bản chủ nghĩa", feature: "Phát triển mạnh khoa học kỹ thuật, mở rộng phổ cập.", school: "Hệ thống trường phổ thông, dạy nghề, đại học quy mô lớn.", goal: "Cung ứng nhân lực cho sản xuất công nghiệp & lợi ích tư sản." },
    { name: "5. Xã hội chủ nghĩa", feature: "Dân chủ, nhân đạo sâu sắc; phát triển toàn diện, công bằng.", school: "“Của dân, do dân, vì dân” — học tập suốt đời.", goal: "Nâng cao dân trí – Đào tạo nhân lực – Bồi dưỡng nhân tài." }
  ];

  function renderProperties(box) {
    const era = ERAS[dState.propEra] || ERAS[0];
    box.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <h3 style="margin:0 0 12px;">4 Tính chất &amp; 3 Chức năng Xã hội của Giáo dục</h3>
        <div class="grid-2" style="gap:12px;">
          <div class="concept-plaque">
            <div class="concept-plaque-title">4 Tính chất cơ bản</div>
            <ul style="margin:6px 0 0;padding-left:18px;font-size:0.88rem;line-height:1.6;">
              <li><strong>Phổ biến &amp; vĩnh hằng:</strong> Mọi thời đại, mọi chế độ.</li>
              <li><strong>Nhân văn:</strong> Hướng cái hay, đẹp, tốt; vì con người.</li>
              <li><strong>Xã hội – lịch sử:</strong> Biến đổi, cải cách theo KT–XH.</li>
              <li><strong>Giai cấp:</strong> Lợi ích cầm quyền (tập trung ở <em>Mục đích GD</em>).</li>
            </ul>
          </div>
          <div class="concept-plaque">
            <div class="concept-plaque-title">3 Chức năng xã hội</div>
            <ul style="margin:6px 0 0;padding-left:18px;font-size:0.88rem;line-height:1.6;">
              <li><strong>Kinh tế – sản xuất:</strong> Nhân lực, tái sản xuất sức lao động.</li>
              <li><strong>Chính trị – tư tưởng:</strong> Mác–Lênin, TT Hồ Chí Minh, đường lối.</li>
              <li><strong>Văn hóa – xã hội:</strong> Dân trí, Bình dân học vụ, bảo tồn văn hóa.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">Dòng thời gian 5 Nền Giáo dục Lịch sử</h3>
          <span class="tag accent">Minh chứng Tính Xã hội – Lịch sử</span>
        </div>
        <div class="gdh-timeline">
          ${ERAS.map((e, i) => `
            <button class="gdh-tl-step ${i === dState.propEra ? "active" : ""}" data-era="${i}">
              <div style="font-size:0.78rem;font-weight:800;margin-bottom:4px;">${e.name}</div>
              <div class="muted-sm" style="font-size:0.74rem;line-height:1.4;">${e.feature.slice(0, 48)}…</div>
            </button>
          `).join("")}
        </div>
        <div class="diag-detail-panel">
          <h4 style="margin:0 0 8px;">${era.name}</h4>
          <p style="margin:4px 0;"><strong>Đặc điểm:</strong> ${era.feature}</p>
          <p style="margin:4px 0;"><strong>Hình thức trường lớp:</strong> ${era.school}</p>
          <p style="margin:4px 0;"><strong>Mục đích chủ yếu:</strong> ${era.goal}</p>
        </div>
      </div>
    `;
    box.querySelectorAll("[data-era]").forEach((b) => b.addEventListener("click", () => {
      dState.propEra = Number(b.dataset.era);
      renderProperties(box);
    }));
  }

  // =========================================================================
  // DIAGRAM 3: EDUCATION SYSTEM (2019 vs 2025) & SCHOOL ORG CHART
  // =========================================================================
  const ORG_INFO = {
    council: { title: "Hội đồng trường (TT 32/2020 – Điều 10)", body: "Tổ chức quản trị đại diện quyền làm chủ của nhà trường. <strong>Số lẻ 7–15 thành viên</strong> (tài liệu cũ K49 ghi 9–13), nhiệm kỳ <strong>5 năm</strong>. Gồm: Bí thư cấp ủy, Hiệu trưởng, Công đoàn, Đoàn TN, đại diện Tổ CM, Tổ VP, chính quyền địa phương, cha mẹ HS và HS." },
    principal: { title: "Hiệu trưởng", body: "Người chịu trách nhiệm <strong>cao nhất</strong> trong việc tổ chức, quản lí các hoạt động và chất lượng giáo dục của nhà trường." },
    vice: { title: "Phó Hiệu trưởng", body: "Thực hiện và chịu trách nhiệm trước Hiệu trưởng về nhiệm vụ được phân công, cùng với Hiệu trưởng chịu trách nhiệm trước cấp trên." },
    subject_dept: { title: "Tổ chuyên môn", body: "Gồm giáo viên cùng môn hoặc liên môn (VD: Ngữ văn &amp; Tiếng Anh), chịu trách nhiệm giảng dạy và tổ chức ngoại khóa môn học." },
    office_dept: { title: "Tổ văn phòng", body: "Gồm viên chức kế toán, văn thư, thiết bị, thư viện, y tế… phục vụ hoạt động nhà trường." },
    union: { title: "Công đoàn (Đoàn thể GV)", body: "Tổ chức đoàn thể gắn liền trực tiếp với đội ngũ <strong>giáo viên</strong> tại nhà trường phổ thông." },
    youth: { title: "Đoàn TNCS / Đội TNTP (Đoàn thể HS)", body: "Tổ chức chính trị – xã hội gắn liền với học sinh trong nhà trường." },
    gvcn: { title: "Giáo viên chủ nhiệm (GVCN)", body: "Mỗi lớp do 1 GVCN phụ trách: quản lí – GD toàn diện, cố vấn tự quản (chức năng đặc trưng), cầu nối trong trường &amp; phối hợp ngoài trường." }
  };

  function renderSchool(box) {
    const is2025 = dState.lawVer === "2025";
    const org = ORG_INFO[dState.orgSel] || ORG_INFO.principal;
    box.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;">Cơ cấu Hệ thống Giáo dục Quốc dân Việt Nam</h3>
            <p class="muted-sm" style="margin:3px 0 0;">Chuyển đổi để so sánh nền tảng đề thi (2019) và bản sửa đổi mới nhất (2025).</p>
          </div>
          <div class="seg-tabs">
            <button class="seg-tab ${!is2025 ? "active" : ""}" data-lver="2019">Luật GD 2019</button>
            <button class="seg-tab ${is2025 ? "active" : ""}" data-lver="2025">Sửa đổi 2025 (Mới)</button>
          </div>
        </div>
        <div class="gdh-table-wrap">
          <table class="gdh-table">
            <thead><tr><th>Cấp học / Trình độ</th><th>Thời lượng &amp; Độ tuổi</th><th>Điểm nhấn pháp lý (${is2025 ? "123/2025/QH15" : "43/2019/QH14"})</th></tr></thead>
            <tbody>
              <tr><td><strong>GD Mầm non</strong></td><td>Nhà trẻ &amp; Mẫu giáo</td><td>${is2025 ? "Lộ trình <strong>phổ cập mầm non cho trẻ 3–6 tuổi</strong>." : "Hình thành những yếu tố đầu tiên của nhân cách."}</td></tr>
              <tr><td><strong>GD Tiểu học</strong></td><td>5 năm (lớp 1: 6 tuổi)</td><td>Cấp học đầu tiên, nền móng; GD bắt buộc.</td></tr>
              <tr><td><strong>GD THCS</strong></td><td>4 năm (lớp 6: 11 tuổi)</td><td>${is2025 ? "Hoàn thành CT được Hiệu trưởng <strong>xác nhận học bạ</strong> (thay cấp bằng TN THCS)." : "Học vấn cơ sở + hiểu biết ban đầu kỹ thuật &amp; hướng nghiệp; cấp bằng TN THCS."}</td></tr>
              <tr><td><strong>GD THPT</strong></td><td>3 năm (lớp 10: 15 tuổi)</td><td>Vị trí <strong>bản lề</strong>; định hướng nghề &amp; ý thức học tập suốt đời.</td></tr>
              <tr><td><strong>GD Nghề nghiệp</strong></td><td>Linh hoạt sau THCS/THPT</td><td>${is2025 ? "Sơ cấp, <strong>Trung học nghề</strong>, Trung cấp, Cao đẳng." : "Sơ cấp, Trung cấp, Cao đẳng &amp; đào tạo nghề khác."}</td></tr>
              <tr><td><strong>GD Đại học</strong></td><td>ĐH, Thạc sĩ (1–2 năm), Tiến sĩ</td><td>${is2025 ? "Công nhận <strong>văn bằng, chứng chỉ số</strong> song song bản giấy." : "Đào tạo trình độ đại học, thạc sĩ, tiến sĩ."}</td></tr>
            </tbody>
          </table>
        </div>
        <div class="muted-sm" style="margin-top:8px;font-size:0.8rem;">2 loại hình (Điều 4): <strong>Giáo dục chính quy</strong> &amp; <strong>Giáo dục thường xuyên</strong> • Thời gian thực học phổ thông: <strong>35 tuần/năm</strong>.</div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 12px;">Sơ đồ Cơ cấu Tổ chức Trường Phổ thông (nhấn để xem)</h3>
        <div class="org-tree">
          <div class="org-row">
            <button class="org-box ${dState.orgSel === "council" ? "active" : ""}" data-org="council">Hội đồng trường</button>
          </div>
          <div class="org-connector"></div>
          <div class="org-row">
            <button class="org-box primary ${dState.orgSel === "principal" ? "active" : ""}" data-org="principal">Hiệu trưởng</button>
            <button class="org-box ${dState.orgSel === "vice" ? "active" : ""}" data-org="vice">Phó Hiệu trưởng</button>
          </div>
          <div class="org-connector"></div>
          <div class="org-row">
            <button class="org-box ${dState.orgSel === "subject_dept" ? "active" : ""}" data-org="subject_dept">Tổ chuyên môn</button>
            <button class="org-box ${dState.orgSel === "office_dept" ? "active" : ""}" data-org="office_dept">Tổ văn phòng</button>
            <button class="org-box ${dState.orgSel === "union" ? "active" : ""}" data-org="union">Công đoàn (GV)</button>
            <button class="org-box ${dState.orgSel === "youth" ? "active" : ""}" data-org="youth">Đoàn / Đội (HS)</button>
            <button class="org-box ${dState.orgSel === "gvcn" ? "active" : ""}" data-org="gvcn">GV Chủ nhiệm</button>
          </div>
        </div>
        <div class="diag-detail-panel">
          <h4 style="margin:0 0 6px;">${org.title}</h4>
          <p style="margin:0;line-height:1.6;">${org.body}</p>
        </div>
      </div>
    `;
    box.querySelectorAll("[data-lver]").forEach((b) => b.addEventListener("click", () => { dState.lawVer = b.dataset.lver; renderSchool(box); }));
    box.querySelectorAll("[data-org]").forEach((b) => b.addEventListener("click", () => { dState.orgSel = b.dataset.org; renderSchool(box); }));
  }

  // =========================================================================
  // DIAGRAM 4: 3 COLLECTIVE STAGES & 6-STEP HOMEROOM PLAN
  // =========================================================================
  const STAGES = [
    { num: 1, name: "Giai đoạn 1: Tập thể hình thành", state: "Tổ chức, kỷ luật còn rời rạc, chưa gắn kết.", gvcn: "GVCN trực tiếp tổ chức, hướng dẫn và đưa yêu cầu rõ ràng.", key: "Chưa có hạt nhân tự quản vững." },
    { num: 2, name: "Giai đoạn 2: Tập thể phát triển", state: "Phân hóa thành 3 nhóm: (1) Tích cực nòng cốt • (2) Chậm tiến • (3) Cá biệt (không tuân kỷ luật).", gvcn: "Dựa vào nhóm PHẦN TỬ TÍCH CỰC để tác động, lôi kéo các nhóm còn lại.", key: "Kỷ luật chung còn yếu." },
    { num: 3, name: "Giai đoạn 3: Tập thể phát triển vững mạnh", state: "Có tổ chức chặt chẽ, kỷ luật tự giác, DƯ LUẬN TẬP THỂ lành mạnh được củng cố vững chắc.", gvcn: "GVCN CHỈ đóng vai trò chỉ đạo, định hướng; tập thể tự quản mạnh mẽ.", key: "Đích đến lý tưởng của GVCN!" }
  ];
  const PLAN_STEPS = [
    { title: "Phân tích, đánh giá tình hình, đặc điểm lớp học", note: "Bước 1 bắt buộc: tìm hiểu hồ sơ (lí lịch, học bạ, sổ liên lạc), trò chuyện, quan sát, khảo sát." },
    { title: "Xác định mục tiêu, chỉ tiêu cần đạt", note: "Ngắn hạn (ngày/tuần/tháng) & dài hạn (học kỳ/năm học); cụ thể, khả thi." },
    { title: "Xây dựng nội dung hoạt động giáo dục cụ thể", note: "Đảm bảo tính toàn diện, tính cụ thể và tính trọng tâm." },
    { title: "Xây dựng biện pháp, điều kiện thực hiện phù hợp", note: "Phù hợp từng nội dung, nguồn lực, cơ sở vật chất và đặc điểm lứa tuổi." },
    { title: "Phân công lực lượng tham gia, thể hiện tiến độ", note: "Phát huy Ban cán sự lớp, Đoàn/Đội, GVBM, phụ huynh học sinh." },
    { title: "Định hướng kiểm tra, đánh giá và điều chỉnh kế hoạch", note: "Theo dõi thường xuyên để kịp thời điều chỉnh sát thực tiễn." }
  ];

  function renderCollective(box) {
    const st = STAGES[dState.colStage - 1] || STAGES[1];
    box.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <h3 style="margin:0;">3 Giai đoạn Phát triển Tập thể Học sinh</h3>
          <span class="tag accent">Kéo thanh trượt hoặc chọn giai đoạn</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <span class="mono muted-sm" style="font-weight:700;">GĐ1</span>
          <input type="range" id="col-stage-slider" min="1" max="3" step="1" value="${dState.colStage}" style="flex:1;" />
          <span class="mono muted-sm" style="font-weight:700;">GĐ3</span>
        </div>
        <div class="diag-detail-panel" style="margin-top:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <span class="tag ${st.num === 3 ? "success" : st.num === 2 ? "warning" : "accent"}">Giai đoạn ${st.num}/3</span>
            <span class="muted-sm" style="font-weight:700;">${st.key}</span>
          </div>
          <h4 style="margin:0 0 8px;">${st.name}</h4>
          <p style="margin:4px 0;"><strong>Đặc trưng:</strong> ${st.state}</p>
          <p style="margin:4px 0;"><strong>Vai trò của GVCN:</strong> ${st.gvcn}</p>
          ${st.num === 2 ? `
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;">
              <div style="padding:10px;border-radius:10px;background:var(--success-soft);color:var(--success);font-weight:700;font-size:0.82rem;text-align:center;">Nhóm tích cực<br/><span style="font-weight:500;">(Hạt nhân nòng cốt)</span></div>
              <div style="padding:10px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-weight:700;font-size:0.82rem;text-align:center;">Nhóm chậm tiến<br/><span style="font-weight:500;">(Cần hỗ trợ)</span></div>
              <div style="padding:10px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-weight:700;font-size:0.82rem;text-align:center;">Nhóm cá biệt<br/><span style="font-weight:500;">(Chưa tuân kỷ luật)</span></div>
            </div>
          ` : ""}
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">6 Bước Xây dựng Kế hoạch Chủ nhiệm (P–M–N–B–P–Đ)</h3>
          <span class="tag">Nhấn từng bước</span>
        </div>
        <div class="step-flow">
          ${PLAN_STEPS.map((ps, i) => `
            <button class="step-flow-item ${dState.planStep === i ? "active" : ""}" data-pstep="${i}">
              <span class="step-flow-num">${i + 1}</span>
              <div>
                <div style="font-weight:700;font-size:0.93rem;">${ps.title}</div>
                ${dState.planStep === i ? `<div class="muted-sm" style="margin-top:4px;font-size:0.85rem;">${ps.note}</div>` : ""}
              </div>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    box.querySelector("#col-stage-slider").addEventListener("input", (e) => {
      dState.colStage = Number(e.target.value);
      renderCollective(box);
    });
    box.querySelectorAll("[data-pstep]").forEach((b) => b.addEventListener("click", () => {
      dState.planStep = Number(b.dataset.pstep);
      renderCollective(box);
    }));
  }

  // =========================================================================
  // DIAGRAM 5: HĐTN-HN RATIO EXPLORER (105 TIẾT/NĂM — TT 32/2018)
  // =========================================================================
  function renderHdtn(box) {
    const data = ref().hdtnRatios;
    if (!data) return;
    const lv = data.levels.find((x) => x.id === dState.hdtnLevel) || data.levels[2];
    const totalLessons = 105;

    box.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;">${data.title}</h3>
            <p class="muted-sm" style="margin:3px 0 0;">${data.note}</p>
          </div>
          <div class="seg-tabs">
            ${data.levels.map((l) => `<button class="seg-tab ${l.id === lv.id ? "active" : ""}" data-hlv="${l.id}">${l.label.split(" ")[0]} ${l.id === "primary" ? "học" : ""}</button>`).join("")}
          </div>
        </div>

        <div class="gdh-stack-bar" style="height:46px;margin-bottom:14px;">
          ${data.strands.map((s) => {
            const pct = lv.values[s.key];
            return `<div class="gdh-stack-seg" style="width:${pct}%;background:${s.color};" title="${s.label}: ${pct}%">${pct}%</div>`;
          }).join("")}
        </div>

        <div class="grid-2" style="gap:10px;">
          ${data.strands.map((s) => {
            const pct = lv.values[s.key];
            const lessons = ((totalLessons * pct) / 100).toFixed(1).replace(/\.0$/, "");
            return `
              <div class="card-subtle" style="padding:12px 14px;border-left:4px solid ${s.color};">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                  <strong style="font-size:0.9rem;">${s.label}</strong>
                  <span class="mono" style="font-weight:800;color:${s.color};">${pct}% (~${lessons} tiết)</span>
                </div>
                <div class="muted-sm" style="font-size:0.81rem;line-height:1.45;">${s.desc}</div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="gdh-table-wrap" style="margin-top:16px;">
          <table class="gdh-table">
            <thead><tr><th>So sánh cả 3 cấp</th><th>Bản thân</th><th>Xã hội</th><th>Tự nhiên</th><th>Hướng nghiệp</th></tr></thead>
            <tbody>
              ${data.levels.map((l) => `
                <tr style="${l.id === lv.id ? "background:var(--accent-soft);font-weight:700;" : ""}">
                  <td>${l.label}</td>
                  <td class="mono">${l.values.self}%</td>
                  <td class="mono">${l.values.social}%</td>
                  <td class="mono">${l.values.nature}%</td>
                  <td class="mono">${l.values.career}%</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2" style="gap:14px;">
        <div class="card">
          <h4 style="margin:0 0 10px;">4 Loại hình Tổ chức (3 Bắt buộc + 1 Tự chọn)</h4>
          <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.65;">
            <li><strong>Sinh hoạt dưới cờ</strong> <span class="tag success">Bắt buộc</span></li>
            <li><strong>HĐGD theo chủ đề</strong> <span class="tag success">Bắt buộc</span> (Thường xuyên &amp; Định kỳ)</li>
            <li><strong>Sinh hoạt lớp</strong> <span class="tag success">Bắt buộc</span> (Tổng kết hành chính + HĐTN)</li>
            <li><strong>Hoạt động Câu lạc bộ</strong> <span class="tag warning">Tự chọn</span> (phát triển năng khiếu)</li>
          </ul>
        </div>
        <div class="card">
          <h4 style="margin:0 0 10px;">4 Nhóm Phương thức Tổ chức</h4>
          <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.65;">
            <li><strong>Khám phá:</strong> Tham quan, dã ngoại, cắm trại, thực địa.</li>
            <li><strong>Thể nghiệm, tương tác:</strong> Diễn đàn, hội thảo, trò chơi, sân khấu hóa.</li>
            <li><strong>Cống hiến:</strong> Tình nguyện, nhân đạo, lao động công ích.</li>
            <li><strong>Nghiên cứu:</strong> Đề tài NCKH, <strong>tổ chức dự án (Project)</strong>.</li>
          </ul>
        </div>
      </div>
    `;
    box.querySelectorAll("[data-hlv]").forEach((b) => b.addEventListener("click", () => {
      dState.hdtnLevel = b.dataset.hlv;
      renderHdtn(box);
    }));
  }

  // =========================================================================
  // DIAGRAM 6: STRUCTURE OF "TÀI" & 4 PERSONALITY FACTORS
  // =========================================================================
  const TALENT_LEVELS = [
    { lv: 1, cls: "r1", name: "1. Năng khiếu", tag: "Bẩm sinh / Mầm mống", desc: "Dấu hiệu, tiềm năng phôi thai về sinh học – tâm lý giúp tiếp thu nhanh một lĩnh vực ngay từ sớm (vd: nhạy cảm âm nhạc, tính nhẩm nhanh)." },
    { lv: 2, cls: "r2", name: "2. Năng lực", tag: "Cơ bản / Qua hoạt động", desc: "Tổng hợp đặc điểm tâm lý cá nhân phù hợp yêu cầu hoạt động, giúp hoàn thành hiệu quả công việc. Hình thành chủ yếu qua học tập &amp; rèn luyện." },
    { lv: 3, cls: "r3", name: "3. Tài năng", tag: "Mức độ phát triển cao", desc: "Sự kết hợp đỉnh cao giữa trí tuệ, sáng tạo, động lực và lao động bền bỉ tạo ra sản phẩm độc đáo, giá trị cao cho xã hội." },
    { lv: 4, cls: "r4", name: "4. Thiên tài", tag: "Đỉnh cao thời đại", desc: "Cấp độ cao nhất, tạo thành tựu mang tính bước ngoặt, vĩ đại cho lịch sử nhân loại (Newton, Einstein, Beethoven…)." }
  ];

  function renderTalent(box) {
    const sel = TALENT_LEVELS.find((x) => x.lv === dState.talentLvl) || TALENT_LEVELS[0];
    box.innerHTML = `
      <div class="grid-2" style="gap:16px;align-items:start;">
        <div class="card">
          <h3 style="margin:0 0 6px;">Tháp 4 Tầng Cấu trúc của “Tài”</h3>
          <p class="muted-sm" style="margin:0 0 12px;">Nhấn từng bậc từ thấp đến cao để xem đặc trưng (Đề 2 câu 8 — đã đính chính).</p>
          <div class="talent-ladder">
            ${TALENT_LEVELS.slice().reverse().map((t) => `
              <button class="talent-rung ${t.cls} ${t.lv === sel.lv ? "active" : ""}" data-tlv="${t.lv}">
                <span>${t.name}</span>
                <span style="font-size:0.74rem;opacity:0.86;font-weight:600;">${t.tag}</span>
              </button>
            `).join("")}
          </div>
          <div class="diag-detail-panel">
            <h4 style="margin:0 0 6px;">${sel.name} — ${sel.tag}</h4>
            <p style="margin:0;line-height:1.6;">${sel.desc}</p>
          </div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 12px;">4 Yếu tố Hình thành &amp; Phát triển Nhân cách</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${[
              ["Di truyền (Bẩm sinh)", "Tiền đề vật chất", "#7c3aed", 20, "Tư chất, năng khiếu vốn có. Không quyết định sẵn nhân cách!"],
              ["Môi trường (TN &amp; XH)", "Điều kiện", "#d97706", 35, "“Ở chọn nơi, chơi chọn bạn” — tạo điều kiện thuận lợi hay bất lợi."],
              ["Giáo dục (Nhà trường)", "CHỦ ĐẠO", "#2563eb", 70, "Điều tiết di truyền, chọn lọc môi trường, định hướng hoạt động &amp; tạo tiền đề tự giáo dục."],
              ["Hoạt động cá nhân &amp; giao lưu", "QUYẾT ĐỊNH trực tiếp", "#059669", 90, "Nhân cách chỉ hình thành &amp; phát triển trực tiếp thông qua hoạt động chủ thể."]
            ].map(([name, role, color, w, desc]) => `
              <div class="card-subtle" style="padding:12px 14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;gap:6px;">
                  <strong style="font-size:0.9rem;">${name}</strong>
                  <span class="tag" style="background:${color}1a;color:${color};font-weight:700;">${role}</span>
                </div>
                <div class="mini-progress-track" style="height:6px;margin-bottom:6px;"><div class="mini-progress-fill" style="width:${w}%;background:${color};"></div></div>
                <div class="muted-sm" style="font-size:0.81rem;">${desc}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    box.querySelectorAll("[data-tlv]").forEach((b) => b.addEventListener("click", () => {
      dState.talentLvl = Number(b.dataset.tlv);
      renderTalent(box);
    }));
  }

  // =========================================================================
  // DIAGRAM 7: 5-3-7 COMPETENCIES MATRIX & 5-STEP CASE PROCEDURE
  // =========================================================================
  const FIVE_STEPS = [
    { t: "Phân tích dữ kiện đã cho", d: "Xác định nhân vật, bối cảnh, hành vi và đâu là dữ kiện quan trọng, chủ yếu." },
    { t: "Biểu đạt vấn đề cần giải quyết", d: "Ý thức rõ nhiệm vụ cần xử lý: đã giải quyết đến đâu, cần tiếp tục điều gì?" },
    { t: "Nêu giả thuyết &amp; chọn phương án tối ưu", d: "Liệt kê nhiều giải pháp khả thi, cân nhắc ưu–nhược và chọn phương án phù hợp nhất." },
    { t: "Chứng minh giả thuyết", d: "Dựa vào nguyên tắc giáo dục, tâm lý học lứa tuổi và văn bản pháp lý để bảo vệ lựa chọn." },
    { t: "Rút ra kết luận sư phạm", d: "Bài học phòng ngừa, rèn luyện lâu dài cho giáo viên và học sinh." }
  ];

  function renderCompetencies(box) {
    const qc = ref().qualitiesAndCompetencies;
    if (!qc) return;
    const allChips = [
      ...qc.qualities.map((q, i) => ({ id: "q-" + i, group: "Phẩm chất chủ yếu (5)", name: q.name, desc: q.desc })),
      ...qc.generalCompetencies.map((g, i) => ({ id: "g-" + i, group: "Năng lực chung (3)", name: g.name, desc: g.desc })),
      ...qc.specificCompetencies.map((s, i) => ({ id: "s-" + i, group: "Năng lực đặc thù (7)", name: s, desc: `Năng lực cốt lõi đặc thù “${s}” được hình thành chủ yếu qua các môn học tương ứng trong CT GDPT 2018 (TT 32/2018).` }))
    ];
    const sel = allChips.find((c) => c.id === dState.compSel) || allChips[0];

    box.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <h3 style="margin:0 0 12px;">Ma trận 5 Phẩm chất – 3 Năng lực chung – 7 Năng lực đặc thù (CT GDPT 2018)</h3>
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <div class="muted-sm" style="font-weight:700;margin-bottom:6px;">5 Phẩm chất chủ yếu (Y–N–C–T–T)</div>
            <div class="comp-chip-grid">
              ${qc.qualities.map((q, i) => `<button class="comp-chip ${sel.id === "q-" + i ? "active" : ""}" data-cid="q-${i}">${q.name}</button>`).join("")}
            </div>
          </div>
          <div>
            <div class="muted-sm" style="font-weight:700;margin-bottom:6px;">3 Năng lực chung</div>
            <div class="comp-chip-grid">
              ${qc.generalCompetencies.map((g, i) => `<button class="comp-chip ${sel.id === "g-" + i ? "active" : ""}" data-cid="g-${i}">${g.name}</button>`).join("")}
            </div>
          </div>
          <div>
            <div class="muted-sm" style="font-weight:700;margin-bottom:6px;">7 Năng lực đặc thù</div>
            <div class="comp-chip-grid">
              ${qc.specificCompetencies.map((s, i) => `<button class="comp-chip ${sel.id === "s-" + i ? "active" : ""}" data-cid="s-${i}">${s}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="diag-detail-panel">
          <div class="tag accent" style="margin-bottom:6px;">${sel.group}</div>
          <h4 style="margin:0 0 4px;">${sel.name}</h4>
          <p style="margin:0;line-height:1.55;">${sel.desc}</p>
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 10px;">Quy trình 5 Bước Xử lí Tình huống Giáo dục</h3>
        <div class="step-flow">
          ${FIVE_STEPS.map((st, i) => `
            <button class="step-flow-item ${dState.caseStep === i ? "active" : ""}" data-cs="${i}">
              <span class="step-flow-num">${i + 1}</span>
              <div>
                <div style="font-weight:700;">${st.t}</div>
                <div class="muted-sm" style="font-size:0.84rem;margin-top:3px;">${st.d}</div>
              </div>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    box.querySelectorAll("[data-cid]").forEach((b) => b.addEventListener("click", () => { dState.compSel = b.dataset.cid; renderCompetencies(box); }));
    box.querySelectorAll("[data-cs]").forEach((b) => b.addEventListener("click", () => { dState.caseStep = Number(b.dataset.cs); renderCompetencies(box); }));
  }

  function renderInline(container, diagramId) {
    if (!container) return;
    if (diagramId === "elements") renderElements(container);
    else if (diagramId === "properties") renderProperties(container);
    else if (diagramId === "school") renderSchool(container);
    else if (diagramId === "collective") renderCollective(container);
    else if (diagramId === "talent") renderTalent(container);
    else if (diagramId === "competencies") renderCompetencies(container);
    else renderHdtn(container);
  }

  function mount(root, initialTab) {
    if (initialTab && TABS.some((t) => t.id === initialTab)) dState.activeTab = initialTab;
    if (gamify()) gamify().recordDiagramUsed(dState.activeTab);

    root.innerHTML = `
      <div class="page-head" style="margin-bottom:14px;">
        <div>
          <h1 class="page-title">7 Phòng Sơ đồ Trực quan Giáo dục học</h1>
          <p class="page-subtitle">Tương tác trực tiếp để ghi nhớ hệ thống, số liệu, cơ cấu tổ chức &amp; văn bản pháp lý.</p>
        </div>
      </div>
      <div class="diag-tabs">
        ${TABS.map((t) => `<button class="seg-tab ${t.id === dState.activeTab ? "active" : ""}" data-dlab="${t.id}">${ico(t.ico, 14)} ${t.label}</button>`).join("")}
      </div>
      <div id="gdh-diagram-canvas"></div>
    `;

    const body = root.querySelector("#gdh-diagram-canvas");
    renderInline(body, dState.activeTab);

    root.querySelectorAll("[data-dlab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dState.activeTab = btn.dataset.dlab;
        if (gamify()) gamify().recordDiagramUsed(dState.activeTab);
        mount(root, dState.activeTab);
      });
    });
  }

  window.GDH_DIAGRAMS = { mount, renderInline };
})();
