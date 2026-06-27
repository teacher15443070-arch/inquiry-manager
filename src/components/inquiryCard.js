// 문의 1건 카드 컴포넌트. 보기 모드 / 수정 모드를 토글한다.
// onUpdate(id, patch), onDelete(id) 콜백으로 상위에 변경을 알린다.

// HTML 이스케이프 (사용자 입력을 안전하게 표시).
function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// 상태값 → CSS 클래스 접미사.
const STATUS_CLASS = { 접수: "received", 처리중: "progress", 완료: "done" };

export function InquiryCard(record, { statuses, onUpdate, onDelete }) {
  const card = document.createElement("article");
  card.className = "card inquiry";

  // === 보기 모드 렌더 ===
  function renderView() {
    card.innerHTML = `
      <div class="inquiry__head">
        <div class="inquiry__who">
          <strong>${esc(record.고객명)}</strong>
          <span class="inquiry__contact">${esc(record.연락처) || "-"}</span>
        </div>
        <span class="badge badge--${STATUS_CLASS[record.처리상태]}">${record.처리상태}</span>
      </div>
      <p class="inquiry__content">${esc(record.문의내용)}</p>
      <div class="inquiry__foot">
        <span class="inquiry__date">접수일 ${esc(record.접수일) || "-"}</span>
        <div class="inquiry__actions"></div>
      </div>
    `;

    const actions = card.querySelector(".inquiry__actions");

    // 상태 변경 셀렉트
    const select = document.createElement("select");
    select.className = "select select--sm";
    statuses.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s;
      opt.textContent = s;
      if (s === record.처리상태) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener("change", () => {
      record.처리상태 = select.value;
      onUpdate(record.id, { 처리상태: select.value });
    });

    // 수정 / 삭제 버튼
    const editBtn = document.createElement("button");
    editBtn.className = "btn btn--ghost btn--sm";
    editBtn.textContent = "수정";
    editBtn.addEventListener("click", renderEdit);

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn--danger btn--sm";
    delBtn.textContent = "삭제";
    delBtn.addEventListener("click", () => {
      if (confirm("이 문의를 삭제할까요?")) onDelete(record.id);
    });

    actions.append(select, editBtn, delBtn);
  }

  // === 수정 모드 렌더 ===
  function renderEdit() {
    card.innerHTML = `
      <div class="form__grid">
        <label class="field"><span>고객명</span>
          <input data-k="고객명" type="text" value="${esc(record.고객명)}" /></label>
        <label class="field"><span>연락처</span>
          <input data-k="연락처" type="text" value="${esc(record.연락처)}" /></label>
        <label class="field"><span>접수일</span>
          <input data-k="접수일" type="date" value="${esc(record.접수일)}" /></label>
      </div>
      <label class="field"><span>문의내용</span>
        <textarea data-k="문의내용" rows="2">${esc(record.문의내용)}</textarea></label>
      <div class="inquiry__actions inquiry__actions--end"></div>
    `;
    const actions = card.querySelector(".inquiry__actions");

    const saveBtn = document.createElement("button");
    saveBtn.className = "btn btn--primary btn--sm";
    saveBtn.textContent = "저장";
    saveBtn.addEventListener("click", () => {
      const patch = {};
      card.querySelectorAll("[data-k]").forEach((el) => {
        patch[el.dataset.k] = el.value.trim();
      });
      if (!patch.고객명 || !patch.문의내용) {
        alert("고객명과 문의내용은 필수입니다.");
        return;
      }
      Object.assign(record, patch);
      onUpdate(record.id, patch);
      renderView();
    });

    const cancelBtn = document.createElement("button");
    cancelBtn.className = "btn btn--ghost btn--sm";
    cancelBtn.textContent = "취소";
    cancelBtn.addEventListener("click", renderView);

    actions.append(saveBtn, cancelBtn);
  }

  renderView();
  return card;
}
