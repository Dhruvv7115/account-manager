import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Register() {
	const [email, setEmail] = useState("");
	const [fullName, setFullName] = useState("");
	const [password, setPassword] = useState("");
	const [confirm, setConfirm] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const { register } = useAuth();
	const nav = useNavigate();

	const submit = (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		if (!email || !password) return setError("Email and password required");
		if (password !== confirm) return setError("Passwords do not match");
		if (password.length < 6)
			return setError("Password must be at least 6 characters");

		setLoading(true);
		setTimeout(() => {
			const res = register({ email, password, fullName });
			setLoading(false);
			if (!res.success) return setError("Registration failed");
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
						minWidth: "500px",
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
								<span style={{ fontSize: "32px" }}>✨</span>
							</div>
							<h3 className="fw-bold mb-2">Create Account</h3>
							<p className="text-muted">Join us today and get started</p>
						</div>

						<form onSubmit={submit}>
							{error && (
								<div
									className="alert alert-danger border-0 rounded-3"
									role="alert"
								>
									<strong>⚠️</strong> {error}
								</div>
							)}

							<div className="mb-3">
								<label className="form-label fw-semibold text-dark">
									Full Name
								</label>
								<input
									value={fullName}
									onChange={(e) => setFullName(e.target.value)}
									className="form-control form-control-lg border-2 rounded-3"
									placeholder="John Doe (optional)"
									style={{ padding: "12px 16px" }}
								/>
							</div>

							<div className="mb-3">
								<label className="form-label fw-semibold text-dark">
									Email Address
								</label>
								<input
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									type="email"
									className="form-control form-control-lg border-2 rounded-3"
									placeholder="you@example.com"
									required
									style={{ padding: "12px 16px" }}
								/>
							</div>

							<div className="mb-3">
								<label className="form-label fw-semibold text-dark">
									Password
								</label>
								<input
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									type="password"
									className="form-control form-control-lg border-2 rounded-3"
									placeholder="Minimum 6 characters"
									required
									minLength={6}
									style={{ padding: "12px 16px" }}
								/>
								<small className="text-muted">
									Must be at least 6 characters
								</small>
							</div>

							<div className="mb-4">
								<label className="form-label fw-semibold text-dark">
									Confirm Password
								</label>
								<input
									value={confirm}
									onChange={(e) => setConfirm(e.target.value)}
									type="password"
									className="form-control form-control-lg border-2 rounded-3"
									placeholder="Re-enter password"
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
										Creating account...
									</span>
								) : (
									"Create Account"
								)}
							</button>

							<div className="text-center">
								<p className="text-muted mb-0">
									Already have an account?{" "}
									<Link
										to="/login"
										className="text-decoration-none fw-semibold"
										style={{ color: "#667eea" }}
									>
										Sign in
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
