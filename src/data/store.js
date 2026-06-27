// 문의 데이터 저장소 (localStorage 단일 창구).
// 화면 코드는 이 모듈의 함수만 호출하고, 저장 방식(localStorage)은 여기서만 다룬다.
// 03.homepage/src/data/api.js 의 localStorage 패턴을 따른다.

const KEY = "inquiry_manager_records";

// 처리 상태 3단계.
export const STATUSES = ["접수", "처리중", "완료"];

// 내부: localStorage 읽기/쓰기.
function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}
function write(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

// 전체 문의 조회.
export function getAll() {
  return read();
}

// 새 문의 추가. 상태는 '접수'로 시작.
export function add({ 고객명, 연락처, 문의내용, 접수일 }) {
  const list = read();
  const record = {
    id: Date.now(),
    고객명,
    연락처,
    문의내용,
    접수일,
    처리상태: "접수",
    등록시각: new Date().toISOString(),
  };
  list.push(record);
  write(list);
  return record;
}

// 기존 문의 수정(부분 갱신).
export function update(id, patch) {
  const list = read();
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...patch };
  write(list);
  return list[idx];
}

// 문의 삭제.
export function remove(id) {
  write(read().filter((r) => r.id !== id));
}

// JSON 백업 문자열 생성(내보내기용).
export function exportJson() {
  return JSON.stringify(read(), null, 2);
}

// JSON 가져오기(복원). 배열이 아니면 오류. 저장된 개수를 반환.
export function importJson(text) {
  const data = JSON.parse(text);
  if (!Array.isArray(data)) {
    throw new Error("올바른 형식이 아닙니다 (JSON 배열이어야 합니다).");
  }
  write(data);
  return data.length;
}
