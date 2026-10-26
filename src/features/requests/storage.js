export function loadList(key, seed) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return seed.map((item) => ({ ...item }));
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) throw new Error("invalid list");
    return data;
  } catch {
    return seed.map((item) => ({ ...item }));
  }
}

export function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

export function countPending(key, seed) {
  return loadList(key, seed).filter((item) => item.status === "pending").length;
}
