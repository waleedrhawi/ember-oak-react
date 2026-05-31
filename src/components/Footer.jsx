import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">Ember <span>&</span> Oak</div>
          <p>Fine dining rooted in fire, flavour, and Lebanese soul.</p>
        </div>
        <div className="footer-links">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/reservation">Reservations</Link></li>
          </ul>
        </div>
        <div className="footer-contact">
          <h4>Find Us</h4>
          <p>Mar Mikhael Street, Beirut</p>
          <p>+961 1 234 567</p>
          <p>hello@emberandoak.com</p>
          <div className="footer-hours"><strong>Hours:</strong> Tue – Sun, 6PM – 12AM</div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Ember & Oak. All rights reserved.</p>
        <p>Designed with ❤️ in Beirut</p>
      </div>
    </footer>
  );
}
