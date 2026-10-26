import { countPending, loadList, saveList } from "../requests/storage.js";

export const PERMISSIONS_KEY = "nove.permissions.en";

const SEED = [
  {
    id: "a1",
    name: "Omar Khaled",
    dept: "Engineering",
    kind: "Late arrival",
    date: "2026-10-26",
    hours: 1,
    reason: "Morning medical appointment",
    status: "pending",
  },
  {
    id: "a2",
    name: "Lina Farouk",
    dept: "Design",
    kind: "Early leave",
    date: "2026-10-26",
    hours: 2,
    reason: "Family matter",
    status: "pending",
  },
  {
    id: "a3",
    name: "Youssef Adel",
    dept: "Finance",
    kind: "Late arrival",
    date: "2026-10-24",
    hours: 1,
    reason: "Traffic",
    status: "approved",
    decisionNote: "Accepted. The morning standup can start without him.",
  },
];

export const PERMISSION_KINDS = ["Late arrival", "Early leave", "Midday"];

export function loadPermissions() {
  return loadList(PERMISSIONS_KEY, SEED);
}

export function savePermissions(list) {
  saveList(PERMISSIONS_KEY, list);
}

export function countPendingPermissions() {
  return countPending(PERMISSIONS_KEY, SEED);
}
