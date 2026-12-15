import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

async function hash(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const getUsers = () => JSON.parse(localStorage.getItem("trifecta-users") || "[]");

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("trifecta-session") || "null"));

  function startSession(u) {
    const session = { name: u.name, email: u.email };
    localStorage.setItem("trifecta-session", JSON.stringify(session));
    setUser(session);
  }

  async function signup(name, email, password) {
    const users = getUsers();
    const mail = email.trim().toLowerCase();
    if (users.some((u) => u.email === mail)) throw new Error("An account with this email already exists");
    const u = { name: name.trim(), email: mail, passwordHash: await hash(password) };
    localStorage.setItem("trifecta-users", JSON.stringify([...users, u]));
    startSession(u);
  }

  async function login(email, password) {
    const mail = email.trim().toLowerCase();
    const u = getUsers().find((x) => x.email === mail);
    if (!u || u.passwordHash !== (await hash(password))) throw new Error("Email or password is incorrect");
    startSession(u);
  }

  function logout() {
    localStorage.removeItem("trifecta-session");
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, signup, login, logout }}>{children}</AuthContext.Provider>;
}
