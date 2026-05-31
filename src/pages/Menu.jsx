import { useState } from 'react';

import imgBurrata from '../assets/images/menu-burrata.jpg';
import imgTartare from '../assets/images/dish-tartare.jpg';
import imgScallops from '../assets/images/menu-scallops.jpg';
import imgLamb from '../assets/images/dish-lamb.jpg';
import imgCauliflower from '../assets/images/dish-cauliflower.jpg';
import imgSeabass from '../assets/images/menu-seabass.jpg';
import imgShortrib from '../assets/images/menu-shortrib.jpg';
import imgFondant from '../assets/images/dish-fondant.jpg';
import imgKnafeh from '../assets/images/menu-knafeh.jpg';
import imgTart from '../assets/images/menu-tart.jpg';
import imgWine from '../assets/images/menu-wine.jpg';
import imgArak from '../assets/images/menu-arak.jpg';

const menuItems = [
  { id: 1, category: 'starters', tag: 'Starter', name: 'Burrata & Heirloom Tomatoes', price: '$18', desc: 'Creamy burrata, roasted cherry tomatoes, basil oil, aged balsamic, grilled sourdough.', badge: 'Vegetarian', badgeClass: '', img: imgBurrata },
  { id: 2, category: 'starters', tag: 'Starter', name: 'Wagyu Beef Tartare', price: '$36', desc: "Hand-cut wagyu, truffle oil, cured egg yolk, capers, Dijon, toasted sourdough soldiers.", badge: "Chef's Pick", badgeClass: 'signature', img: imgTartare },
  { id: 3, category: 'starters', tag: 'Starter', name: 'Seared Scallops', price: '$32', desc: 'Pan-seared diver scallops, cauliflower purée, crispy capers, lemon brown butter.', badge: '', img: imgScallops },
  { id: 4, category: 'mains', tag: 'Main', name: 'Oak-Smoked Lamb Rack', price: '$48', desc: 'Wood-fire roasted, pomegranate jus, charred leek, herb-butter fingerling potatoes.', badge: 'Signature', badgeClass: 'signature', img: imgLamb },
  { id: 5, category: 'mains', tag: 'Main', name: 'Ember Cauliflower', price: '$24', desc: 'Whole roasted head, tahini cream, toasted pine nuts, golden raisins, pomegranate molasses.', badge: 'Vegetarian', img: imgCauliflower },
  { id: 6, category: 'mains', tag: 'Main', name: 'Wood-Grilled Sea Bass', price: '$44', desc: 'Whole fish, chermoula marinade, charred lemon, olive oil, wild herbs.', badge: '', img: imgSeabass },
  { id: 7, category: 'mains', tag: 'Main', name: 'Short Rib Braise', price: '$52', desc: '48-hour braised, bone marrow jus, truffle mash, roasted shallots.', badge: 'Signature', badgeClass: 'signature', img: imgShortrib },
  { id: 8, category: 'desserts', tag: 'Dessert', name: 'Dark Chocolate Fondant', price: '$18', desc: 'Molten centre, orange blossom cream, salted caramel ice cream.', badge: '', img: imgFondant },
  { id: 9, category: 'desserts', tag: 'Dessert', name: 'Knafeh Revisited', price: '$16', desc: 'Crispy shredded pastry, rose-water ashta, pistachio crumb, orange blossom syrup.', badge: 'Lebanese', badgeClass: 'signature', img: imgKnafeh },
  { id: 10, category: 'desserts', tag: 'Dessert', name: 'Seasonal Fruit Tart', price: '$14', desc: 'Buttery pastry shell, vanilla crème pâtissière, glazed seasonal fruits.', badge: '', img: imgTart },
  { id: 11, category: 'drinks', tag: 'Drink', name: 'Lebanese Red Selection', price: '$16', desc: 'Ask your sommelier about our rotating selection of Chateau Musar, Ixsir, and Massaya.', badge: '', img: imgWine },
  { id: 12, category: 'drinks', tag: 'Drink', name: 'Signature Arak Cocktail', price: '$12', desc: 'House arak, fresh lemon, mint, ice, a hint of rose water.', badge: 'House Special', badgeClass: 'signature', img: imgArak },
];

const tabs = ['all', 'starters', 'mains', 'desserts', 'drinks'];

export default function Menu() {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? menuItems : menuItems.filter(m => m.category === filter);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-content">
          <p className="section-label">Seasonal Offerings</p>
          <h1>Our <em>Menu</em></h1>
          <p>Crafted from the finest local and imported ingredients, our menu changes with the seasons to honour nature's rhythm.</p>
        </div>
      </section>

      <section className="menu-section">
        <div className="menu-tabs">
          {tabs.map(t => (
            <button key={t} className={`tab-btn${filter === t ? ' active' : ''}`} onClick={() => setFilter(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <div className="menu-grid">
          {visible.map(item => (
            <div key={item.id} className="menu-item">
              <div className="menu-item-img" style={{ backgroundImage: `url(${item.img})` }}></div>
              <div className="menu-item-body">
                <span className="menu-tag">{item.tag}</span>
                <div className="menu-item-header">
                  <h3>{item.name}</h3>
                  <span className="menu-price">{item.price}</span>
                </div>
                <p>{item.desc}</p>
                {item.badge && <span className={`menu-badge ${item.badgeClass || ''}`}>{item.badge}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
