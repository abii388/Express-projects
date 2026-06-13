import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Search, SlidersHorizontal, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Home = ({ keyword, setKeyword }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Filtering and Sorting states
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  
  // Pagination states
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        keyword,
        category: selectedCategory,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        sortBy,
        page,
        limit: 8,
      };

      const { data } = await axios.get('/api/products', { params });
      setProducts(data.products);
      setPages(data.pages);
      setPage(data.page);
      setTotalProducts(data.totalProducts);
      setCategories(['All', ...data.categories]);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error fetching products');
    } finally {
      setLoading(false);
    }
  };

  // Reset Filters
  const handleResetFilters = () => {
    setKeyword('');
    setSelectedCategory('All');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('newest');
    setPage(1);
  };

  // Fetch when filters change
  useEffect(() => {
    fetchProducts();
  }, [keyword, selectedCategory, sortBy, page]);

  // Handle price filters submission
  const handlePriceSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      
      {/* Hero Banner Section */}
      <div className="glass animate-fade-in" style={{ padding: '60px 40px', borderRadius: 'var(--radius-lg)', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%)', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden', marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.25, borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-100px', left: '-100px', width: '300px', height: '300px', background: 'var(--secondary)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%' }}></div>
        
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '2px', textTransform: 'uppercase' }}>Introducing Nexus Shop</span>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: '1.1', maxWidth: '600px', background: 'linear-gradient(135deg, var(--text-primary) 30%, var(--text-secondary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Discover the Future of Premium Products
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '500px', lineHeight: '1.6' }}>
          Explore modern aesthetics, clean structures, and seamless controls. Everything you need is right here.
        </p>
      </div>

      {/* Main Grid View */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '40px' }} className="shop-layout">
        
        {/* Sidebar Filters */}
        <aside className="filters-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Categories Accordion */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Categories</span>
              <SlidersHorizontal size={16} style={{ color: 'var(--text-muted)' }} />
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setPage(1); }}
                  style={{ textAlign: 'left', padding: '10px 12px', borderRadius: '8px', fontSize: '0.9rem', fontWeight: selectedCategory === cat ? 600 : 400, color: selectedCategory === cat ? '#ffffff' : 'var(--text-secondary)', background: selectedCategory === cat ? 'var(--primary)' : 'transparent', transition: 'var(--transition)', cursor: 'pointer' }}
                  className="filter-category-btn"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter Form */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '15px' }}>Price Range</h3>
            <form onSubmit={handlePriceSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="number"
                  placeholder="Min"
                  className="form-control"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  style={{ width: '100%', height: '38px', fontSize: '0.85rem', padding: '8px 10px' }}
                />
                <input
                  type="number"
                  placeholder="Max"
                  className="form-control"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  style={{ width: '100%', height: '38px', fontSize: '0.85rem', padding: '8px 10px' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1, fontSize: '0.8rem' }}>
                  Apply
                </button>
                <button type="button" onClick={handleResetFilters} className="btn btn-secondary btn-sm" style={{ padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <RefreshCw size={14} />
                </button>
              </div>
            </form>
          </div>

        </aside>

        {/* Product Catalog Display */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Header Actions Row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '15px', paddingBottom: '15px', borderBottom: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              Showing <strong style={{ color: 'var(--text-primary)' }}>{products.length}</strong> of <strong style={{ color: 'var(--text-primary)' }}>{totalProducts}</strong> products
            </span>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              {/* Sort Selection */}
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
                className="form-control"
                style={{ padding: '8px 12px', height: '38px', fontSize: '0.85rem', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '8px', cursor: 'pointer' }}
              >
                <option value="newest" style={{ background: 'var(--bg-surface)' }}>Newest Arrivals</option>
                <option value="priceAsc" style={{ background: 'var(--bg-surface)' }}>Price: Low to High</option>
                <option value="priceDesc" style={{ background: 'var(--bg-surface)' }}>Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Loading, Empty and Grid Views */}
          {loading ? (
            <div className="flex-center" style={{ minHeight: '40vh', flexDirection: 'column', gap: '15px' }}>
              <div className="spinner"></div>
              <p style={{ color: 'var(--text-muted)' }}>Loading products...</p>
            </div>
          ) : error ? (
            <div className="glass-card flex-center" style={{ minHeight: '30vh', borderLeft: '4px solid var(--danger)' }}>
              <p style={{ color: 'var(--danger)', fontWeight: 600 }}>{error}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="glass-card flex-center" style={{ minHeight: '40vh', flexDirection: 'column', gap: '15px' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>No products match your filters.</p>
              <button onClick={handleResetFilters} className="btn btn-secondary btn-sm">Clear Filters</button>
            </div>
          ) : (
            <>
              {/* Product Grid */}
              <div className="grid-products">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {/* Pagination Controls */}
              {pages > 1 && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginTop: '40px' }}>
                  <button
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                    className={`btn btn-secondary btn-sm ${page === 1 ? 'disabled' : ''}`}
                    style={{ minWidth: '40px', height: '40px', borderRadius: '50%', padding: 0 }}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Page <strong style={{ color: 'var(--text-primary)' }}>{page}</strong> of <strong style={{ color: 'var(--text-primary)' }}>{pages}</strong>
                  </span>

                  <button
                    onClick={() => setPage((prev) => Math.min(prev + 1, pages))}
                    disabled={page === pages}
                    className={`btn btn-secondary btn-sm ${page === pages ? 'disabled' : ''}`}
                    style={{ minWidth: '40px', height: '40px', borderRadius: '50%', padding: 0 }}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          )}

        </main>

      </div>

      {/* Embedded inline responsive queries */}
      <style>{`
        @media (max-width: 768px) {
          .shop-layout {
            grid-template-columns: 1fr !important;
          }
          .filters-sidebar {
            display: none !important; /* In actual mobile we could make a sliding drawer, for now standard responsive order is fine or hide sidebar filters and use a toggle */
          }
        }
        .filter-category-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }
        .spinner {
          width: 40px;
          height: 40px;
          border: 3px solid var(--border-color);
          border-top: 3px solid var(--primary);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Home;
