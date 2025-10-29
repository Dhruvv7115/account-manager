import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Login() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [err, setErr] = useState(null);
	const [loading, setLoading] = useState(false);
	const { login } = useAuth();
	const nav = useNavigate();

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		setErr(null);
		setLoading(true);

		setTimeout(() => {
			const res = login(email, password);
			setLoading(false);
			if (!res.success) return setErr(res?.message || "Login failed");
			nav("/profile");
		}, 500);
	};

	return (
		<div
			className="row justify-content-center"
			style={{ marginTop: "5vh" }}
		>
			<div className="col-md-7">
				<div
					className="card border-0 shadow-lg rounded-4 overflow-hidden"
					style={{
						background: "rgba(255,255,255,0.95)",
						backdropFilter: "blur(10px)",
						minWidth: "500px"
					}}
				>
					<div className="card-body p-5">
						<div className="text-center mb-4">
							<div
								className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
								style={{
									width: "64px",
									height: "64px",
									background:
										"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
								}}
							>
								<span style={{ fontSize: "32px" }}>🔐</span>
							</div>
							<h3 className="fw-bold mb-2">Welcome Back</h3>
							<p className="text-muted">Sign in to your account</p>
						</div>

						<form onSubmit={submit}>
							{err && (
								<div
									className="alert alert-danger border-0 rounded-3"
									role="alert"
								>
									<strong>⚠️</strong> {err}
								</div>
							)}

							<div className="mb-4">
								<label className="form-label fw-semibold text-dark">
									Email Address
								</label>
								<input
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									className="form-control form-control-lg border-2 rounded-3"
									type="email"
									placeholder="you@example.com"
									required
									style={{ padding: "12px 16px" }}
								/>
							</div>

							<div className="mb-4">
								<label className="form-label fw-semibold text-dark">
									Password
								</label>
								<input
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className="form-control form-control-lg border-2 rounded-3"
									type="password"
									placeholder="••••••••"
									required
									style={{ padding: "12px 16px" }}
								/>
							</div>

							<button
								className="btn btn-lg w-100 text-white fw-semibold rounded-3 mb-3"
								style={{
									background:
										"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
									padding: "12px",
									border: "none",
									boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
								}}
								disabled={loading}
							>
								{loading ? (
									<span>
										<span
											className="spinner-border spinner-border-sm me-2"
											role="status"
											aria-hidden="true"
										></span>
										Signing in...
									</span>
								) : (
									"Sign In"
								)}
							</button>

							<div className="text-center">
								<p className="text-muted mb-0">
									Don't have an account?{" "}
									<Link
										to="/register"
										className="text-decoration-none fw-semibold"
										style={{ color: "#667eea" }}
									>
										Sign up
									</Link>
								</p>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	);
}
