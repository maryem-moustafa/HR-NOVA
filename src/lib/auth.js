const USERS_KEY = "nove.users";
const SESSION_KEY = "nove.session";

const DEMO_USER = {
  id: "demo-mariem",
  name: "Mariem Mostafa",
  email: "mariem@nove.hr",
  password: "nove1234",
  department: "People Operations",
  title: "HR Manager",
};

function isPreviousDemo(user) {
  return user?.id === "demo-amira" || user?.email === "amira@nove.hr";
}

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const users = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(users) || users.length === 0) {
      localStorage.setItem(USERS_KEY, JSON.stringify([DEMO_USER]));
      return [DEMO_USER];
    }
    let changed = false;
    const next = users.map((user) => {
      if (!isPreviousDemo(user)) return user;
      changed = true;
      return { ...DEMO_USER };
    });
    if (!next.some((user) => user.email === DEMO_USER.email)) {
      next.unshift(DEMO_USER);
      changed = true;
    }
    if (changed) localStorage.setItem(USERS_KEY, JSON.stringify(next));
    return next;
  } catch {
    localStorage.setItem(USERS_KEY, JSON.stringify([DEMO_USER]));
    return [DEMO_USER];
  }
}

function toSession(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    department: user.department,
    title: user.title,
  };
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session?.email || !session?.name) return null;
    if (isPreviousDemo(session)) {
      const updated = toSession(DEMO_USER);
      localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
      return updated;
    }
    return session;
  } catch {
    return null;
  }
}

export function login(email, password) {
  const users = readUsers();
  const user = users.find(
    (item) => item.email.toLowerCase() === email.trim().toLowerCase(),
  );
  if (!user || user.password !== password) {
    return { ok: false, error: "mismatch" };
  }
  const session = toSession(user);
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true, user: session };
}

export function register({ name, email, password, department }) {
  const users = readUsers();
  const normalized = email.trim().toLowerCase();
  if (users.some((user) => user.email.toLowerCase() === normalized)) {
    return { ok: false, error: "exists" };
  }
  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalized,
    password,
    department,
    title: "HR Partner",
  };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  const session = toSession(user);
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true, user: session };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export const DEMO = {
  email: DEMO_USER.email,
  password: DEMO_USER.password,
  name: DEMO_USER.name,
};
