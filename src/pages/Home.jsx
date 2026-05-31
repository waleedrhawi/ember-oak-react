import { Link } from 'react-router-dom';

import heroBg from '../assets/images/hero.jpg';
import dishLamb from '../assets/images/dish-lamb.jpg';
import dishCauliflower from '../assets/images/dish-cauliflower.jpg';
import dishTartare from '../assets/images/dish-tartare.jpg';
import dishFondant from '../assets/images/dish-fondant.jpg';
import aboutImg from '../assets/images/story-main.jpg';

const dishes = [
  { id: 1, large: true, tag: "Chef's Signature", name: 'Oak-Smoked Lamb Rack', desc: 'Slow-roasted over oak wood, served with pomegranate jus, charred leek, and herb-butter potatoes.', price: '$48', img: dishLamb },
  { id: 2, tag: 'Seasonal', name: 'Ember Cauliflower', desc: 'Whole roasted, tahini, pine nuts, golden raisins.', price: '$24', img: dishCauliflower },
  { id: 3, tag: 'Fan Favourite', name: 'Wagyu Beef Tartare', desc: 'Hand-cut, truffle oil, cured yolk, toasted sourdough.', price: '$36', img: dishTartare },
  { id: 4, tag: 'Dessert', name: 'Dark Chocolate Fondant', desc: 'Molten centre, orange blossom cream, salted caramel.', price: '$18', img: dishFondant },
];

const strips = [
  { icon: '🔥', title: 'Wood-Fire Kitchen', sub: 'Every dish kissed by live flame' },
  { icon: '🌿', title: 'Seasonal Menu', sub: 'Rotating with the finest local produce' },
  { icon: '🍷', title: 'Curated Wine List', sub: 'Lebanese & international labels' },
  { icon: '✨', title: 'Private Dining', sub: 'Exclusive rooms for special occasions' },
];

const testimonials = [
  { text: '"The lamb rack was unlike anything I\'ve tasted in Beirut. The smokiness, the presentation, the service — an absolute 10."', author: '— Nour A., Beirut' },
  { text: '"We hosted our anniversary dinner here. Chef Rami personally came out to greet us. The fondant alone is worth the trip."', author: '— Karim & Lara M.', featured: true },
  { text: '"Flew in from Dubai and made a reservation the same day. The wine pairing recommendations were impeccable."', author: '— Sarah T., Dubai' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${heroBg})` }}></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="hero-sub">Est. 2018 · Beirut, Lebanon</p>
          <h1 className="hero-title">Where Fire<br /><em>Meets Flavour</em></h1>
          <p className="hero-desc">A dining experience rooted in the art of wood-fire cooking, seasonal ingredients, and timeless Lebanese hospitality.</p>
          <div className="hero-actions">
            <Link to="/reservation" className="btn-primary">Reserve a Table</Link>
            <Link to="/menu" className="btn-ghost">Explore Menu</Link>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      <section className="strip">
        {strips.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
            <div className="strip-item">
              <span className="strip-icon">{item.icon}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.sub}</p>
              </div>
            </div>
            {i < strips.length - 1 && <div className="strip-divider"></div>}
          </div>
        ))}
      </section>

      <section className="dishes" id="dishes">
        <div className="section-label">From Our Kitchen</div>
        <h2 className="section-title">Signature <em>Dishes</em></h2>
        <div className="dishes-grid">
          {dishes.map(d => (
            <div key={d.id} className={`dish-card${d.large ? ' large' : ''}`}>
              <div className="dish-img" style={{ backgroundImage: `url(${d.img})` }}></div>
              <div className="dish-info">
                <span className="dish-tag">{d.tag}</span>
                <h3>{d.name}</h3>
                <p>{d.desc}</p>
                <span className="dish-price">{d.price}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="dishes-cta">
          <Link to="/menu" className="btn-outline">View Full Menu →</Link>
        </div>
      </section>

      <section className="about-teaser">
        <div className="about-img-wrap">
          <div className="about-img" style={{ backgroundImage: `url(${aboutImg})` }}></div>
          <div className="about-img-accent"></div>
        </div>
        <div className="about-text">
          <div className="section-label">Our Story</div>
          <h2 className="section-title">Passion on <em>Every Plate</em></h2>
          <p>Ember & Oak was born from a simple obsession — fire. Head Chef Rami Khalil spent a decade mastering wood-fire techniques across Europe before returning to Beirut to share that craft with his homeland.</p>
          <p>We believe great food is about restraint, respect for ingredients, and the primal magic of an open flame. Every dish tells a story of where it came from and the hands that shaped it.</p>
          <Link to="/about" className="btn-outline">Meet The Team →</Link>
        </div>
      </section>

      <section className="testimonials">
        <div className="section-label">Guests Say</div>
        <h2 className="section-title">Experiences <em>Remembered</em></h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className={`testimonial-card${t.featured ? ' featured' : ''}`}>
              <div className="stars">★★★★★</div>
              <p>{t.text}</p>
              <span className="testimonial-author">{t.author}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="reserve-banner">
        <div className="reserve-banner-content">
          <p className="section-label" style={{ color: 'var(--gold-light)' }}>Book Your Evening</p>
          <h2>Ready for an<br /><em>Unforgettable Night?</em></h2>
          <p>We welcome guests Tuesday through Sunday, from 6:00 PM to midnight. Private dining available upon request.</p>
          <Link to="/reservation" className="btn-primary">Make a Reservation</Link>
        </div>
      </section>
    </>
  );
}
