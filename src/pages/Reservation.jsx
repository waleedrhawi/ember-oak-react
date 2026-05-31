import { useState } from 'react';

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    date: '', time: '', guests: '2', occasion: '', dietary: ''
  });

  const today = new Date().toISOString().split('T')[0];
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <>
      <section className="page-hero short">
        <div className="page-hero-content">
          <p className="section-label">Secure Your Evening</p>
          <h1>Make a <em>Reservation</em></h1>
          <p>We're open Tuesday through Sunday, 6:00 PM to midnight. We recommend booking 48 hours in advance.</p>
        </div>
      </section>

      <section className="reservation-section">
        <div className="reservation-wrapper">
          <div className="res-info">
            <div className="res-info-block">
              <h3>Opening Hours</h3>
              <ul className="hours-list">
                <li><span>Tuesday – Thursday</span><span>6:00 PM – 11:00 PM</span></li>
                <li><span>Friday – Saturday</span><span>6:00 PM – 12:00 AM</span></li>
                <li><span>Sunday</span><span>6:00 PM – 10:30 PM</span></li>
                <li className="closed"><span>Monday</span><span>Closed</span></li>
              </ul>
            </div>
            <div className="res-info-block">
              <h3>Contact Us</h3>
              <p>For large groups (8+) or private dining, please call us directly.</p>
              <p className="res-phone">+961 1 234 567</p>
              <p className="res-email">reservations@emberandoak.com</p>
            </div>
            <div className="res-info-block">
              <h3>Good to Know</h3>
              <ul className="info-list">
                <li>🕐 Tables held for 15 minutes</li>
                <li>👶 Children welcome before 9PM</li>
                <li>🐾 No pets inside</li>
                <li>💳 All major cards accepted</li>
                <li>♿ Wheelchair accessible</li>
              </ul>
            </div>
          </div>

          <div className="res-form-wrap">
            {!submitted ? (
              <>
                <div className="res-form-header">
                  <h2>Book Your Table</h2>
                  <p>Fill in the details below and we'll confirm your reservation within 2 hours.</p>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name *</label>
                      <input id="firstName" name="firstName" type="text" required value={form.firstName} onChange={handleChange} placeholder="Rami" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name *</label>
                      <input id="lastName" name="lastName" type="text" required value={form.lastName} onChange={handleChange} placeholder="Khalil" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="rami@example.com" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+961 ..." />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date">Date *</label>
                      <input id="date" name="date" type="date" required min={today} value={form.date} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="time">Time *</label>
                      <select id="time" name="time" required value={form.time} onChange={handleChange}>
                        <option value="">Select a time</option>
                        {['18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30','22:00'].map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="guests">Number of Guests *</label>
                      <select id="guests" name="guests" required value={form.guests} onChange={handleChange}>
                        {[1,2,3,4,5,6,7].map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                        <option value="8+">8+ (call us)</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="occasion">Occasion</label>
                      <select id="occasion" name="occasion" value={form.occasion} onChange={handleChange}>
                        <option value="">None / Regular</option>
                        <option value="birthday">Birthday</option>
                        <option value="anniversary">Anniversary</option>
                        <option value="business">Business Dinner</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="dietary">Dietary Requirements / Special Requests</label>
                    <textarea id="dietary" name="dietary" value={form.dietary} onChange={handleChange} placeholder="Allergies, dietary restrictions, special setup..." rows={3}></textarea>
                  </div>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                    style={{ width: '100%', border: 'none', cursor: 'pointer', fontSize: '0.78rem', letterSpacing: '0.12em' }}
                  >
                    {loading ? 'Submitting...' : 'Confirm Reservation'}
                  </button>
                </form>
              </>
            ) : (
              <div className="res-success visible">
                <div className="success-icon">🕯️</div>
                <h3>Reservation Received</h3>
                <p>Thank you, {form.firstName}. We've received your request for {form.guests} {Number(form.guests) === 1 ? 'guest' : 'guests'} on {form.date} at {form.time}.</p>
                <p>A confirmation will be sent to {form.email} within 2 hours.</p>
                <p style={{ marginTop: '0.5rem' }}>We look forward to welcoming you.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
