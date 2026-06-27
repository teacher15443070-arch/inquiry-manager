// 새 문의 입력 폼 컴포넌트. onAdd(data) 콜백으로 등록을 상위에 알린다.

// 오늘 날짜(yyyy-mm-dd) 반환 — 접수일 기본값.
function today() {
  return new Date().toISOString().slice(0, 10);
}

export function InquiryForm(onAdd) {
  const form = document.createElement("form");
  form.className = "card form";
  form.innerHTML = `
    <h2 class="card__title">새 문의 등록</h2>
    <div class="form__grid">
      <label class="field">
        <span>고객명 *</span>
        <input name="고객명" type="text" placeholder="홍길동" />
      </label>
      <label class="field">
        <span>연락처</span>
        <input name="연락처" type="text" placeholder="010-0000-0000" />
      </label>
      <label class="field">
        <span>접수일</span>
        <input name="접수일" type="date" value="${today()}" />
      </label>
    </div>
    <label class="field">
      <span>문의내용 *</span>
      <textarea name="문의내용" rows="2" placeholder="문의 내용을 입력하세요."></textarea>
    </label>
    <p class="form__error" id="formError"></p>
    <button class="btn btn--primary" type="submit">등록</button>
  `;

  const errorEl = form.querySelector("#formError");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    // 필수값 검증: 고객명, 문의내용.
    if (!data.고객명.trim() || !data.문의내용.trim()) {
      errorEl.textContent = "고객명과 문의내용은 필수입니다.";
      return;
    }
    errorEl.textContent = "";

    onAdd({
      고객명: data.고객명.trim(),
      연락처: data.연락처.trim(),
      문의내용: data.문의내용.trim(),
      접수일: data.접수일 || today(),
    });

    // 폼 초기화 후 접수일 기본값 복원.
    form.reset();
    form.querySelector('[name="접수일"]').value = today();
  });

  return form;
}
