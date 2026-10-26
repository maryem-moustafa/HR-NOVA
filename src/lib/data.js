const WORKSPACE_KEY = "nove.workspace";

export const DEPARTMENTS = [
  "People Operations",
  "Engineering",
  "Design",
  "Finance",
  "Sales",
];

const PEOPLE = [
  {
    id: "p1",
    name: "Lina Farouk",
    role: "Product Designer",
    dept: "Design",
    location: "Cairo",
    status: "Active",
    started: "Mar 2022",
    email: "lina.farouk@nove.hr",
  },
  {
    id: "p2",
    name: "Omar Khaled",
    role: "Backend Engineer",
    dept: "Engineering",
    location: "Alexandria",
    status: "Active",
    started: "Jan 2021",
    email: "omar.khaled@nove.hr",
  },
  {
    id: "p3",
    name: "Nadia Samir",
    role: "Account Executive",
    dept: "Sales",
    location: "Cairo",
    status: "On leave",
    started: "Aug 2023",
    email: "nadia.samir@nove.hr",
  },
  {
    id: "p4",
    name: "Youssef Adel",
    role: "Finance Analyst",
    dept: "Finance",
    location: "Giza",
    status: "Active",
    started: "Nov 2020",
    email: "youssef.adel@nove.hr",
  },
  {
    id: "p5",
    name: "Hana Mostafa",
    role: "People Partner",
    dept: "People Operations",
    location: "Cairo",
    status: "Active",
    started: "Feb 2024",
    email: "hana.mostafa@nove.hr",
  },
  {
    id: "p6",
    name: "Karim Nabil",
    role: "Frontend Engineer",
    dept: "Engineering",
    location: "Remote",
    status: "Active",
    started: "Jun 2022",
    email: "karim.nabil@nove.hr",
  },
  {
    id: "p7",
    name: "Salma Ibrahim",
    role: "Brand Designer",
    dept: "Design",
    location: "Cairo",
    status: "On leave",
    started: "Sep 2021",
    email: "salma.ibrahim@nove.hr",
  },
  {
    id: "p8",
    name: "Tarek Hosny",
    role: "Sales Lead",
    dept: "Sales",
    location: "Cairo",
    status: "Active",
    started: "Apr 2019",
    email: "tarek.hosny@nove.hr",
  },
];

const LEAVES = [
  {
    id: "l1",
    name: "Nadia Samir",
    type: "Annual leave",
    dates: "20–24 Oct",
    days: 5,
    status: "pending",
  },
  {
    id: "l2",
    name: "Omar Khaled",
    type: "Sick leave",
    dates: "16 Oct",
    days: 1,
    status: "pending",
  },
  {
    id: "l3",
    name: "Hana Mostafa",
    type: "Work from home",
    dates: "21–22 Oct",
    days: 2,
    status: "pending",
  },
  {
    id: "l4",
    name: "Salma Ibrahim",
    type: "Annual leave",
    dates: "1–12 Oct",
    days: 8,
    status: "approved",
  },
];

const ROLES = [
  {
    id: "r1",
    title: "People Partner",
    dept: "People Operations",
    type: "Full-time",
    applicants: 18,
    status: "Open",
  },
  {
    id: "r2",
    title: "Senior Engineer",
    dept: "Engineering",
    type: "Full-time",
    applicants: 42,
    status: "Open",
  },
  {
    id: "r3",
    title: "Payroll Specialist",
    dept: "Finance",
    type: "Full-time",
    applicants: 9,
    status: "Paused",
  },
];

function isWorkspace(value) {
  return (
    value &&
    Array.isArray(value.people) &&
    Array.isArray(value.leaves) &&
    Array.isArray(value.roles)
  );
}

export function loadWorkspace() {
  try {
    const raw = localStorage.getItem(WORKSPACE_KEY);
    if (!raw) return { people: PEOPLE, leaves: LEAVES, roles: ROLES };
    const data = JSON.parse(raw);
    if (!isWorkspace(data)) throw new Error("invalid workspace");
    return data;
  } catch {
    return { people: PEOPLE, leaves: LEAVES, roles: ROLES };
  }
}

export function saveWorkspace(data) {
  localStorage.setItem(WORKSPACE_KEY, JSON.stringify(data));
}

export function resetWorkspace() {
  const fresh = { people: PEOPLE, leaves: LEAVES, roles: ROLES };
  localStorage.setItem(WORKSPACE_KEY, JSON.stringify(fresh));
  return fresh;
}

export function sampleWorkspace() {
  return {
    people: PEOPLE.map((person) => ({ ...person })),
    leaves: LEAVES.map((leave) => ({ ...leave })),
    roles: ROLES.map((role) => ({ ...role })),
  };
}

export const ATTENDANCE = [
  { label: "W1", value: 93 },
  { label: "W2", value: 95 },
  { label: "W3", value: 91 },
  { label: "W4", value: 96 },
  { label: "W5", value: 94 },
  { label: "W6", value: 97 },
  { label: "W7", value: 95 },
  { label: "W8", value: 96 },
];

export const HEADCOUNT_TREND = [
  { label: "May", hires: 3, exits: 1 },
  { label: "Jun", hires: 2, exits: 1 },
  { label: "Jul", hires: 4, exits: 0 },
  { label: "Aug", hires: 1, exits: 2 },
  { label: "Sep", hires: 3, exits: 1 },
  { label: "Oct", hires: 2, exits: 0 },
];

export const LEAVE_DAYS = [
  { label: "May", value: 18 },
  { label: "Jun", value: 11 },
  { label: "Jul", value: 24 },
  { label: "Aug", value: 9 },
  { label: "Sep", value: 16 },
  { label: "Oct", value: 14 },
];

export const HIRING_FLOW = [
  { label: "Applied", value: 86 },
  { label: "Screened", value: 41 },
  { label: "Interview", value: 22 },
  { label: "Offer", value: 9 },
  { label: "Hired", value: 4 },
];
