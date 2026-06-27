// 앱 진입점: 컴포넌트를 조립하고, 데이터 변경 시 목록을 다시 그린다.

import * as store from "./data/store.js";
import { InquiryForm } from "./components/inquiryForm.js";
import { SearchBar } from "./components/searchBar.js";
import { InquiryCard } from "./components/inquiryCard.js";
import { BackupBar } from "./components/backupBar.js";

const app = document.getElementById("app");

// 화면 상태(검색어/필터). 데이터는 store가, UI 상태는 여기가 보관.
const ui = { search: "", filter: "전체" };

// === 정적 골격 구성 ===
const header = document.createElement("header");
header.className = "header";
header.innerHTML = `
  <h1 class="header__title">📋 고객 문의 기록 관리</h1>
  <p class="header__sub">비개발자를 위한 1인용 문의 관리 — 데이터는 이 브라우저에 저장됩니다.</p>
`;

const form = InquiryForm(handleAdd);

// 검색바는 상태가 바뀌면 다시 그려야 하므로 컨테이너에 담는다.
const searchWrap = document.createElement("div");

const summary = document.createElement("p");
summary.className = "summary";

const listEl = document.createElement("div");
listEl.className = "list";

const backup = BackupBar({
  onExport: () => store.exportJson(),
  onImport: (text) => {
    const count = store.importJson(text);
    render();
    return count;
  },
});

app.append(header, form, searchWrap, summary, listEl, backup);

// === 이벤트 핸들러 ===
function handleAdd(data) {
  store.add(data);
  render();
}
function handleUpdate(id, patch) {
  store.update(id, patch);
  // 상태 변경 등으로 필터 결과가 달라질 수 있으니 다시 그린다.
  render();
}
function handleDelete(id) {
  store.remove(id);
  render();
}

// === 렌더 ===
function renderSearchBar() {
  searchWrap.innerHTML = "";
  searchWrap.appendChild(
    SearchBar({
      statuses: store.STATUSES,
      current: ui,
      onSearch: (text) => {
        ui.search = text;
        renderList(); // 검색은 목록만 갱신(입력 포커스 유지를 위해 바는 그대로)
      },
      onFilter: (status) => {
        ui.filter = status;
        render(); // 필터는 칩 활성표시도 바뀌므로 전체 갱신
      },
    })
  );
}

function renderList() {
  const all = store.getAll().slice().sort((a, b) => b.id - a.id);
  const q = ui.search.trim();
  const filtered = all.filter((r) => {
    const matchStatus = ui.filter === "전체" || r.처리상태 === ui.filter;
    const matchQuery =
      !q || (r.고객명 || "").includes(q) || (r.문의내용 || "").includes(q);
    return matchStatus && matchQuery;
  });

  listEl.innerHTML = "";
  if (filtered.length === 0) {
    listEl.innerHTML = `<p class="empty">표시할 문의가 없습니다.</p>`;
  } else {
    filtered.forEach((r) =>
      listEl.appendChild(
        InquiryCard(r, {
          statuses: store.STATUSES,
          onUpdate: handleUpdate,
          onDelete: handleDelete,
        })
      )
    );
  }

  summary.textContent = `전체 ${all.length}건 · 표시 ${filtered.length}건`;
}

function render() {
  renderSearchBar();
  renderList();
}

// 초기 렌더.
render();
