import { useEffect, useState } from "react";
import { SHIFT_START, loadLate, saveLate } from "./data.js";
import { useI18n } from "../../lib/i18n.jsx";

export default function LatenessPanel() {
  const { t, label } = useI18n();
  const [items, setItems] = useState(loadLate);
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const late = [...items].sort(
    (a, b) => Number(a.excused) - Number(b.excused) || b.minutes - a.minutes,
  );
  const average = Math.round(late.reduce((sum, item) => sum + item.minutes, 0) / late.length);
  const withoutPermission = late.filter((item) => !item.excused).length;
  const maxMinutes = Math.max(...late.map((item) => item.minutes));

  useEffect(() => {
    saveLate(items);
  }, [items]);

  function openNote(id) {
    setEditing(id);
    setDraft("");
    setError("");
  }

  function confirm(event, id) {
    event.preventDefault();
    if (draft.trim().length < 2) {
      setError("permissionNoteError");
      return;
    }
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, excused: true, permissionNote: draft.trim() } : item,
      ),
    );
    setEditing(null);
    setDraft("");
    setError("");
  }

  return (
    <div className="feature">
      <section className="kpis" aria-label={t("latenessSummary")}>
        <article className="kpi">
          <span>{t("lateToday")}</span>
          <strong>{late.length}</strong>
          <em>{t("arrivedAfter", { time: SHIFT_START })}</em>
        </article>
        <article className="kpi">
          <span>{t("averageDelay")}</span>
          <strong>{average}</strong>
          <em>{t("minutes")}</em>
        </article>
        <article className="kpi">
          <span>{t("noPermission")}</span>
          <strong>{withoutPermission}</strong>
          <em>{t("noPermissionText")}</em>
        </article>
      </section>

      <section className="card">
        <div className="card-head">
          <div>
            <h3>{t("whoIsLate")}</h3>
            <p>{t("lateOrder")}</p>
          </div>
        </div>
        <ul className="stack">
          {late.map((item) => (
            <li key={item.id} className="late-row">
              <div>
                <strong>{label(item.name)}</strong>
                <span>
                  {t("lateMeta", {
                    dept: label(item.dept),
                    time: item.arrived,
                    minutes: item.minutes,
                  })}
                </span>
              </div>
              <span className={`pill ${item.excused ? "approved" : "pending"}`}>
                {item.excused ? t("withPermission") : t("noPermission")}
              </span>
              <div className="late-meter" aria-hidden="true">
                <span style={{ width: `${(item.minutes / maxMinutes) * 100}%` }} />
              </div>
              {item.permissionNote ? (
                <p className="req-saved-note">
                  {t("notePrefix")} {label(item.permissionNote)}
                </p>
              ) : null}
              {!item.excused && editing !== item.id ? (
                <div className="row-actions">
                  <button type="button" className="btn-small" onClick={() => openNote(item.id)}>
                    {t("withPermission")}
                  </button>
                </div>
              ) : null}
              {editing === item.id ? (
                <form className="req-decide" onSubmit={(event) => confirm(event, item.id)}>
                  <label>
                    {t("whyPermission")}
                    <input
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      placeholder={t("permissionPlaceholder")}
                    />
                  </label>
                  {error ? <p className="form-error">{t(error)}</p> : null}
                  <div className="row-actions">
                    <button className="btn-small" type="submit">
                      {t("save")}
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => {
                        setEditing(null);
                        setDraft("");
                        setError("");
                      }}
                    >
                      {t("cancel")}
                    </button>
                  </div>
                </form>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
