import { countPending, loadList, saveList } from "../requests/storage.js";

export const VACATIONS_KEY = "nove.vacations.en";

const SEED = [
  {
    id: "v1",
    name: "Nadia Samir",
    dept: "Sales",
    kind: "Annual",
    from: "2026-11-02",
    to: "2026-11-06",
    days: 5,
    status: "pending",
  },
  {
    id: "v2",
    name: "Karim Nabil",
    dept: "Engineering",
    kind: "Casual",
    from: "2026-10-27",
    to: "2026-10-27",
    days: 1,
    status: "pending",
  },
  {
    id: "v3",
    name: "Salma Ibrahim",
    dept: "Design",
    kind: "Annual",
    from: "2026-10-01",
    to: "2026-10-12",
    days: 8,
    status: "approved",
  },
];

export const VACATION_KINDS = ["Annual", "Casual", "Sick"];

export function loadVacations() {
  return loadList(VACATIONS_KEY, SEED);
}

export function saveVacations(list) {
  saveList(VACATIONS_KEY, list);
}

export function countPendingVacations() {
  return countPending(VACATIONS_KEY, SEED);
}
