import { useState } from "react";

// PLACEHOLDERS: replace with your real details.
const EMAIL = "hello@tiarael.com";
// const WHATSAPP = "447000000000"; // country code + number, no "+" or spaces
// const INSTAGRAM = "tiaraelfashion";

const TOPICS = [
  "Bespoke order",
  "Bridal consultation",
  "Ready to wear",
  "Something else",
];

const css = `
.contact{background:var(--cream);padding:56px 20px 96px}
.contact__inner{max-width:1100px;margin:0 auto}
.contact__title{margin:0 0 16px;text-align:center;font-family:var(--font-serif);font-weight:400;
  font-size:clamp(34px,9vw,56px);line-height:1.2;color:#1d2150}
.contact__lead{max-width:560px;margin:0 auto 48px;text-align:center;font-size:18px;line-height:1.7;color:#6f6a66}
.contact__grid{display:grid;gap:40px}
.contact__info{display:grid;gap:20px;align-content:start}
.contact__card{padding:22px 24px;border-radius:14px;background:#fff}
.contact__card h2{margin:0 0 6px;font-family:var(--font-serif);font-weight:500;font-size:22px}
.contact__card a,.contact__card p{margin:0;font-size:17px;line-height:1.6;color:#6f6a66}
.contact__card a{text-decoration:underline;text-underline-offset:3px}
.contact__card a:hover{color:var(--ink)}
.contact__form{padding:28px 24px;border-radius:14px;background:#fff;display:grid;gap:18px}
.field{display:grid;gap:6px}
.field label{font-size:15px;font-weight:600;color:var(--ink)}
.field input,.field select,.field textarea{width:100%;padding:14px;border:1.5px solid #ddd5cf;border-radius:8px;
  font:inherit;font-size:17px;color:var(--ink);background:#fff}
.field textarea{min-height:140px;resize:vertical}
.field input:focus,.field select:focus,.field textarea:focus{outline:none;border-color:var(--pink-dark);
  box-shadow:0 0 0 3px rgba(220,163,180,.3)}
.contact__submit{padding:16px 24px;border:0;border-radius:999px;background:var(--ink);color:#fff;
  font:inherit;font-size:18px;font-weight:500;cursor:pointer;transition:background .2s}
.contact__submit:hover{background:#2c232c}
.contact__status{margin:0;min-height:1.4em;font-size:15px;color:#6f6a66}
@media (min-width:900px){
  .contact{padding:80px 40px 120px}
  .contact__grid{grid-template-columns:5fr 7fr;gap:56px;align-items:start}
  .contact__form{padding:36px}
}
`;

export default function Contact() {
  const [status, setStatus] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const subject = `${d.topic} enquiry from ${d.name}`;
    const body = `Name: ${d.name}\nPhone: ${d.phone || "-"}\nEmail: ${d.email}\n\n${d.message}`;
    setStatus("Opening your email app…");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact">
      <style>{css}</style>
      <div className="contact__inner">
        <h1 className="contact__title">Contact Us</h1>
        <p className="contact__lead">
          Planning a special moment? Tell us about it and we will get back to
          you within two working days.
        </p>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__card">
              <h2>Email</h2>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            {/* <div className="contact__card">
              <h2>WhatsApp</h2>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
              >
                Chat with us
              </a>
            </div>
            <div className="contact__card">
              <h2>Instagram</h2>
              <a
                href={`https://instagram.com/${INSTAGRAM}`}
                target="_blank"
                rel="noreferrer"
              >
                @{INSTAGRAM}
              </a>
            </div> */}
            <div className="contact__card">
              <h2>Studio</h2>
              <p>United Kingdom. Appointments by booking only.</p>
            </div>
          </div>

          <form className="contact__form" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="c-name">Full name</label>
              <input
                id="c-name"
                name="name"
                type="text"
                autoComplete="name"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input
                id="c-email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="c-phone">Phone (optional)</label>
              <input id="c-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div className="field">
              <label htmlFor="c-topic">What is this about?</label>
              <select id="c-topic" name="topic" defaultValue={TOPICS[0]}>
                {TOPICS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="c-message">Message</label>
              <textarea id="c-message" name="message" required />
            </div>
            <button type="submit" className="contact__submit">
              Send enquiry
            </button>
            <p className="contact__status" role="status">
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
