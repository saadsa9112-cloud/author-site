import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { RevealMask, RevealUp } from './Reveal';

export default function EventsAndNewsletter({ events, brand }) {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <section id="events" className="section">
      <div className="container events-news-grid">
        <div>
          <RevealUp>
            <span className="eyebrow">{events.eyebrow}</span>
          </RevealUp>
          <RevealMask delay={0.08}>
            <h2 className="section-heading">{events.heading}</h2>
          </RevealMask>

          <div className="events-list">
            {(events.items || []).map((ev, idx) => (
              <RevealUp key={idx} delay={0.08 + idx * 0.08}>
                <div className="event-row">
                  <div>
                    <div className="event-date">{ev.date}</div>
                    <div className="event-city">{ev.city}</div>
                  </div>
                  <div>
                    <div className="event-title">{ev.title}</div>
                    <div className="event-venue">{ev.venue}</div>
                  </div>
                </div>
              </RevealUp>
            ))}
          </div>
        </div>

        <RevealUp delay={0.2}>
          <div className="newsletter-box">
            <span className="eyebrow">
              <Mail size={12} style={{ marginRight: 2 }} />
              Private Reader’s Circle
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2.1rem',
                fontWeight: 400,
                lineHeight: 1.15,
                marginTop: 14,
              }}
            >
              Receive Dispatches &amp; Early Chapters
            </h3>
            <p
              style={{
                color: 'var(--muted)',
                fontSize: '0.94rem',
                marginTop: 12,
                lineHeight: 1.7,
              }}
            >
              Quiet letters from {brand.name} — new release announcements, signed
              collector editions, and unreleased passages straight to your inbox.
            </p>

            {joined ? (
              <div className="newsletter-success">
                Welcome to the Reader’s Circle. You will receive the next letter when a
                new chapter opens.
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.name@example.com"
                  className="newsletter-input"
                  aria-label="Email address"
                />
                <button type="submit" className="btn-gold" style={{ width: '100%' }}>
                  <Send size={14} />
                  Join the Circle
                </button>
                <span className="newsletter-note">
                  No spam. Only rare seasonal notes · {brand.email}
                </span>
              </form>
            )}
          </div>
        </RevealUp>
      </div>
    </section>
  );
}
