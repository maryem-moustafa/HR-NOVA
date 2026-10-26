import { useEffect, useMemo, useState } from "react";
import { loadSent, openMailDraft, saveSent } from "./data.js";
import { getLang, useI18n } from "../../lib/i18n.jsx";

export default function MailPanel({ people, sender }) {
  const { t, label } = useI18n();
  const teams = useMemo(
    () => ["All teams", ...new Set(people.map((person) => person.dept))],
    [people],
  );
  const [sent, setSent] = useState(loadSent);
  const [team, setTeam] = useState("All teams");
  const [selected, setSelected] = useState([]);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    saveSent(sent);
  }, [sent]);

  const visible = people.filter((person) => team === "All teams" || person.dept === team);

  function toggle(id) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function selectVisible() {
    setSelected((current) => [...new Set([...current, ...visible.map((person) => person.id)])]);
  }

  function submit(event) {
    event.preventDefault();
    const recipients = people.filter((person) => selected.includes(person.id) && person.email);
    if (recipients.length === 0) {
      setError("chooseOne");
      return;
    }
    if (subject.trim().length < 2) {
      setError("addSubject");
      return;
    }
    if (body.trim().length < 2) {
      setError("writeMessage");
      return;
    }
    const message = body.trim();
    const title = subject.trim();
    openMailDraft({
      to: recipients.map((person) => person.email),
      subject: title,
      body: `${message}\n\n— ${label(sender.name)}, ${label(sender.title)}`,
    });
    setSent((current) => [
      {
        id: crypto.randomUUID(),
        to: recipients.map((person) => ({ name: person.name, email: person.email })),
        subject: title,
        body: message,
        sentAt: new Date().toISOString(),
      },
      ...current,
    ]);
    setSubject("");
    setBody("");
    setSelected([]);
    setError("");
    setNotice("emailOpened");
  }

  return (
    <section className="card feature">
      <div className="card-head">
        <div>
          <h3>{t("emailTitle")}</h3>
          <p>{t("emailText")}</p>
        </div>
      </div>

      {notice ? <p className="banner">{t(notice)}</p> : null}

      <form className="mail-form" onSubmit={submit}>
        <div className="mail-pick">
          <div className="mail-pick-head">
            <label>
              {t("team")}
              <select value={team} onChange={(event) => setTeam(event.target.value)}>
                {teams.map((item) => (
                  <option key={item} value={item}>
                    {label(item)}
                  </option>
                ))}
              </select>
            </label>
            <div className="row-actions">
              <button type="button" className="btn-ghost" onClick={selectVisible}>
                {t("selectShown")}
              </button>
              <button type="button" className="btn-ghost" onClick={() => setSelected([])}>
                {t("clear")}
              </button>
            </div>
          </div>
          <div className="mail-people" role="group" aria-label={t("employees")}>
            {visible.map((person) => {
              const checked = selected.includes(person.id);
              const mark = person.name
                .split(" ")
                .slice(0, 2)
                .map((part) => part[0] || "")
                .join("")
                .toUpperCase();
              return (
                <label key={person.id} className={checked ? "mail-person selected" : "mail-person"}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(person.id)}
                  />
                  <span className="mail-avatar" aria-hidden="true">
                    {mark}
                  </span>
                  <span className="mail-person-copy">
                    <strong>{label(person.name)}</strong>
                    <em>
                      {label(person.role)}
                      {person.dept ? ` · ${label(person.dept)}` : ""}
                    </em>
                    <span className="mail-address">{person.email}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>
        <label>
          {t("subject")}
          <input
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            placeholder={t("subjectPlaceholder")}
          />
        </label>
        <label>
          {t("message")}
          <textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder={t("messagePlaceholder")}
            rows={6}
          />
        </label>
        <div className="req-actions">
          {error ? <p className="form-error">{t(error)}</p> : <span />}
          <button className="btn-small" type="submit">
            {t("sendEmail")}
          </button>
        </div>
      </form>

      <h3 className="mail-sent-title">{t("sent")}</h3>
      {sent.length === 0 ? (
        <p className="empty">{t("noEmails")}</p>
      ) : (
        <ul className="stack">
          {sent.map((item) => (
            <li key={item.id} className="mail-sent">
              <strong>{item.subject}</strong>
              <span>
                {t("sentMeta", { names: item.to.map((person) => label(person.name)).join(getLang() === "ar" ? "، " : ", ") })}
                {" · "}
                {new Date(item.sentAt).toLocaleString(getLang() === "ar" ? "ar-EG" : "en-GB", {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
