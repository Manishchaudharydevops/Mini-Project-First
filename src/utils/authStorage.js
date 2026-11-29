const USERS_KEY = "users";
const SESSION_KEY = "currentUser";

function simpleHash(text) {
  let hash = 5381;
  for (let i = 0; i < text.length; i++) {
    hash = (hash * 33) ^ text.charCodeAt(i);
  }
  return "s" + (hash >>> 0).toString(16);
}

async function hashPassword(password) {
  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(password);
    const buffer = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return simpleHash(password);
}

function readUsers() {
  try {
    const saved = localStorage.getItem(USERS_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.log("Could not read users", error);
  }
  return [];
}

export async function registerUser(name, email, password) {
  const users = readUsers();
  const cleanEmail = email.trim().toLowerCase();
  if (users.find((u) => u.email === cleanEmail)) {
    return { ok: false, message: "An account with this email already exists" };
  }
  const passwordHash = await hashPassword(password);
  const newUser = { name: name.trim(), email: cleanEmail, passwordHash: passwordHash };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
  return { ok: true, user: { name: newUser.name, email: newUser.email } };
}

export async function loginUser(email, password) {
  const users = readUsers();
  const cleanEmail = email.trim().toLowerCase();
  const found = users.find((u) => u.email === cleanEmail);
  if (!found) {
    return { ok: false, message: "No account found with this email" };
  }
  const passwordHash = await hashPassword(password);
  if (found.passwordHash !== passwordHash) {
    return { ok: false, message: "Wrong password" };
  }
  return { ok: true, user: { name: found.name, email: found.email } };
}

export async function loginDemo() {
  const demoEmail = "demo@agilesuite.com";
  const demoPassword = "demo123";
  const users = readUsers();
  if (!users.find((u) => u.email === demoEmail)) {
    await registerUser("Demo User", demoEmail, demoPassword);
  }
  return loginUser(demoEmail, demoPassword);
}

export function loadSession() {
  try {
    const saved = localStorage.getItem(SESSION_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.log("Could not read session", error);
  }
  return null;
}

export function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
