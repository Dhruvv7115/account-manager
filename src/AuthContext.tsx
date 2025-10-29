import React, { createContext, useContext, useState, useEffect } from "react";
import userService from "./services/userService";
import type { User } from "./types";

interface AuthContextType {
	user: User | null;
	login: (email: string, password: string) => { success: boolean; user?: User };
	register: (payload: {
		email: string;
		password: string;
		fullName?: string;
	}) => {
		success: boolean;
		user?: User;
	};
	logout: () => void;
	updateProfile: (payload: {
		email: string;
		password?: string;
		fullName?: string;
	}) => {
		success: boolean;
		user?: User;
	};
}

const defaultAuthContext: AuthContextType = {
	user: null,
	login: () => ({ success: false }),
	register: () => ({ success: false }),
	logout: () => {},
	updateProfile: () => ({ success: false }),
};

const AuthContext = createContext<AuthContextType>(defaultAuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null);

	useEffect(() => {
		const cur = userService.getCurrentUser();
		setUser(cur);
	}, []);

	const login = (email: string, password: string) => {
		const res = userService.login(email, password);
		if (res.success) {
			setUser(res.user as User);
		}
		return res;
	};

	const register = (payload: {
		email: string;
		password: string;
		fullName?: string;
	}) => {
		const res = userService.register(payload);
		if (res.success) setUser(res.user as User);
		return res;
	};

	const logout = () => {
		userService.logout();
		setUser(null);
	};

	const updateProfile = (payload: {
		email: string;
		fullName?: string;
		password?: string;
	}) => {
		const res = userService.updateUser(payload);
		if (res.success) setUser(res.user as User);
		return res;
	};

	return (
		<AuthContext.Provider
			value={{ user, login, register, logout, updateProfile }}
		>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth() {
	return useContext(AuthContext);
}
