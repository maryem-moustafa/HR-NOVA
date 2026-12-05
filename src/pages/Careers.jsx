import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PublicShell, { BriefcaseIcon, ChevronIcon } from "../components/PublicShell.jsx";
import { JOBS } from "../features/careers/jobs.js";

export default function Careers() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");

  const departments = useMemo(
    () => [...new Set(JOBS.map((job) => job.department))],
    [],
  );
  const locations = useMemo(
    () => [...new Set(JOBS.map((job) => job.location))],
    [],
  );

  const results = JOBS.filter((job) => {
    const text = query.trim().toLowerCase();
    const matchesText =
      !text ||
      job.title.toLowerCase().includes(text) ||
      job.department.toLowerCase().includes(text);
    const matchesDepartment = !department || job.department === department;
    const matchesLocation = !location || job.location === location;
    return matchesText && matchesDepartment && matchesLocation;
  });

  return (
    <PublicShell>
      <img className="page-shape shape-careers" src="/star-2.png" alt="" />
      <section className="jobs-wrap">
      <section className="jobs-hero">
        <h1>Careers</h1>
        <p>Find your next opportunity</p>
      </section>

      <section className="jobs-panel">
        <form className="jobs-search" onSubmit={(event) => event.preventDefault()}>
          <label className="search-field">
            <span className="sr-only">Search jobs</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                d="m16.5 16.5 4 4"
              />
              <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <input
              type="search"
              placeholder="Search jobs"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </form>

        <p className="open-label">Open Positions</p>
        <div className="jobs-filters">
          <label>
            <span className="sr-only">Department</span>
            <select value={department} onChange={(event) => setDepartment(event.target.value)}>
              <option value="">Department</option>
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Location</span>
            <select value={location} onChange={(event) => setLocation(event.target.value)}>
              <option value="">Location</option>
              {locations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <button className="pub-btn" type="button">
            Search
          </button>
          <p className="jobs-count">
            {results.length} Job{results.length === 1 ? "" : "s"} Found
          </p>
        </div>

        <div className="job-list">
          {results.length === 0 ? (
            <p className="jobs-empty">No positions match that search.</p>
          ) : (
            results.map((job) => (
              <article className="job-row" key={job.id}>
                <span className="job-icon">
                  <BriefcaseIcon />
                </span>
                <div>
                  <h2>
                    <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                  </h2>
                  <p>
                    <BriefcaseIcon /> {job.department}
                    <span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="M12 2.8a6.2 6.2 0 0 0-6.2 6.2c0 4.5 5.4 10 5.7 10.3a.7.7 0 0 0 1 0c.3-.3 5.7-5.8 5.7-10.3A6.2 6.2 0 0 0 12 2.8Zm0 8.4a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4Z"
                        />
                      </svg>
                      {job.location}
                    </span>
                  </p>
                </div>
                <Link className="pub-btn" to={`/jobs/${job.id}`}>
                  Apply Now <ChevronIcon />
                </Link>
              </article>
            ))
          )}
        </div>
      </section>
      </section>
    </PublicShell>
  );
}
