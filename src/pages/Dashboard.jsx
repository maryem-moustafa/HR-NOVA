import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import HiringFlow from "../features/hiring/HiringFlow.jsx";
import { hiredPeople } from "../features/hiring/data.js";
import MailPanel from "../features/mail/MailPanel.jsx";
import LatenessPanel from "../features/lateness/LatenessPanel.jsx";
import { LATE_TODAY } from "../features/lateness/data.js";
import PermissionsPanel from "../features/permissions/PermissionsPanel.jsx";
import { countPendingPermissions } from "../features/permissions/data.js";
import VacationsPanel from "../features/vacations/VacationsPanel.jsx";
import { countPendingVacations } from "../features/vacations/data.js";
import { getSession, logout } from "../lib/auth.js";
import {
  ATTENDANCE,
  HEADCOUNT_TREND,
  HIRING_FLOW,
  LEAVE_DAYS,
  sampleWorkspace,
} from "../lib/data.js";
import {
  colorAt,
  ColumnChart,
  DonutChart,
  FunnelChart,
  GroupedColumns,
  HorizontalBars,
  TrendChart,
} from "../components/Charts.jsx";
import { LanguageToggle, useI18n } from "../lib/i18n.jsx";

const SECTIONS = [
  { id: "overview", label: "navOverview" },
  { id: "people", label: "navPeople" },
  { id: "leave", label: "navLeave" },
  { id: "hiring", label: "navHiring" },
  { id: "permissions", label: "navPermissions" },
  { id: "vacations", label: "navVacations" },
  { id: "lateness", label: "navLateness" },
  { id: "email", label: "navEmail" },
];

function greetingKey() {
  const hour = new Date().getHours();
  if (hour < 12) return "goodMorning";
  if (hour < 17) return "goodAfternoon";
  return "goodEvening";
}

function initials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();
}

function countBy(items, key) {
  const counts = new Map();
  items.forEach((item) => {
    const label = item[key];
    counts.set(label, (counts.get(label) || 0) + 1);
  });
  return [...counts.entries()].map(([label, value], index) => ({
    label,
    value,
    color: colorAt(index),
  }));
}

