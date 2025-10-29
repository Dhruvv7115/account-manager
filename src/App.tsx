import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import { useAuth } from "./AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import "./App.css"; // Add custom styles

export default function App() {
	const { user, logout } = useAuth();

	return (
		<div
			className="min-vh-100"
			style={{
				background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
			}}
		>
			<nav
				className="navbar navbar-expand-lg navbar-dark px-4 py-3"
				style={{
					background: "rgba(255,255,255,0.1)",
					backdropFilter: "blur(10px)",
				}}
			>
				<div className="container-fluid">
					<Link
						className="navbar-brand fw-bold fs-4"
						to="/"
						style={{ letterSpacing: "0.5px" }}
					>
						<span
							style={{
								background: "linear-gradient(45deg, #fff, #e0e7ff)",
								WebkitBackgroundClip: "text",
								WebkitTextFillColor: "transparent",
							}}
						>
							⚡ AccountApp
						</span>
					</Link>
					<div className="ms-auto">
						<ul className="navbar-nav flex-row gap-2 align-items-center">
							{!user && (
								<>
									<li className="nav-item">
										<Link
											className="nav-link px-3 py-2 rounded-pill text-white"
											to="/login"
										>
											Login
										</Link>
									</li>
									<li className="nav-item">
										<Link
											className="btn btn-light rounded-pill px-4 py-2 fw-semibold"
											to="/register"
											style={{ boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}
										>
											Sign Up
										</Link>
									</li>
								</>
							)}
							{user && (
								<>
									<li className="nav-item">
										<Link
											className="nav-link text-white d-flex align-items-center gap-2"
											to="/profile"
										>
											<div
												className="rounded-circle bg-white d-flex align-items-center justify-content-center"
												style={{
													width: "32px",
													height: "32px",
													fontSize: "16px",
												}}
											>
												👤
											</div>
											<span className="fw-semibold">
												{user.fullName || user.email}
											</span>
										</Link>
									</li>
									<li className="nav-item">
										<button
											className="btn btn-outline-light rounded-pill px-4 py-2"
											onClick={logout}
											style={{ borderWidth: "2px" }}
										>
											Logout
										</button>
									</li>
								</>
							)}
						</ul>
					</div>
				</div>
			</nav>

			<main className="container py-5">
				<Routes>
					<Route
						path="/"
						element={
							<div
								className="text-center text-white"
								style={{ marginTop: "10vh" }}
							>
								<h1
									className="display-3 fw-bold mb-4"
									style={{ fontSize: "4rem" }}
								>
									Welcome
									{user
										? `, ${user.fullName || user.email.split("@")[0]}`
										: " Back"}
									! 👋
								</h1>
								<p
									className="lead fs-4 mb-5"
									style={{
										color: "rgba(255,255,255,0.9)",
										maxWidth: "600px",
										margin: "0 auto",
									}}
								>
									{user
										? "Manage your account settings and profile information"
										: "Your secure account management platform"}
								</p>
								{!user && (
									<div className="d-flex gap-3 justify-content-center">
										<Link
											to="/register"
											className="btn btn-light btn-lg rounded-pill px-5 py-3 fw-semibold"
										>
											Get Started →
										</Link>
										<Link
											to="/login"
											className="btn btn-outline-light btn-lg rounded-pill px-5 py-3"
										>
											Sign In
										</Link>
									</div>
								)}
								{user && (
									<Link
										to="/profile"
										className="btn btn-light btn-lg rounded-pill px-5 py-3 fw-semibold"
									>
										View Profile →
									</Link>
								)}
							</div>
						}
					/>
					<Route
						path="/login"
						element={<Login />}
					/>
					<Route
						path="/register"
						element={<Register />}
					/>
					<Route
						path="/profile"
						element={
							<PrivateRoute>
								<Profile />
							</PrivateRoute>
						}
					/>
					<Route
						path="*"
						element={
							<div className="text-center text-white mt-5">
								<h1 className="display-1">404</h1>
								<p className="fs-4">Page not found</p>
								<Link
									to="/"
									className="btn btn-light rounded-pill px-4 py-2 mt-3"
								>
									Go Home
								</Link>
							</div>
						}
					/>
				</Routes>
			</main>
		</div>
	);
}
