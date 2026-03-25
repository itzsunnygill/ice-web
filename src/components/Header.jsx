import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IceCream } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <header>
      <nav>
        <Link to="/" className="logo">
          <IceCream style={{ verticalAlign: 'middle', marginRight: '8px' }} size={32} />
          Scoop Haven
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/#flavors">Flavors</Link></li>
          <li><Link to="/custom-cake">Custom Cake</Link></li>
          <li><Link to="/gift-card">Gift Cards</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <Link to="/#order" className="cta-button">Order Now</Link>
      </nav>
    </header>
  );
};

export default Header;
