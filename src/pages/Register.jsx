import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell.jsx";
import { getSession, register } from "../lib/auth.js";
import { DEPARTMENTS } from "../lib/data.js";
import { label, useI18n } from "../lib/i18n.jsx";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: DEPARTMENTS[0],
    password: "",
    confirm: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (getSession()) return <Navigate to="/dashboard" replace />;

  function update(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  function onSubmit(event) {
    event.preventDefault();
    if (form.name.trim().length < 2) {
      setError("enterName");
      return;
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      setError("invalidEmail");
      return;
    }
    if (form.password.length < 8) {
      setError("passwordShort");
      return;
    }
    if (form.password !== form.confirm) {
      setError("passwordMismatch");
      return;
    }
    const result = register(form);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate("/dashboard");
  }

  return (
    <AuthShell>
      <div className="auth-card">
        <p className="eyebrow">{t("joinWorkspace")}</p>
        <h2>{t("createTitle")}</h2>
        <p className="lede">{t("createLede")}</p>
        <form className="form" onSubmit={onSubmit} noValidate>
          <label className="field">
            <span>{t("fullName")}</span>
            <input
              name="name"
              autoComplete="name"
              placeholder={t("namePlaceholder")}
              value={form.name}
              onChange={update("name")}
            />
          </label>
          <label className="field">
            <span>{t("workEmail")}</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder={t("emailPlaceholder")}
              value={form.email}
              onChange={update("email")}
            />
          </label>
          <label className="field">
            <span>{t("department")}</span>
            <select
              name="department"
              value={form.department}
              onChange={update("department")}
            >
              {DEPARTMENTS.map((department) => (
                <option key={department} value={department}>
                  {label(department)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>{t("password")}</span>
            <span className="pw-wrap">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="new-password"
                placeholder={t("passwordHint")}
                value={form.password}
                onChange={update("password")}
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
          <label className="field">
            <span>{t("confirmPassword")}</span>
            <input
              type={showPassword ? "text" : "password"}
              name="confirm"
              autoComplete="new-password"
              placeholder={t("repeatPassword")}
              value={form.confirm}
              onChange={update("confirm")}
            />
          </label>
          {error ? (
            <p className="form-error" role="alert">
              {t(error)}
            </p>
          ) : null}
          <button className="btn" type="submit">
            {t("createAccount")}
          </button>
        </form>
        <p className="switch">
          {t("alreadyAccount")} <Link to="/login">{t("signIn")}</Link>
        </p>
      </div>
    </AuthShell>
  );
}
