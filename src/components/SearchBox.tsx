import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productApi, postApi } from '../services/api';
import type { Product, Post } from '../types';
import './SearchBox.css';

export default function SearchBox() {
  const [keyword, setKeyword] = useState('');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Debounce the keyword input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword);
    }, 500);
    return () => clearTimeout(timer);
  }, [keyword]);

  // Fetch results when debouncedKeyword changes
  useEffect(() => {
    if (!debouncedKeyword.trim()) {
      setProducts([]);
      setPosts([]);
      setIsOpen(false);
      return;
    }

    const fetchResults = async () => {
      setLoading(true);
      try {
        const [productRes, postRes] = await Promise.all([
          productApi.getAll({ keyword: debouncedKeyword, limit: 5 }),
          postApi.getAll({ keyword: debouncedKeyword, limit: 3 })
        ]);
        
        setProducts(productRes.data.data || []);
        setPosts(postRes.data.data || []);
        setIsOpen(true);
      } catch (err) {
        console.error('Lỗi khi tìm kiếm:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [debouncedKeyword]);

  // Handle clicking outside to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleItemClick = () => {
    setIsOpen(false);
    setKeyword('');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      // Navigate to a dedicated search page if needed, or just let them use dropdown.
      // For now, let's just close dropdown or navigate to products with search query.
      navigate(`/san-pham?keyword=${encodeURIComponent(keyword.trim())}`);
      setIsOpen(false);
    }
  };

  return (
    <div className="search-box" ref={searchRef}>
      <form className="search-box__form" onSubmit={handleSearchSubmit}>
        <button type="submit" className="search-box__icon" aria-label="Tìm kiếm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
        </button>
        <input
          type="text"
          className="search-box__input"
          placeholder="Tìm kiếm..."
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value);
            if (e.target.value.trim().length > 0) setIsOpen(true);
          }}
          onFocus={() => {
            if (debouncedKeyword.trim() && (products.length > 0 || posts.length > 0)) {
              setIsOpen(true);
            }
          }}
        />
      </form>

      {isOpen && (debouncedKeyword.trim() !== '') && (
        <div className="search-box__dropdown">
          {loading ? (
            <div className="search-box__loading">Đang tìm...</div>
          ) : (products.length === 0 && posts.length === 0) ? (
            <div className="search-box__empty">Không tìm thấy kết quả.</div>
          ) : (
            <div className="search-box__results">
              {/* Products Section */}
              {products.length > 0 && (
                <div className="search-box__section">
                  <div className="search-box__section-title">Sản phẩm</div>
                  {products.map(product => (
                    <Link
                      key={product._id}
                      to={`/san-pham/${product.slug}`}
                      className="search-card"
                      onClick={handleItemClick}
                    >
                      <img
                        src={product.images[0]?.url || '/placeholder.png'}
                        alt={product.name}
                        className="search-card__img"
                      />
                      <div className="search-card__info">
                        <div className="search-card__title">{product.name}</div>
                        <div className="search-card__price">
                          {product.variants[0]?.price 
                            ? product.variants[0].price.toLocaleString('vi-VN') + ' ₫'
                            : 'Liên hệ'}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Posts Section */}
              {posts.length > 0 && (
                <div className="search-box__section">
                  <div className="search-box__section-title">Tin tức</div>
                  {posts.map(post => (
                    <Link
                      key={post._id}
                      to={`/tin-tuc/${post.slug}`}
                      className="search-card"
                      onClick={handleItemClick}
                    >
                      <img
                        src={post.thumbnailUrl || '/placeholder.png'}
                        alt={post.title}
                        className="search-card__img"
                      />
                      <div className="search-card__info">
                        <div className="search-card__title">{post.title}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