function ChartCard({ title, text, children }) {
  return (
    <article className="card">
      <div className="card-head">
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      </div>
      {children}
    </article>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { t, label, lang } = useI18n();
  const user = getSession();
  const [section, setSection] = useState("overview");
  const [permissionPending, setPermissionPending] = useState(countPendingPermissions);
  const [vacationPending, setVacationPending] = useState(countPendingVacations);
  const [staffVersion, setStaffVersion] = useState(0);
  const workspace = useMemo(() => {
    const base = sampleWorkspace();
    const extras = hiredPeople().filter(
      (person) => !base.people.some((item) => item.email === person.email || item.id === person.id),
    );
    return { ...base, people: [...base.people, ...extras] };
  }, [staffVersion]);
  const onPermissionCount = useCallback((count) => {
    setPermissionPending((current) => (current === count ? current : count));
  }, []);
  const onVacationCount = useCallback((count) => {
    setVacationPending((current) => (current === count ? current : count));
  }, []);

  const departments = countBy(workspace.people, "dept").map((item) => ({
    ...item,
    label: label(item.label),
  }));
  const locations = countBy(workspace.people, "location").map((item) => ({
    ...item,
    label: label(item.label),
  }));
  const leaveStatus = countBy(workspace.leaves, "status").map((item) => ({
    ...item,
    label: label(item.label),
    color:
      item.label === "approved" ? "#1f8a4c" : item.label === "declined" ? "#d14343" : "#2f6fed",
  }));
  const leaveTypes = countBy(workspace.leaves, "type").map((item) => ({
    ...item,
    label: label(item.label),
  }));
  const roles = workspace.roles.map((role, index) => ({
    label: label(role.title),
    value: role.applicants,
    color: colorAt(index),
  }));

  const pending = workspace.leaves.filter((item) => item.status === "pending").length;
  const away = workspace.people.filter((person) => person.status === "On leave").length;
  const openRoles = workspace.roles.filter((role) => role.status === "Open").length;

  const today = new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  function signOut() {
    logout();
    navigate("/login");
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="side-brand">
          <img className="logo-side" src="/hr-nova-mark.png" alt="HR Nova" />
          <span>{t("humanResources")}</span>
        </div>
        <nav className="nav" aria-label={t("dashboard")}>
          {SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={section === item.id ? "active" : ""}
              aria-current={section === item.id ? "true" : undefined}
              onClick={() => setSection(item.id)}
            >
              {t(item.label)}
              {item.id === "leave" && pending > 0 ? <em>{pending}</em> : null}
              {item.id === "permissions" && permissionPending > 0 ? <em>{permissionPending}</em> : null}
              {item.id === "vacations" && vacationPending > 0 ? <em>{vacationPending}</em> : null}
              {item.id === "lateness" ? <em>{LATE_TODAY.length}</em> : null}
            </button>
          ))}
        </nav>
        <div className="side-foot">
          <span className="avatar md" aria-hidden="true">
            {initials(user.name)}
          </span>
          <div>
            <strong>{label(user.name)}</strong>
            <span>{label(user.title)}</span>
          </div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">{today}</p>
            <h2>
              {t(greetingKey())}
              {lang === "ar" ? "، " : ", "}
              {label(user.name.split(" ")[0])}
            </h2>
          </div>
          <div className="top-actions">
            <LanguageToggle />
            <button type="button" className="btn-small" onClick={signOut}>
              {t("signOut")}
            </button>
          </div>
        </header>

        <div className="content">
          {section === "overview" ? (
            <>
              <section className="kpis" aria-label={t("summary")}>
                <article className="kpi">
                  <span>{t("headcount")}</span>
                  <strong>{workspace.people.length}</strong>
                  <em>{t("peopleInCompany")}</em>
                </article>
                <article className="kpi">
                  <span>{t("pendingLeave")}</span>
                  <strong>{pending}</strong>
                  <em>{t("waitingDecision")}</em>
                </article>
                <article className="kpi">
                  <span>{t("openRoles")}</span>
                  <strong>{openRoles}</strong>
                  <em>{t("currentlyHiring")}</em>
                </article>
                <article className="kpi">
                  <span>{t("away")}</span>
                  <strong>{away}</strong>
                  <em>{t("markedOnLeave")}</em>
                </article>
              </section>
              <section className="chart-grid">
                <ChartCard title={t("attendance")} text={t("attendanceText")}>
                  <TrendChart points={ATTENDANCE.map((item) => ({ ...item, label: label(item.label) }))} />
                </ChartCard>
                <ChartCard title={t("hiresExits")} text={t("hiresExitsText")}>
                  <GroupedColumns
                    rows={HEADCOUNT_TREND.map((item) => ({ ...item, label: label(item.label) }))}
                    aKey="hires"
                    bKey="exits"
                    aName={t("hires")}
                    bName={t("exits")}
                  />
                </ChartCard>
              </section>
            </>
          ) : null}

          {section === "people" ? (
            <section className="chart-grid">
              <ChartCard title={t("headcountByTeam")} text={t("headcountByTeamText")}>
                <DonutChart segments={departments} centerLabel={t("people")} />
              </ChartCard>
              <ChartCard title={t("wherePeopleWork")} text={t("wherePeopleWorkText")}>
                <HorizontalBars rows={locations} />
              </ChartCard>
            </section>
          ) : null}

          {section === "leave" ? (
            <section className="chart-grid">
              <ChartCard title={t("leaveRequests")} text={t("leaveRequestsText")}>
                <DonutChart segments={leaveStatus} centerLabel={t("requests")} />
              </ChartCard>
              <ChartCard title={t("leaveTypes")} text={t("leaveTypesText")}>
                <ColumnChart series={leaveTypes} />
              </ChartCard>
              <ChartCard title={t("timeOffDays")} text={t("timeOffDaysText")}>
                <ColumnChart series={LEAVE_DAYS.map((item) => ({ ...item, label: label(item.label) }))} />
              </ChartCard>
            </section>
          ) : null}

          {section === "hiring" ? (
            <>
              <section className="chart-grid">
                <ChartCard title={t("hiringPipeline")} text={t("hiringPipelineText")}>
                  <FunnelChart steps={HIRING_FLOW.map((item) => ({ ...item, label: label(item.label) }))} />
                </ChartCard>
                <ChartCard title={t("applicantsByRole")} text={t("applicantsByRoleText")}>
                  <HorizontalBars rows={roles} />
                </ChartCard>
              </section>
              <HiringFlow onEmployeesChange={() => setStaffVersion((value) => value + 1)} />
            </>
          ) : null}

          {section === "permissions" ? (
            <PermissionsPanel people={workspace.people} onPendingChange={onPermissionCount} />
          ) : null}

          {section === "vacations" ? (
            <VacationsPanel people={workspace.people} onPendingChange={onVacationCount} />
          ) : null}

          {section === "lateness" ? <LatenessPanel /> : null}

          {section === "email" ? <MailPanel people={workspace.people} sender={user} /> : null}
        </div>
      </div>
    </div>
  );
}
