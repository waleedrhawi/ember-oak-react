import { Link } from 'react-router-dom';

import storyMain from '../assets/images/story-main.jpg';
import storySm from '../assets/images/story-sm.jpg';
import teamRami from '../assets/images/team-rami.jpg';
import teamLara from '../assets/images/team-lara.jpg';
import teamMarc from '../assets/images/team-marc.jpg';

const team = [
  { name: 'Rami Khalil', role: 'Head Chef & Co-Founder', bio: "A decade abroad, a lifetime of learning. Rami's cooking is instinctive, fire-forward, and deeply Lebanese at its core.", img: teamRami },
  { name: 'Lara Saad', role: 'Co-Founder & General Manager', bio: "Lara is the heartbeat of the restaurant. Hospitality is not a job for her — it's a language she speaks fluently.", img: teamLara },
  { name: 'Marc Atallah', role: 'Head Sommelier', bio: 'A certified sommelier with a specialty in Lebanese and South French wines. Marc will find you the perfect bottle every time.', img: teamMarc },
];

const values = [
  { num: '01', title: 'Fire First', text: 'Every protein, every vegetable — if it can meet flame, it will. We believe fire adds a dimension no other technique can replicate.' },
  { num: '02', title: 'Local Roots', text: "We source from Lebanese farms, fishermen, and growers. Supporting local is not a trend for us — it's a commitment." },
  { num: '03', title: 'No Waste', text: 'Every trim, every bone, every peel has a purpose. Our kitchen operates on a near-zero food waste philosophy.' },
  { num: '04', title: 'Genuine Hospitality', text: 'We treat every guest like a friend coming home. The table is a sacred space — we never forget that.' },
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-content">
          <p className="section-label">Who We Are</p>
          <h1>Our <em>Story</em></h1>
          <p>A restaurant born from fire, friendship, and a relentless love of good food.</p>
        </div>
      </section>

      <section className="story-section">
        <div className="story-grid">
          <div className="story-text">
            <div className="section-label">The Beginning</div>
            <h2 className="section-title">From a Single <em>Flame</em></h2>
            <p>Ember & Oak opened its doors in 2018 in the vibrant neighbourhood of Mar Mikhael, Beirut. What started as a small passion project by Chef Rami Khalil and his business partner Lara Saad quickly became one of the city's most beloved dining destinations.</p>
            <p>Rami spent over a decade working in Michelin-starred kitchens across Lyon, Copenhagen, and Barcelona before returning home with one mission: bring world-class fire cooking to the Lebanese table — without losing the soul of local cuisine.</p>
            <p>The name says it all. Ember for the primal heat of live fire. Oak for the roots, the depth, the permanence of flavour that only slow cooking over hardwood can achieve.</p>
          </div>
          <div className="story-images">
            <div className="story-img-main" style={{ backgroundImage: `url(${storyMain})` }}></div>
            <div className="story-img-sm" style={{ backgroundImage: `url(${storySm})` }}></div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="section-label">The People</div>
        <h2 className="section-title">Meet the <em>Team</em></h2>
        <div className="team-grid">
          {team.map(m => (
            <div key={m.name} className="team-card">
              <div className="team-img" style={{ backgroundImage: `url(${m.img})` }}></div>
              <div className="team-info">
                <h3>{m.name}</h3>
                <span className="team-role">{m.role}</span>
                <p>{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="values-section">
        <div className="values-content">
          <div className="section-label">What We Believe</div>
          <h2 className="section-title">Our <em>Philosophy</em></h2>
          <div className="values-grid">
            {values.map(v => (
              <div key={v.num} className="value-item">
                <div className="value-number">{v.num}</div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="reserve-banner">
        <div className="reserve-banner-content">
          <p className="section-label" style={{ color: 'var(--gold-light)' }}>Come Experience It</p>
          <h2>A Table is<br /><em>Waiting for You</em></h2>
          <p>We'd love to share our story with you in person. Reserve your evening with us.</p>
          <Link to="/reservation" className="btn-primary">Make a Reservation</Link>
        </div>
      </section>
    </>
  );
}
