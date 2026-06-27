// 데이터 백업 바 컴포넌트. JSON 내보내기 / 가져오기.
// onExport() -> JSON 문자열 반환, onImport(text) -> 가져온 개수 반환(또는 throw).

export function BackupBar({ onExport, onImport }) {
  const bar = document.createElement("div");
  bar.className = "card backup";
  bar.innerHTML = `
    <span class="backup__label">데이터 백업</span>
    <div class="backup__actions">
      <button class="btn btn--ghost btn--sm" id="exportBtn">JSON 내보내기</button>
      <label class="btn btn--ghost btn--sm" for="importFile">JSON 가져오기</label>
      <input id="importFile" type="file" accept="application/json,.json" hidden />
    </div>
    <p class="backup__msg" id="backupMsg"></p>
  `;

  const msg = bar.querySelector("#backupMsg");

  // 내보내기: JSON을 파일로 다운로드.
  bar.querySelector("#exportBtn").addEventListener("click", () => {
    const json = onExport();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `문의기록_${stamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    msg.textContent = "내보내기 완료 ✅";
  });

  // 가져오기: 파일을 읽어 복원.
  bar.querySelector("#importFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const count = onImport(reader.result);
        msg.textContent = `가져오기 완료 ✅ (${count}건)`;
      } catch (err) {
        msg.textContent = `가져오기 실패 ❌ ${err.message}`;
      }
      e.target.value = ""; // 같은 파일 재선택 가능하도록 초기화
    };
    reader.readAsText(file);
  });

  return bar;
}
