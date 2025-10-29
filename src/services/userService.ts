// simple user service using localStorage
const STORAGE_KEY = "account_app_users";
const SESSION_KEY = "account_app_session";
import type { User } from "../types";

function loadUsers() {
	const raw = localStorage.getItem(STORAGE_KEY);
	if (!raw) return [];
	try {
		return JSON.parse(raw);
	} catch {
		return [];
	}
}

function saveUsers(users: User[]) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function setSession(email: string) {
	localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
}

function clearSession() {
	localStorage.removeItem(SESSION_KEY);
}

function getSession() {
	const raw = localStorage.getItem(SESSION_KEY);
	if (!raw) return null;
	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
}

export default {
	register({
		email,
		password,
		fullName = "",
	}: {
		email: string;
		password: string;
		fullName?: string;
	}) {
		const users = loadUsers();
		if (users.find((u: User) => u.email === email)) {
			return { success: false, message: "Email already registered" };
		}
		// NOTE: For assignment/demo we store password as-is in localStorage.
		// In production, do NOT do this. Hash on server or use proper auth.
		const newUser = { email, password, fullName };
		users.push(newUser);
		saveUsers(users);
		setSession(email);
		return { success: true, user: { email, fullName } };
	},

	login(email: string, password: string) {
		const users = loadUsers();
		const u: { email: string; fullName: string } | null = users.find(
			(x: User) => x.email === email && x.password === password,
		);
		if (!u) return { success: false, message: "Invalid credentials" };
		setSession(email);
		return { success: true, user: { email: u.email, fullName: u.fullName } };
	},

	logout() {
		clearSession();
	},

	getCurrentUser() {
		const s = getSession();
		if (!s) return null;
		const users = loadUsers();
		const u: { email: string; fullName: string } | null = users.find((x: User) => x.email === s.email);
		if (!u) return null;
		return { email: u.email, fullName: u.fullName };
	},

	updateUser({
		email,
		fullName,
		password,
	}: {
		email: string;
		fullName?: string;
		password?: string;
	}) {
		const users = loadUsers();
		const idx = users.findIndex((x: User) => x.email === email);
		if (idx === -1) return { success: false, message: "User not found" };
		if (fullName !== undefined) users[idx].fullName = fullName;
		if (password) users[idx].password = password;
		saveUsers(users);
		setSession(email);
		return { success: true, user: { email, fullName: users[idx].fullName } };
	},
};
