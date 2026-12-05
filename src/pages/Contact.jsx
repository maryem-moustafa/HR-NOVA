import { useState } from "react";
import PublicShell from "../components/PublicShell.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <PublicShell>
      <img className="page-shape shape-contact-a" src="/star-2.png" alt="" />
      <img className="page-shape shape-contact-b" src="/star-2.png" alt="" />
      <section className="jobs-wrap decor-page">
        <section className="jobs-hero">
          <h1>Contact</h1>
          <p>We would like to hear from you</p>
        </section>

        <div className="contact-layout">
          <section className="contact-card">
            <h2>Send a message</h2>
            <form className="contact-form" onSubmit={onSubmit}>
              <label>
                Name
                <input name="name" type="text" required placeholder="Your name" />
              </label>
              <label>
                Email
                <input name="email" type="email" required placeholder="you@email.com" />
              </label>
              <label>
                Message
                <textarea name="message" required placeholder="How can we help?" />
              </label>
              <button className="pub-btn" type="submit">
                Send Message
              </button>
            </form>
            {sent ? <p className="contact-note">Thanks. We received your message.</p> : null}
          </section>

          <aside className="contact-card">
            <h2>Reach us</h2>
            <p className="contact-detail">
              <span>Email</span>
              <strong>hello@nove.hr</strong>
            </p>
            <p className="contact-detail">
              <span>Location</span>
              <strong>Cairo, Egypt</strong>
            </p>
          </aside>
        </div>
      </section>
    </PublicShell>
  );
}
