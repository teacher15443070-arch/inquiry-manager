// 검색 + 상태 필터 바 컴포넌트.
// onSearch(text), onFilter(status) 콜백으로 상위에 변경을 알린다.

export function SearchBar({ statuses, current, onSearch, onFilter }) {
  const bar = document.createElement("div");
  bar.className = "card searchbar";

  // 검색창
  const search = document.createElement("input");
  search.type = "search";
  search.className = "searchbar__input";
  search.placeholder = "🔍 고객명 · 문의내용 검색";
  search.value = current.search;
  search.addEventListener("input", () => onSearch(search.value));

  // 상태 필터 버튼들 ('전체' + 각 상태)
  const filters = document.createElement("div");
  filters.className = "searchbar__filters";
  ["전체", ...statuses].forEach((status) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "chip" + (status === current.filter ? " chip--active" : "");
    btn.textContent = status;
    btn.addEventListener("click", () => onFilter(status));
    filters.appendChild(btn);
  });

  bar.append(search, filters);
  return bar;
}
