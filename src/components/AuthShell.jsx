import { LanguageToggle, useI18n } from "../lib/i18n.jsx";

export default function AuthShell({ children }) {
  const { t } = useI18n();

  return (
    <div className="auth">
      <aside className="auth-brand">
        <img className="logo-side" src="/hr-nova-mark.png" alt="HR Nova" />
        <div className="brand-copy">
          <p className="eyebrow light">{t("humanResources")}</p>
          <h1>{t("brandTitle")}</h1>
          <p>{t("brandText")}</p>
        </div>
        <ul className="brand-points">
          <li>{t("pointDirectory")}</li>
          <li>{t("pointLeave")}</li>
          <li>{t("pointAway")}</li>
        </ul>
      </aside>
      <main className="auth-panel">
        <div className="auth-frame">
          <LanguageToggle />
          {children}
        </div>
      </main>
    </div>
  );
}
