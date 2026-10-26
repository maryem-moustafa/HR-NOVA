import { loadList, saveList } from "../requests/storage.js";

const LATE_KEY = "nove.lateness";

export const SHIFT_START = "09:00";

export const LATE_TODAY = [
  {
    id: "t1",
    name: "Karim Nabil",
    dept: "Engineering",
    arrived: "09:41",
    minutes: 41,
    excused: false,
  },
  {
    id: "t2",
    name: "Omar Khaled",
    dept: "Engineering",
    arrived: "09:27",
    minutes: 27,
    excused: false,
  },
  {
    id: "t3",
    name: "Tarek Hosny",
    dept: "Sales",
    arrived: "09:14",
    minutes: 14,
    excused: false,
  },
  {
    id: "t4",
    name: "Hana Mostafa",
    dept: "People Operations",
    arrived: "09:08",
    minutes: 8,
    excused: true,
    permissionNote: "School drop-off. The late arrival was already accepted.",
  },
];

export function loadLate() {
  return loadList(LATE_KEY, LATE_TODAY);
}

export function saveLate(list) {
  saveList(LATE_KEY, list);
}
