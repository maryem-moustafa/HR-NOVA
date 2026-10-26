import { loadList, saveList } from "../requests/storage.js";

export const HIRING_KEY = "nove.hiring.candidates";

export const HIRING_STEPS = [
  "Applied",
  "HR screen",
  "Tech review",
  "Interview",
  "Offer",
  "Hired",
];

const SEED = [
  {
    id: "c1",
    name: "Nour Adel",
    role: "Senior Engineer",
    step: "Tech review",
    rejected: false,
  },
  {
    id: "c2",
    name: "Farah Samir",
    role: "People Partner",
    step: "HR screen",
    rejected: false,
  },
  {
    id: "c3",
    name: "Hassan Ali",
    role: "Payroll Specialist",
    step: "Interview",
    rejected: false,
  },
  {
    id: "c4",
    name: "Mariam Fathy",
    role: "Senior Engineer",
    step: "Applied",
    rejected: false,
  },
];

export function loadCandidates() {
  return loadList(HIRING_KEY, SEED);
}

export function saveCandidates(list) {
  saveList(HIRING_KEY, list);
}

export function nextStep(step) {
  const index = HIRING_STEPS.indexOf(step);
  if (index < 0 || index >= HIRING_STEPS.length - 1) return step;
  return HIRING_STEPS[index + 1];
}

export const LOCATIONS = ["Cairo", "Alexandria", "Giza", "Remote"];

export function workEmailFromName(name) {
  const slug = name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .join(".");
  return slug ? `${slug}@nove.hr` : "";
}

export function hiredPeople() {
  return loadCandidates()
    .filter((candidate) => candidate.step === "Hired" && !candidate.rejected && candidate.employee?.email)
    .map((candidate) => ({
      id: candidate.id,
      name: candidate.employee.name,
      role: candidate.employee.role,
      dept: candidate.employee.dept,
      location: candidate.employee.location,
      status: "Active",
      started: candidate.employee.started,
      email: candidate.employee.email,
    }));
}
