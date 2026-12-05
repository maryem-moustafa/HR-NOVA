import { Link, useParams } from "react-router-dom";
import PublicShell, {
  BriefcaseIcon,
  BuildingIcon,
  ChevronIcon,
  ClockIcon,
  PinIcon,
} from "../components/PublicShell.jsx";
import { findJob } from "../features/careers/jobs.js";

export default function JobDetails() {
  const { id } = useParams();
  const job = findJob(id);

  if (!job) {
    return (
      <PublicShell>
        <img className="page-shape shape-job" src="/star-2.png" alt="" />
        <section className="job-missing">
          <h1>This role is not open</h1>
          <Link to="/careers" className="pub-btn">
            Back to Careers
          </Link>
        </section>
      </PublicShell>
    );
  }

  const facts = [
    { label: "Department", value: job.short, icon: <BuildingIcon /> },
    { label: "Location", value: job.location, icon: <PinIcon /> },
    { label: "Job Type", value: job.type, icon: <ClockIcon /> },
  ];

  return (
    <PublicShell>
      <img className="page-shape shape-job" src="/star-2.png" alt="" />
      <article className="job-page">
        <Link to="/careers" className="back-link">
          <ChevronIcon /> Back to Careers
        </Link>

        <header className="job-banner">
          <span className="job-icon">
            <BriefcaseIcon />
          </span>
          <div>
            <h1>{job.title}</h1>
            <p>
              {job.department}
              <span>{job.location}</span>
            </p>
          </div>
          <Link to="/login" className="pub-btn">
            Apply Now <ChevronIcon />
          </Link>
        </header>

        <div className="fact-bar">
          {facts.map((fact) => (
            <section className="fact-card" key={fact.label}>
              <span>{fact.icon}</span>
              <div>
                <p>{fact.label}</p>
                <strong>{fact.value}</strong>
              </div>
            </section>
          ))}
        </div>

        <section className="job-copy">
          <h2>Job Description</h2>
          <p>{job.description}</p>
          <h2>Key Responsibilities</h2>
          <ul>
            {job.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>Requirements</h2>
          <ul>
            {job.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </article>
    </PublicShell>
  );
}
