import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

const plantsData = [
  // ===== Category 1: Air-Purifying Plants =====
  {
    category: 'Air-Purifying Plants',
    emoji: '💨',
    plants: [
      {
        id: 'ap1',
        name: 'Peace Lily',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=300&q=80',
        description: 'Elegant white blooms, thrives in low light',
      },
      {
        id: 'ap2',
        name: 'Spider Plant',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=300&q=80',
        description: 'Removes toxins, easy to propagate',
      },
      {
        id: 'ap3',
        name: 'Snake Plant',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=300&q=80',
        description: 'Nearly indestructible, purifies overnight',
      },
      {
        id: 'ap4',
        name: 'Boston Fern',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1508022713622-df2d8fb7b4cd?w=300&q=80',
        description: 'Lush fronds, natural humidifier',
      },
      {
        id: 'ap5',
        name: 'Aloe Vera',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=300&q=80',
        description: 'Medicinal gel, filters formaldehyde',
      },
      {
        id: 'ap6',
        name: 'Bamboo Palm',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=300&q=80',
        description: 'Tropical vibes, removes benzene',
      },
      {
        id: 'ap7',
        name: 'Golden Pothos',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1622384816873-12ed9d2f93b9?w=300&q=80',
        description: 'Trailing vines, NASA-approved purifier',
      },
    ],
  },

  // ===== Category 2: Tropical Beauties =====
  {
    category: 'Tropical Beauties',
    emoji: '🌺',
    plants: [
      {
        id: 'tb1',
        name: 'Monstera Deliciosa',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300&q=80',
        description: 'Iconic split leaves, statement piece',
      },
      {
        id: 'tb2',
        name: 'Bird of Paradise',
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1627227813156-9c97d87cf44b?w=300&q=80',
        description: 'Dramatic foliage, bold tropical look',
      },
      {
        id: 'tb3',
        name: 'Fiddle Leaf Fig',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1555955255-0778e35bfb0b?w=300&q=80',
        description: 'Designer favorite, large glossy leaves',
      },
      {
        id: 'tb4',
        name: 'Calathea Orbifolia',
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=300&q=80',
        description: 'Stunning striped foliage, prayer plant',
      },
      {
        id: 'tb5',
        name: 'Philodendron Brasil',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1602923668104-8f9e03e77e62?w=300&q=80',
        description: 'Variegated heart-shaped leaves',
      },
      {
        id: 'tb6',
        name: 'Anthurium',
        price: 21.99,
        image: 'https://images.unsplash.com/photo-1612965607446-25e1332775ae?w=300&q=80',
        description: 'Waxy red blooms, long-lasting beauty',
      },
      {
        id: 'tb7',
        name: 'Heliconia',
        price: 27.99,
        image: 'https://images.unsplash.com/photo-1465631624709-39ef7d75e4de?w=300&q=80',
        description: 'Lobster-claw flower, bold colors',
      },
    ],
  },

  // ===== Category 3: Succulents & Cacti =====
  {
    category: 'Succulents & Cacti',
    emoji: '🌵',
    plants: [
      {
        id: 'sc1',
        name: 'Echeveria',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=300&q=80',
        description: 'Rosette-shaped, drought tolerant',
      },
      {
        id: 'sc2',
        name: 'Zebra Cactus',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1557428894-56bcc97113fe?w=300&q=80',
        description: 'White-striped Haworthia, low light',
      },
      {
        id: 'sc3',
        name: 'Barrel Cactus',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1502809737437-1d85c7b560a3?w=300&q=80',
        description: 'Compact and architectural, minimal care',
      },
      {
        id: 'sc4',
        name: 'Jade Plant',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=300&q=80',
        description: 'Lucky money tree, lives for decades',
      },
      {
        id: 'sc5',
        name: 'String of Pearls',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1567331711402-509c12c41959?w=300&q=80',
        description: 'Cascading pearl beads, trailing beauty',
      },
      {
        id: 'sc6',
        name: 'Prickly Pear Cactus',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=300&q=80',
        description: 'Colorful pads, edible fruit',
      },
      {
        id: 'sc7',
        name: 'Agave Blue',
        price: 15.99,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80',
        description: 'Architectural spikes, desert chic',
      },
    ],
  },
];

function ProductList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const addedIds = new Set(cartItems.map((item) => item.id));

  const [activeCategory, setActiveCategory] = useState(null);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const visibleCategories = activeCategory
    ? plantsData.filter((c) => c.category === activeCategory)
    : plantsData;

  return (
    <div className="product-page">
      {/* Navbar */}
      <nav className="product-nav">
        <div className="nav-brand" onClick={() => navigate('/')}>
          🌿 Paradise Nursery
        </div>
        <div className="nav-center">
          <button
            className={`category-pill ${!activeCategory ? 'active' : ''}`}
            onClick={() => setActiveCategory(null)}
          >
            All Plants
          </button>
          {plantsData.map((cat) => (
            <button
              key={cat.category}
              className={`category-pill ${activeCategory === cat.category ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.category)}
            >
              {cat.emoji} {cat.category}
            </button>
          ))}
        </div>
        <div className="nav-right">
          <button className="nav-link" onClick={() => navigate('/')}>Home</button>
          <button className="nav-link" onClick={() => navigate('/plants')}>Plants</button>
          <button className="cart-btn" onClick={() => navigate('/cart')}>
            🛒
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </button>
        </div>
      </nav>

      {/* Header */}
      <div className="product-header">
        <h1>Our Plant Collection</h1>
        <p>Hand-picked for beauty, health, and easy care</p>
      </div>

      {/* Categories */}
      <div className="categories-wrapper">
        {visibleCategories.map((cat) => (
          <div key={cat.category} className="category-section">
            <div className="category-title">
              <span className="cat-emoji">{cat.emoji}</span>
              <h2>{cat.category}</h2>
              <span className="cat-count">{cat.plants.length} plants</span>
            </div>
            <div className="plants-grid">
              {cat.plants.map((plant) => {
                const inCart = addedIds.has(plant.id);
                return (
                  <div key={plant.id} className={`plant-card ${inCart ? 'in-cart' : ''}`}>
                    <div className="plant-img-wrapper">
                      <img src={plant.image} alt={plant.name} />
                      {inCart && <div className="in-cart-badge">✓ In Cart</div>}
                    </div>
                    <div className="plant-info">
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <div className="plant-footer">
                        <span className="price">${plant.price.toFixed(2)}</span>
                        <button
                          className={`add-btn ${inCart ? 'added' : ''}`}
                          onClick={() => handleAddToCart(plant)}
                          disabled={inCart}
                        >
                          {inCart ? '✓ Added' : '+ Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
