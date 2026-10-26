import { useEffect, useState } from "react";
import RequestRow from "../requests/RequestRow.jsx";
import { dayCount, formatDate } from "../requests/format.js";
import { dayText, useI18n } from "../../lib/i18n.jsx";
import { VACATION_KINDS, loadVacations, saveVacations } from "./data.js";

const FILTERS = ["pending", "approved", "declined", "all"];

export default function VacationsPanel({ people, onPendingChange }) {
  const { t, label } = useI18n();
  const [items, setItems] = useState(loadVacations);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("pending");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [draft, setDraft] = useState({
    personId: people[0]?.id || "",
    kind: VACATION_KINDS[0],
    from: "2026-11-01",
    to: "2026-11-03",
  });

  useEffect(() => {
    saveVacations(items);
    onPendingChange?.(items.filter((item) => item.status === "pending").length);
  }, [items, onPendingChange]);

  const visible = items.filter((item) => (filter === "all" ? true : item.status === filter));

  function decide(id, status, note) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status, decisionNote: note } : item,
      ),
    );
    setNotice(status === "approved" ? "vacationAccepted" : "vacationDeclined");
  }

  function submit(event) {
    event.preventDefault();
    const person = people.find((item) => item.id === draft.personId);
    const days = dayCount(draft.from, draft.to);
    if (!person) {
      setError("chooseEmployee");
      return;
    }
    if (!draft.from || !draft.to || days < 1) {
      setError("badDates");
      return;
    }
    const request = {
      id: crypto.randomUUID(),
      name: person.name,
      dept: person.dept,
      kind: draft.kind,
      from: draft.from,
      to: draft.to,
      days,
      status: "pending",
    };
    setItems((current) => [request, ...current]);
    setError("");
    setOpen(false);
    setFilter("pending");
    setNotice("vacationSent");
  }

  return (
    <section className="card feature">
      <div className="card-head">
        <div>
          <h3>{t("vacationsTitle")}</h3>
          <p>{t("vacationsText")}</p>
        </div>
        <button type="button" className="btn-small" onClick={() => setOpen((value) => !value)}>
          {open ? t("close") : t("sendRequest")}
        </button>
      </div>

      {notice ? <p className="banner">{t(notice)}</p> : null}

      {open ? (
        <form className="req-form" onSubmit={submit}>
          <label>
            {t("employee")}
            <select
              value={draft.personId}
              onChange={(event) => setDraft({ ...draft, personId: event.target.value })}
            >
              {people.map((person) => (
                <option key={person.id} value={person.id}>
                  {label(person.name)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("vacationType")}
            <select
              value={draft.kind}
              onChange={(event) => setDraft({ ...draft, kind: event.target.value })}
            >
              {VACATION_KINDS.map((kind) => (
                <option key={kind} value={kind}>
                  {label(kind)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("from")}
            <input
              type="date"
              value={draft.from}
              onChange={(event) => setDraft({ ...draft, from: event.target.value })}
            />
          </label>
          <label>
            {t("to")}
            <input
              type="date"
              value={draft.to}
              onChange={(event) => setDraft({ ...draft, to: event.target.value })}
            />
          </label>
          <div className="req-actions">
            {error ? <p className="form-error">{t(error)}</p> : <span />}
            <button className="btn-small" type="submit">
              {t("submitRequest")}
            </button>
          </div>
        </form>
      ) : null}

      <div className="segmented" role="tablist" aria-label={t("vacationStatus")}>
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {label(item)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty">{t("nothingHere")}</p>
      ) : (
        <ul className="stack">
          {visible.map((item) => (
            <RequestRow
              key={item.id}
              title={`${label(item.name)} · ${label(item.kind)}`}
              meta={`${label(item.dept)} · ${formatDate(item.from)} – ${formatDate(item.to)} · ${dayText(item.days)}`}
              status={item.status}
              note={item.decisionNote}
              onDecide={(status, note) => decide(item.id, status, note)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
