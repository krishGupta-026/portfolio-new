import { MailIcon, PhoneIcon, MapPinIcon, SendIcon } from './Icons';
import { CONTACT_INFO } from '../data/portfolioData';

const contactStyle = `
  .contact { background: var(--bg2); padding: 100px 60px; }

  .contact-inner {
    max-width: 1000px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1.8fr; gap: 60px; align-items: start;
  }

  /* ── Contact info column ── */
  .contact-info   { display: flex; flex-direction: column; gap: 20px; }
  .contact-item   { display: flex; align-items: center; gap: 16px; }
  .contact-icon {
    width: 48px; height: 48px; border-radius: 12px; flex-shrink: 0;
    background: rgba(0,229,255,0.08); border: 1px solid rgba(0,229,255,0.2);
    display: flex; align-items: center; justify-content: center; color: var(--cyan);
  }
  .contact-icon svg        { width: 20px; height: 20px; }
  .contact-item-label      { font-size: 0.8rem; color: var(--gray); margin-bottom: 3px; }
  .contact-item-val        { font-weight: 700; color: var(--white); font-size: 0.97rem; }

  /* ── Contact sub-title ── */
  .contact-subtitle {
    text-align: center; color: var(--gray);
    margin-top: -40px; margin-bottom: 60px;
  }

  /* ── Form card ── */
  .contact-form {
    background: var(--card-bg); border: 1px solid var(--border);
    border-radius: 20px; padding: 36px;
  }
  .form-row {
    display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;
  }
  .form-group          { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
  .form-group label    { font-size: 0.85rem; color: var(--gray); }
  .form-group input,
  .form-group textarea {
    background: var(--bg3); border: 1px solid rgba(255,255,255,0.1);
    color: var(--white); border-radius: 10px; padding: 13px 16px;
    font-size: 0.92rem; font-family: 'Syne', sans-serif;
    outline: none; resize: none; transition: border-color 0.2s;
  }
  .form-group input:focus,
  .form-group textarea:focus  { border-color: var(--cyan); }
  .form-group input::placeholder,
  .form-group textarea::placeholder { color: rgba(255,255,255,0.2); }
  .form-group textarea { min-height: 130px; }

  .btn-send {
    width: 50%; background: var(--cyan); color: #000; border: none;
    padding: 15px; border-radius: 10px; font-weight: 800; font-size: 1rem;
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 9px;
    font-family: 'Syne', sans-serif; transition: background 0.2s, transform 0.15s;
  }
  .btn-send:hover { background: var(--cyan-dim); transform: scale(1.02); }
  .btn-send svg   { width: 18px; height: 18px; }

  @media (max-width: 900px) {
    .contact        { padding: 80px 24px; }
    .contact-inner  { grid-template-columns: 1fr; }
    .form-row       { grid-template-columns: 1fr; }
  }
`;

// Map data keys to icon components
const ICON_MAP = {
  email:    <MailIcon />,
  phone:    <PhoneIcon />,
  location: <MapPinIcon />,
};

export default function Contact() {
  return (
    <>
      <style>{contactStyle}</style>

      <section className="contact" id="contact">
        <p className="section-label reveal">// get in touch</p>
        <h2 className="section-title reveal">Let's work <span className="accent">together</span></h2>
        <p className="contact-subtitle reveal">
          Have a project in mind? I'd love to hear about it. Drop me a message and let's create something amazing.
        </p>

        <div className="contact-inner">

          {/* ── Contact details ── */}
          <div className="contact-info reveal-left">
            {CONTACT_INFO.map((item) => (
              <div key={item.key} className="contact-item">
                <div className="contact-icon">{ICON_MAP[item.key]}</div>
                <div>
                  <p className="contact-item-label">{item.label}</p>
                  <p className="contact-item-val">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ── Message form ── */}
          <div className="contact-form reveal-right">
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" />
              </div>
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea placeholder="Tell me about your project..." />
            </div>

            <button className="btn-send">
              <SendIcon /> Send Message
            </button>
          </div>

        </div>
      </section>
    </>
  );
}
