import { useState } from "react";
import Icon from "./Icon";
import { registerUser, loginUser, loginDemo } from "../utils/authStorage";
import { countWords, MAX_WORDS } from "../utils/validators";
import "./login.css";

function Login({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  }

  function validate() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (mode === "register") {
      if (form.name.trim() === "") return "Please enter your name";
      if (countWords(form.name) > MAX_WORDS) return "Name can have at most 20 words";
    }
    if (!emailPattern.test(form.email.trim())) return "Please enter a valid email";
    if (form.password.length < 6) return "Password must be at least 6 characters";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setLoading(true);
    let result;
    if (mode === "register") {
      result = await registerUser(form.name, form.email, form.password);
      if (result.ok) {
        result = await loginUser(form.email, form.password);
      }
    } else {
      result = await loginUser(form.email, form.password);
    }
    setLoading(false);
    if (result.ok) {
      onLogin(result.user);
    } else {
      setError(result.message);
    }
  }

  async function handleDemo() {
    setLoading(true);
    const result = await loginDemo();
    setLoading(false);
    if (result.ok) {
      onLogin(result.user);
    } else {
      setError(result.message);
    }
  }

  function switchMode(newMode) {
    setMode(newMode);
    setError("");
  }

  return (
    <div className="login-page">
      <div className="login-hero">
        <div className="login-brand">
          <span className="brand-mark">AS</span>
          <span className="brand-name">Agile Sprint Suite</span>
        </div>
        <h1>Run your sprints like a pro team</h1>
        <p className="login-lead">
          Plan sprints, move tasks on a live Scrum board, watch your burndown and let the risk
          score warn you before a deadline slips.
        </p>
        <ul className="login-points">
          <li><Icon name="layers" size={18} /> Drag and drop Scrum board</li>
          <li><Icon name="trend" size={18} /> Burndown and velocity analytics</li>
          <li><Icon name="shield" size={18} /> Transparent risk score with reasons</li>
          <li><Icon name="activity" size={18} /> Works fully in your browser</li>
        </ul>
        <div className="login-glow"></div>
      </div>

      <div className="login-panel">
        <div className="login-card">
          <div className="login-tabs">
            <button className={mode === "login" ? "login-tab active" : "login-tab"} onClick={() => switchMode("login")}>
              Login
            </button>
            <button className={mode === "register" ? "login-tab active" : "login-tab"} onClick={() => switchMode("register")}>
              Register
            </button>
          </div>
          <h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2>
          <p className="login-sub">
            {mode === "login" ? "Login to open your dashboard" : "It takes less than a minute"}
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {mode === "register" && (
              <div className="form-group">
                <label>Full Name</label>
                <div className="input-icon">
                  <Icon name="user" size={16} />
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" maxLength={120} />
                </div>
              </div>
            )}
            <div className="form-group">
              <label>Email</label>
              <div className="input-icon">
                <Icon name="mail" size={16} />
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
              </div>
            </div>
            <div className="form-group">
              <label>Password</label>
              <div className="input-icon">
                <Icon name="lock" size={16} />
                <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="At least 6 characters" />
              </div>
            </div>
            {error && <p className="error-text">{error}</p>}
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}
            </button>
          </form>

          <div className="login-divider"><span>or</span></div>
          <button className="btn btn-secondary btn-block" onClick={handleDemo} disabled={loading}>
            Continue with Demo Account
          </button>
          <p className="login-note">Accounts are stored only in this browser (demo login).</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
