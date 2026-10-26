import { useEffect, useState } from "react";
import RequestRow from "../requests/RequestRow.jsx";
import { formatDate } from "../requests/format.js";
import { useI18n } from "../../lib/i18n.jsx";
import {
  PERMISSION_KINDS,
  loadPermissions,
  savePermissions,
} from "./data.js";

const FILTERS = ["pending", "approved", "declined", "all"];

export default function PermissionsPanel({ people, onPendingChange }) {
  const { t, label: translate } = useI18n();
  const [items, setItems] = useState(loadPermissions);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("pending");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [draft, setDraft] = useState({
    personId: people[0]?.id || "",
    kind: PERMISSION_KINDS[0],
    date: "2026-10-26",
    hours: "1",
    reason: "",
  });

  useEffect(() => {
    savePermissions(items);
    onPendingChange?.(items.filter((item) => item.status === "pending").length);
  }, [items, onPendingChange]);

  const visible = items.filter((item) => (filter === "all" ? true : item.status === filter));

  function decide(id, status, note) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status, decisionNote: note } : item,
      ),
    );
    setNotice(status === "approved" ? "permissionAccepted" : "permissionDeclined");
  }

  function submit(event) {
    event.preventDefault();
    const person = people.find((item) => item.id === draft.personId);
    if (!person) {
      setError("chooseEmployee");
      return;
    }
    if (!draft.date) {
      setError("chooseDate");
      return;
    }
    if (draft.reason.trim().length < 2) {
      setError("addReason");
      return;
    }
    const request = {
      id: crypto.randomUUID(),
      name: person.name,
      dept: person.dept,
      kind: draft.kind,
      date: draft.date,
      hours: Number(draft.hours),
      reason: draft.reason.trim(),
      status: "pending",
    };
    setItems((current) => [request, ...current]);
    setDraft((current) => ({ ...current, reason: "" }));
    setError("");
    setOpen(false);
    setFilter("pending");
    setNotice("permissionSent");
  }

  return (
    <section className="card feature">
      <div className="card-head">
        <div>
          <h3>{t("permissionsTitle")}</h3>
          <p>{t("permissionsText")}</p>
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
                  {translate(person.name)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("permissionType")}
            <select
              value={draft.kind}
              onChange={(event) => setDraft({ ...draft, kind: event.target.value })}
            >
              {PERMISSION_KINDS.map((kind) => (
                <option key={kind} value={kind}>
                  {translate(kind)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("date")}
            <input
              type="date"
              value={draft.date}
              onChange={(event) => setDraft({ ...draft, date: event.target.value })}
            />
          </label>
          <label>
            {t("hours")}
            <select
              value={draft.hours}
              onChange={(event) => setDraft({ ...draft, hours: event.target.value })}
            >
              <option value="1">{t("hours1")}</option>
              <option value="2">{t("hours2")}</option>
              <option value="3">{t("hours3")}</option>
            </select>
          </label>
          <label className="req-wide">
            {t("reason")}
            <input
              value={draft.reason}
              onChange={(event) => setDraft({ ...draft, reason: event.target.value })}
              placeholder={t("reasonPlaceholder")}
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

      <div className="segmented" role="tablist" aria-label={t("permissionStatus")}>
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {translate(item)}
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
              title={`${translate(item.name)} · ${translate(item.kind)}`}
              meta={`${translate(item.dept)} · ${formatDate(item.date)} · ${t("hoursShort", { n: item.hours })} · ${translate(item.reason)}`}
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
