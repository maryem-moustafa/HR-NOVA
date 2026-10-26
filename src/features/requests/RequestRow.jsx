import { useState } from "react";
import { label, useI18n } from "../../lib/i18n.jsx";
import { statusText } from "./format.js";

export default function RequestRow({ title, meta, status, note, onDecide }) {
  const { t } = useI18n();
  const [choice, setChoice] = useState(null);
  const [draft, setDraft] = useState("");

  function confirm(event) {
    event.preventDefault();
    onDecide(choice, draft.trim());
    setChoice(null);
    setDraft("");
  }

  return (
    <li className="req-row">
      <div>
        <strong>{title}</strong>
        <span>{meta}</span>
      </div>
      <span className={`pill ${status === "approved" ? "approved" : status === "declined" ? "declined" : "pending"}`}>
        {statusText(status)}
      </span>
      {status === "pending" && !choice ? (
        <div className="row-actions">
          <button type="button" className="btn-small" onClick={() => setChoice("approved")}>
            {t("accept")}
          </button>
          <button type="button" className="btn-ghost" onClick={() => setChoice("declined")}>
            {t("decline")}
          </button>
        </div>
      ) : (
        <span />
      )}
      {note ? (
        <p className="req-saved-note">
          {t("notePrefix")} {label(note)}
        </p>
      ) : null}
      {choice ? (
        <form className="req-decide" onSubmit={confirm}>
          <label>
            {t("decisionNote")}
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={choice === "approved" ? t("noteAccepted") : t("noteDeclined")}
            />
          </label>
          <div className="row-actions">
            <button className="btn-small" type="submit">
              {choice === "approved" ? t("confirmAccept") : t("confirmDecline")}
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setChoice(null);
                setDraft("");
              }}
            >
              {t("cancel")}
            </button>
          </div>
        </form>
      ) : null}
    </li>
  );
}
