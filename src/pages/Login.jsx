import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell.jsx";
import { DEMO, getSession, login } from "../lib/auth.js";
import { label, useI18n } from "../lib/i18n.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (getSession()) return <Navigate to="/dashboard" replace />;

  function onSubmit(event) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("enterEmailPassword");
      return;
    }
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate("/dashboard");
  }

  function signInDemo() {
    const result = login(DEMO.email, DEMO.password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate("/dashboard");
  }

  return (
    <AuthShell>
      <div className="auth-card">
        <p className="eyebrow">{t("welcomeBack")}</p>
        <h2>{t("signInTitle")}</h2>
        <p className="lede">{t("signInLede")}</p>
        <form className="form" onSubmit={onSubmit} noValidate>
          <label className="field">
            <span>{t("workEmail")}</span>
            <input
              type="email"
              name="email"
              autoComplete="username"
              placeholder={t("emailPlaceholder")}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className="field">
            <span>{t("password")}</span>
            <span className="pw-wrap">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder={t("passwordPlaceholder")}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? t("hide") : t("show")}
              </button>
            </span>
          </label>
          {error ? (
            <p className="form-error" role="alert">
              {t(error)}
            </p>
          ) : null}
          <button className="btn" type="submit">
            {t("signIn")}
          </button>
        </form>
        <div className="demo">
          <div>
            <strong>{t("previewAccount")}</strong>
            <p>
              {DEMO.email}
              <br />
              {DEMO.password}
            </p>
          </div>
          <button type="button" className="btn-ghost" onClick={signInDemo}>
            {t("continueAs", { name: label(DEMO.name.split(" ")[0]) })}
          </button>
        </div>
        <p className="switch">
          {t("newToTeam")} <Link to="/register">{t("createAccount")}</Link>
        </p>
      </div>
    </AuthShell>
  );
}
