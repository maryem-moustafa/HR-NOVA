import { useEffect, useState } from "react";
import { DEPARTMENTS } from "../../lib/data.js";
import { useI18n } from "../../lib/i18n.jsx";
import { HIRING_STEPS, LOCATIONS, loadCandidates, nextStep, saveCandidates, workEmailFromName } from "./data.js";

export default function HiringFlow({ onEmployeesChange }) {
  const { t, label } = useI18n();
  const [candidates, setCandidates] = useState(loadCandidates);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(null);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState({ name: "", role: "Senior Engineer" });
  const [profile, setProfile] = useState(null);
  const [profileError, setProfileError] = useState("");

  useEffect(() => {
    saveCandidates(candidates);
  }, [candidates]);

  function setStep(id, step) {
    setCandidates((current) =>
      current.map((candidate) =>
        candidate.id === id ? { ...candidate, step, rejected: false } : candidate,
      ),
    );
    setNotice({ key: "stepNow", step });
  }

  function advance(candidate) {
    const step = nextStep(candidate.step);
    setStep(candidate.id, step);
  }

  function reject(candidate) {
    setCandidates((current) =>
      current.map((item) => (item.id === candidate.id ? { ...item, rejected: true } : item)),
    );
    setNotice({ key: "rejectedNotice", name: candidate.name });
  }

  function submit(event) {
    event.preventDefault();
    if (draft.name.trim().length < 2 || draft.role.trim().length < 2) {
      setError("nameRoleRequired");
      return;
    }
    setCandidates((current) => [
      {
        id: crypto.randomUUID(),
        name: draft.name.trim(),
        role: draft.role.trim(),
        step: "Applied",
        rejected: false,
      },
      ...current,
    ]);
    setDraft({ name: "", role: "Senior Engineer" });
    setError("");
    setOpen(false);
    setNotice({ key: "addedApplied" });
  }

  function openEmployee(candidate) {
    const saved = candidate.employee;
    setProfile({
      id: candidate.id,
      name: saved?.name || candidate.name,
      role: saved?.role || candidate.role,
      dept: saved?.dept || DEPARTMENTS[1],
      location: saved?.location || LOCATIONS[0],
      started: saved?.started || "2026-11-01",
      email: saved?.email || "",
    });
    setProfileError("");
  }

  function createEmail() {
    const email = workEmailFromName(profile.name);
    if (!email) {
      setProfileError("emailFromName");
      return;
    }
    setProfile((current) => ({ ...current, email }));
    setProfileError("");
  }

  function saveEmployee(event) {
    event.preventDefault();
    const email = profile.email.trim().toLowerCase();
    if (profile.name.trim().length < 2 || profile.role.trim().length < 2) {
      setProfileError("nameRoleRequired");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setProfileError("emailInvalid");
      return;
    }
    if (!profile.location) {
      setProfileError("chooseLocation");
      return;
    }
    if (!profile.started) {
      setProfileError("chooseStart");
      return;
    }
    const employee = {
      name: profile.name.trim(),
      role: profile.role.trim(),
      dept: profile.dept,
      location: profile.location,
      started: profile.started,
      email,
    };
    setCandidates((current) =>
      current.map((item) =>
        item.id === profile.id ? { ...item, name: employee.name, role: employee.role, employee } : item,
      ),
    );
    setProfile(null);
    setNotice({ key: "employeeSaved", name: employee.name });
    onEmployeesChange?.();
  }

  return (
    <>
      <section className="card">
        <div className="card-head">
          <div>
            <h3>{t("candidateSteps")}</h3>
            <p>{t("candidateStepsText")}</p>
          </div>
          <button type="button" className="btn-small" onClick={() => setOpen((value) => !value)}>
            {open ? t("close") : t("addCandidate")}
          </button>
        </div>
        {notice ? (
          <p className="banner">{t(notice.key, { step: label(notice.step), name: label(notice.name) })}</p>
        ) : null}
        {open ? (
          <form className="req-form" onSubmit={submit}>
            <label>
              {t("name")}
              <input
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                placeholder={t("candidateName")}
              />
            </label>
            <label>
              {t("role")}
              <input
                value={draft.role}
                onChange={(event) => setDraft({ ...draft, role: event.target.value })}
                placeholder={t("roleApplied")}
              />
            </label>
            <div className="req-actions">
              {error ? <p className="form-error">{t(error)}</p> : <span />}
              <button className="btn-small" type="submit">
                {t("addToApplied")}
              </button>
            </div>
          </form>
        ) : null}
        <ul className="stack">
          {candidates.map((candidate) => {
            const stepIndex = HIRING_STEPS.indexOf(candidate.step);
            const hired = !candidate.rejected && candidate.step === "Hired";
            return (
              <li key={candidate.id} className="hire-card">
                <div className="hire-head">
                  <div>
                    <strong>{label(candidate.name)}</strong>
                    <span>
                      {label(candidate.role)} · {candidate.rejected ? label("Rejected") : label(candidate.step)}
                      {candidate.employee?.email ? ` · ${candidate.employee.email}` : ""}
                    </span>
                  </div>
                  <div className="row-actions">
                    {hired ? (
                      <button type="button" className="btn-small" onClick={() => openEmployee(candidate)}>
                        {candidate.employee ? t("editEmployee") : t("addEmployee")}
                      </button>
                    ) : null}
                    {!candidate.rejected && candidate.step !== "Hired" ? (
                      <button type="button" className="btn-small" onClick={() => advance(candidate)}>
                        {t("nextStep")}
                      </button>
                    ) : null}
                    {!candidate.rejected ? (
                      <button type="button" className="btn-ghost" onClick={() => reject(candidate)}>
                        {t("reject")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn-ghost"
                        onClick={() => setStep(candidate.id, candidate.step || "Applied")}
                      >
                        {t("reopen")}
                      </button>
                    )}
                  </div>
                </div>
                <div className="step-track" role="group" aria-label={t("hiringStep", { name: label(candidate.name) })}>
                  {HIRING_STEPS.map((step, index) => {
                    const state = candidate.rejected
                      ? ""
                      : index < stepIndex
                        ? "done"
                        : index === stepIndex
                          ? "active"
                          : "";
                    return (
                      <button
                        key={step}
                        type="button"
                        className={state}
                        aria-current={state === "active" ? "step" : undefined}
                        onClick={() => setStep(candidate.id, step)}
                      >
                        {label(step)}
                      </button>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      {profile ? (
        <div
          className="modal-back"
          onClick={(event) => {
            if (event.target === event.currentTarget) setProfile(null);
          }}
        >
          <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="employee-title">
            <div className="card-head">
              <div>
                <h3 id="employee-title">{t("employeeTitle")}</h3>
                <p>{t("employeeText")}</p>
              </div>
              <button type="button" className="btn-ghost" onClick={() => setProfile(null)}>
                {t("close")}
              </button>
            </div>
            <form className="mail-form" onSubmit={saveEmployee}>
              <label>
                {t("name")}
                <input
                  value={profile.name}
                  onChange={(event) => setProfile({ ...profile, name: event.target.value })}
                />
              </label>
              <label>
                {t("role")}
                <input
                  value={profile.role}
                  onChange={(event) => setProfile({ ...profile, role: event.target.value })}
                />
              </label>
              <label>
                {t("department")}
                <select
                  value={profile.dept}
                  onChange={(event) => setProfile({ ...profile, dept: event.target.value })}
                >
                  {DEPARTMENTS.map((item) => (
                    <option key={item} value={item}>
                      {label(item)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("location")}
                <select
                  value={profile.location}
                  onChange={(event) => setProfile({ ...profile, location: event.target.value })}
                >
                  {LOCATIONS.map((item) => (
                    <option key={item} value={item}>
                      {label(item)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("startDate")}
                <input
                  type="date"
                  value={profile.started}
                  onChange={(event) => setProfile({ ...profile, started: event.target.value })}
                />
              </label>
              <label>
                {t("workEmail")}
                <input
                  type="email"
                  value={profile.email}
                  onChange={(event) => setProfile({ ...profile, email: event.target.value })}
                  placeholder="name@nove.hr"
                />
              </label>
              <div className="req-actions">
                {profileError ? <p className="form-error">{t(profileError)}</p> : <span />}
                <div className="row-actions">
                  <button type="button" className="btn-ghost" onClick={createEmail}>
                    {t("createEmail")}
                  </button>
                  <button className="btn-small" type="submit">
                    {t("saveEmployee")}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
