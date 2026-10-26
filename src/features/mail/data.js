import { loadList, saveList } from "../requests/storage.js";

const SENT_KEY = "nove.mail.sent";

export function loadSent() {
  return loadList(SENT_KEY, []);
}

export function saveSent(list) {
  saveList(SENT_KEY, list);
}

export function openMailDraft({ to, subject, body }) {
  const href = `mailto:${to.join(",")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const link = document.createElement("a");
  link.href = href;
  link.click();
}
