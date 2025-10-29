import React, { useState } from "react";
import { useAuth } from "../AuthContext";

export default function Profile() {
	const { user, updateProfile } = useAuth();
	const [fullName, setFullName] = useState<string>(user?.fullName || "");
	const [password, setPassword] = useState("");
	const [msg, setMsg] = useState<string | null>(null);
	const [err, setErr] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const submit = (e: React.FormEvent) => {
		e.preventDefault();
		setErr(null);
		setMsg(null);
		setLoading(true);

		setTimeout(() => {
			const payload: any = { email: user?.email, fullName };
			if (password) payload.password = password;
			const res = updateProfile(payload);
			setLoading(false);

			if (!res.success)
				return setErr(res?.message || "Failed to update profile");
			setMsg("Profile updated successfully");
			setPassword("");
			setTimeout(() => setMsg(null), 3000);
		}, 500);
	};

	return (
		<div
			className="row justify-content-center"
			style={{ marginTop: "3vh" }}
		>
			<div className="col-md-8 col-lg-7">
				<div
					className="card border-0 shadow-lg rounded-4 overflow-hidden"
					style={{
						background: "rgba(255,255,255,0.95)",
						backdropFilter: "blur(10px)",
					}}
				>
					<div
						className="card-header border-0 text-white p-4"
						style={{
							background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
						}}
					>
						<div className="d-flex align-items-center gap-3">
							<div
								className="rounded-circle bg-white d-flex align-items-center justify-content-center"
								style={{ width: "56px", height: "56px", fontSize: "28px" }}
							>
								👤
							</div>
							<div>
								<h4 className="mb-1 fw-bold">My Account</h4>
								<p className="mb-0 opacity-90">{user?.email}</p>
							</div>
						</div>
					</div>

					<div className="card-body p-5">
						<form onSubmit={submit}>
							{err && (
								<div
									className="alert alert-danger border-0 rounded-3 d-flex align-items-center"
									role="alert"
								>
									<span className="me-2">⚠️</span>
									<span>{err}</span>
								</div>
							)}

							{msg && (
								<div
									className="alert alert-success border-0 rounded-3 d-flex align-items-center"
									role="alert"
								>
									<span className="me-2">✅</span>
									<span>{msg}</span>
								</div>
							)}

							<div className="mb-4">
								<label className="form-label fw-semibold text-dark">
									Email Address
								</label>
								<input
									className="form-control form-control-lg border-2 rounded-3 bg-light"
									value={user?.email}
									disabled
									style={{ padding: "12px 16px" }}
								/>
								<small className="text-muted">Email cannot be changed</small>
							</div>

							<div className="mb-4">
								<label className="form-label fw-semibold text-dark">
									Full Name
								</label>
								<input
									value={fullName}
									onChange={(e) => setFullName(e.target.value)}
									className="form-control form-control-lg border-2 rounded-3"
									placeholder="Enter your full name"
									style={{ padding: "12px 16px" }}
								/>
							</div>

							<div className="mb-4">
								<label className="form-label fw-semibold text-dark">
									New Password
								</label>
								<input
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className="form-control form-control-lg border-2 rounded-3"
									type="password"
									placeholder="Leave blank to keep current password"
									minLength={6}
									style={{ padding: "12px 16px" }}
								/>
								<small className="text-muted">
									Leave blank if you don't want to change it
								</small>
							</div>

							<div className="d-flex gap-3">
								<button
									className="btn btn-lg text-white fw-semibold rounded-3 px-5"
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
											Saving...
										</span>
									) : (
										<span>💾 Save Changes</span>
									)}
								</button>

								<button
									type="button"
									className="btn btn-lg btn-outline-secondary rounded-3 px-4"
									onClick={() => {
										setFullName(user?.fullName || "");
										setPassword("");
										setErr(null);
										setMsg(null);
									}}
								>
									Cancel
								</button>
							</div>
						</form>
					</div>
				</div>

				{/* Account Info Card */}
				<div
					className="card border-0 shadow-sm rounded-4 mt-4"
					style={{ background: "rgba(255,255,255,0.9)" }}
				>
					<div className="card-body p-4">
						<h6 className="fw-bold mb-3 text-dark">Account Information</h6>
						<div className="d-flex justify-content-between py-2 border-bottom">
							<span className="text-muted">Account Status</span>
							<span className="badge bg-success rounded-pill px-3">Active</span>
						</div>
						<div className="d-flex justify-content-between py-2 border-bottom">
							<span className="text-muted">Member Since</span>
							<span className="fw-semibold">
								{new Date().toLocaleDateString()}
							</span>
						</div>
						<div className="d-flex justify-content-between py-2">
							<span className="text-muted">Last Updated</span>
							<span className="fw-semibold">
								{new Date().toLocaleDateString()}
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
